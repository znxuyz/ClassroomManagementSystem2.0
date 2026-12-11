/* ============================================
   遊戲大廳 —— 學生端的一頁 + 進出遊戲
   ────────────────────────────────────────────
   · 老師在「設定 → 遊戲設定」打開這個班的遊戲大廳,並訂一個開啟價
     (state.arcade,跟著公開名冊傳到學生端)。沒打開的班完全看不到。
   · 學生用可用積分兌換「遊戲大廳通行證」:和家具一樣自動扣點、
     自動發放,不必等老師(isSystemShopItem)。開了之後隨時可以玩。
     價錢設 0 就是免費,不必兌換。
   · 遊戲結果**不會**回頭影響積分、守護獸經驗、兌換 —— 局外的
     星塵、天賦、成就只存在 arcade/{uid}(見 js/arcade/02-meta.js)。
============================================ */

const ARCADE_PASS_ID = 'arcade_pass';

const ArcadeShop = {
  isPass(id) { return id === ARCADE_PASS_ID; },

  /* 老師端:照設定把通行證放上架 / 拿下來。
     通行證就是一件一般的兌換品(只是 id 固定),所以申請、扣點、
     寫回整條流程都沿用現成的,安全規則不用動。 */
  syncShelf(cfg) {
    const list = state.shopItems || (state.shopItems = []);
    let it = list.find(i => i.id === ARCADE_PASS_ID);
    if (!it) {
      if (!cfg.enabled) return;
      it = { id: ARCADE_PASS_ID, stock: null, createdAt: Date.now() };
      list.push(it);
    }
    Object.assign(it, {
      name: '遊戲大廳通行證', icon: '🎮', price: Math.max(0, Number(cfg.price) || 0),
      description: '開啟遊戲大廳。開了之後隨時都可以玩;遊戲結果不會影響積分。',
      active: !!cfg.enabled
    });
  }
};

/* ---------- 老師端:設定頁的那一張卡 ---------- */
function renderArcadeSettings() {
  const box = document.getElementById('arcadeBoard');
  if (!box) return;
  const c = Object.assign({}, ARCADE_DEFAULTS, state.arcade || {});
  const owners = (state.students || []).filter(s => (s.inventory || []).includes(ARCADE_PASS_ID)).length;
  box.innerHTML = `
    <div class="tg-live-row">
      <label class="tg-live-check">
        <input type="checkbox" id="arcEnabled" ${c.enabled ? 'checked' : ''} onchange="applyArcadeSettings()" />
        在這個班開啟遊戲大廳
      </label>
      <label for="arcPrice" style="margin-left:10px;">開啟價</label>
      <input type="number" id="arcPrice" class="rule-editor-input" style="width:90px;"
             value="${c.price}" min="0" max="9999" onchange="applyArcadeSettings()" />
      <label for="arcPrice">點(0 = 免費)</label>
    </div>
    <div class="quiz-mode-hint">
      只影響<strong>這一個班</strong>,其他班看不到 —— 可以先在自己的測試班試玩。
      學生用可用積分兌換一次「遊戲大廳通行證」就永久開啟(自動扣點,不用按確認)。
      <strong>遊戲的結果不會影響積分、守護獸經驗或兌換。</strong>
      ${c.enabled ? `目前 ${owners} 位已經開啟。` : '<strong>目前是關閉狀態,學生端完全看不到遊戲大廳。</strong>'}
      <br>老師想自己玩:左側「學生模擬」選一位學生,就能從他的畫面進去(存檔只留在這台電腦)。
    </div>`;
}

function applyArcadeSettings() {
  const enabled = document.getElementById('arcEnabled').checked;
  const price = Math.max(0, Math.min(9999, parseInt(document.getElementById('arcPrice').value, 10) || 0));
  state.arcade = { ...ARCADE_DEFAULTS, ...(state.arcade || {}), enabled, price };
  ArcadeShop.syncShelf(state.arcade);
  save();
  renderArcadeSettings();
  toast(enabled ? `遊戲大廳已開啟(${price ? price + ' 點開啟' : '免費'})` : '遊戲大廳已關閉');
}

/* ---------- 學生端 ---------- */
Object.assign(StudentApp, {
  arcadeOn() { return !!(this.arcadeCfg && this.arcadeCfg.enabled); },

  /* 開了沒:價錢 0、背包裡有通行證,或申請已經送出(還在路上也算) */
  arcadeOwned() {
    if (!this.arcadeOn()) return false;
    if (!(Number(this.arcadeCfg.price) > 0)) return true;
    if (this.preview && this.arcadeTry) return true;
    const s = this.student || {};
    if ((s.inventory || []).includes(ARCADE_PASS_ID)) return true;
    return this.pendingBuys().some(p => p.itemId === ARCADE_PASS_ID);
  },

  renderArcadeTab() {
    const s = this.student;
    if (!s) return this.pageEmpty('🎮', '資料還在讀', '等一下就好。');
    if (!this.arcadeOwned()) return this.renderArcadeLocked();
    if (!ArcLobby.ready()) {
      ArcLobby.load().then(() => { if (this.tab === 'arcade') this.render(); });
      return this.pageEmpty('🎮', '正在打開遊戲大廳', '讀取你的冒險紀錄……');
    }
    return ArcLobby.html();
  },

  renderArcadeLocked() {
    const price = Number(this.arcadeCfg.price) || 0;
    const have = Math.max(0, (this.student.currentPoints || 0) - this.pendingCost('point'));
    const short = price - have;
    return `
      <section class="arc-lobby-hero">
        <div class="arc-lobby-art" aria-hidden="true"><span>ᚠ</span><span>ᛉ</span><span>ᛋ</span></div>
        <div class="arc-lobby-copy">
          <h2>遊戲大廳</h2>
          <p>你的守護獸可以變身成守護神獸,闖進地底的秘儀地城。
             用一次積分開啟,之後隨時都能玩。</p>
          <p class="arc-lobby-note">遊戲的結果不會影響積分與守護獸。</p>
          <button class="btn btn-accent" ${short > 0 ? 'disabled' : ''}
                  onclick="StudentApp.buy('${ARCADE_PASS_ID}','point')">
            ${short > 0 ? `還差 ${short} 點` : `用 ${price} 點開啟`}</button>
          ${this.preview ? `<button class="btn btn-ghost" onclick="StudentApp.arcadeTry = true; StudentApp.render()"
              title="只在學生模擬裡出現,學生看不到">老師試玩(預覽限定)</button>` : ''}
        </div>
      </section>`;
  }
});

/* 大廳(已開啟)與進出遊戲 */
const ArcLobby = {
  view: 'home',          // home / talents / achievements
  _loaded: null,

  key() {
    const ci = StudentApp.classInfo || {};
    const uid = (typeof Cloud !== 'undefined' && Cloud.uid) || null;
    return { classId: ci.classId || null, uid: uid || ('stu-' + (ci.studentId || 'guest')) };
  },

  ready() {
    const k = this.key();
    return this._loaded === k.classId + '/' + k.uid && !!ArcMeta.data;
  },

  async load() {
    const k = this.key();
    if (this._loading) return this._loading;
    /* 學生模擬(老師端預覽)沒有學生的帳號,存檔只留在這台電腦 */
    const cloudOk = typeof Cloud !== 'undefined' && Cloud.uid && !StudentApp.preview;
    this._loading = ArcMeta.load(cloudOk ? k.classId : null, k.uid).then(() => {
      this._loaded = k.classId + '/' + k.uid;
      this._loading = null;
    });
    return this._loading;
  },

  petInfo() {
    const s = StudentApp.student || {};
    const stage = s.pet ? PetEngine.getStage(s.totalPoints || 0) : 0;
    return {
      petName: s.petName || '守護獸',
      guardian: stage >= 3,
      nowSrc: s.pet ? PetEngine.getImageSrc(s) : '',
      guardSrc: s.pet ? `assets/pets/${s.pet}-guardian.png` : ''
    };
  },

  /* 這位學生的守護獸系列帶來的開局加成 */
  seriesHtml() {
    const pet = (StudentApp.student || {}).pet;
    const sb = ArcMeta.seriesBonus(pet);
    if (!sb) return '';
    const sp = PET_SPECIES.find(p => p.id === pet);
    const se = PET_SERIES.find(s => s.id === sp.series);
    return `<p class="arc-lobby-series"><span class="arc-lobby-series-tag">${escapeHtml(se ? se.name : '')}</span>
      ${escapeHtml(sb.name)}:${escapeHtml(sb.text)}</p>`;
  },

  setView(v) { this.view = v; StudentApp.render(); },

  html() {
    const m = ArcMeta.data, info = this.petInfo();
    const tabs = [['home', '冒險'], ['talents', '天賦樹'], ['achievements', '成就']];
    const nav = `<div class="arc-lobby-tabs" role="tablist">${tabs.map(([k, n]) =>
      `<button role="tab" aria-selected="${this.view === k}" class="${this.view === k ? 'is-on' : ''}"
               onclick="ArcLobby.setView('${k}')">${n}</button>`).join('')}
      <span class="arc-lobby-dust" title="星塵:玩一局就會拿到,用來點天賦">✦ ${m.dust} 星塵</span></div>`;
    if (this.view === 'talents') return nav + this.talentsHtml();
    if (this.view === 'achievements') return nav + this.achHtml();
    const school = this.school();
    return nav + `
      <section class="arc-lobby-hero">
        <div class="arc-lobby-art" aria-hidden="true">
          ${info.guardSrc ? `<img src="${escapeHtml(info.guardSrc)}" alt="">` : '<span>ᚠ</span><span>ᛉ</span><span>ᛋ</span>'}
        </div>
        <div class="arc-lobby-copy">
          <h2>守護神獸 · 秘儀地城</h2>
          <p>俯瞰動作 × 牌組構築。每一層清完選一件遺物,能走多深就走多深。
             第 3、8 層有小 Boss,第 5 層有大 Boss,每 10 層是兩階段的守門者。</p>
          <div class="arc-lobby-stats">
            <span>最深 <strong>${m.bestFloor || 0}</strong> 層</span>
            <span>最高 <strong>${m.bestScore || 0}</strong> 分</span>
            <span>玩了 <strong>${m.runs || 0}</strong> 局</span>
          </div>
          <div class="arc-lobby-actions">
            <button class="btn btn-accent btn-large" onclick="ArcLobby.play()">開始冒險</button>
            <button class="btn btn-ghost" onclick="ArcLobby.replayIntro()">重看開場動畫</button>
          </div>
          ${this.seriesHtml()}
          ${info.guardian ? '<p class="arc-lobby-note">✦ 你的守護獸已經是守護神獸:每局星塵 ×1.2</p>' : ''}
        </div>
      </section>

      <section class="student-section">
        <div class="student-section-title">操作方式</div>
        <div class="arc-ctrl-row" role="radiogroup" aria-label="操作方式">
          ${[['keyboard', '⌨️ 鍵盤動作', 'WASD 移動,數字鍵選牌、空白鍵發動;技能自動瞄準最近的怪。'],
             ['mouse', '🖱️ 滑鼠戰術', '左鍵點地面走過去,點牌選取、右鍵發動;朝面向的方向施放。']].map(([k, n, d]) => `
            <button class="arc-ctrl ${m.control === k ? 'is-on' : ''}" role="radio" aria-checked="${m.control === k}"
                    onclick="ArcLobby.setControl('${k}')"><strong>${n}</strong><span>${d}</span></button>`).join('')}
        </div>
      </section>

      <section class="student-section">
        <div class="student-section-title">流派(一局帶一個)</div>
        <div class="arc-school-row">
          ${ARC_SCHOOLS.map(s => {
            const open = s.ready && this.open(s.id);
            const why = !s.ready ? '製作中' : open ? '' : '解鎖條件:' + s.unlock.text;
            return `<button class="arc-school ${school.id === s.id ? 'is-on' : ''}" ${open ? '' : 'disabled'}
                      onclick="ArcLobby.setSchool('${s.id}')">
                <span class="arc-school-icon">${s.icon}</span>
                <strong>${s.name}</strong>
                <span>${escapeHtml(why || s.blurb)}</span>
              </button>`;
          }).join('')}
        </div>
      </section>`;
  },

  talentsHtml() {
    const m = ArcMeta.data;
    return `<section class="student-section">
      <div class="student-section-title">天賦樹 <small>每一格永久生效;要先點前一格</small></div>
      <div class="arc-talents">
        ${Object.keys(ARC_TALENT_PATHS).map(path => `
          <div class="arc-talent-col">
            <div class="arc-talent-head">${ARC_TALENT_PATHS[path]}</div>
            ${ARC_TALENTS.filter(t => t.path === path).map(t => {
              const have = ArcMeta.hasTalent(t.id), can = ArcMeta.canBuyTalent(t);
              const locked = t.need && !ArcMeta.hasTalent(t.need);
              return `<button class="arc-talent ${have ? 'is-have' : ''}" ${have || !can ? 'disabled' : ''}
                        onclick="ArcLobby.buyTalent('${t.id}')">
                  <strong>${escapeHtml(t.name)}</strong><span>${escapeHtml(t.text)}</span>
                  <em>${have ? '已點亮' : locked ? '先點上一格' : `✦ ${t.cost}`}</em>
                </button>`;
            }).join('')}
          </div>`).join('')}
      </div>
      <p class="arc-lobby-note">你有 ✦ ${m.dust} 星塵。</p>
    </section>`;
  },

  achHtml() {
    const got = new Set(ArcMeta.data.achievements || []);
    return `<section class="student-section">
      <div class="student-section-title">成就 <small>${got.size} / ${ARC_ACHIEVEMENTS.length}</small></div>
      <div class="arc-ach-grid">
        ${ARC_ACHIEVEMENTS.map(a => `
          <div class="arc-ach ${got.has(a.id) ? 'is-got' : ''}">
            <span>${got.has(a.id) ? a.icon : '🔒'}</span><b>${escapeHtml(a.name)}</b>
            <small>${escapeHtml(a.text)} · +${a.dust} 星塵</small>
          </div>`).join('')}
      </div>
    </section>`;
  },

  setControl(k) { ArcMeta.data.control = k; ArcMeta.save(); StudentApp.render(); },
  /* 現在選的流派(沒解鎖就退回盧恩) */
  school() {
    const m = ArcMeta.data;
    return ARC_SCHOOLS.find(s => s.id === m.school && s.ready && this.open(s.id)) || ARC_SCHOOLS[0];
  },

  /* 老師在學生模擬裡試玩:四派全開(只存本機),方便一次測完 */
  open(id) { return (StudentApp.preview && StudentApp.arcadeTry) || ArcMeta.schoolOpen(id); },

  setSchool(id) { if (this.open(id)) { ArcMeta.data.school = id; ArcMeta.save(); StudentApp.render(); } },
  buyTalent(id) { if (ArcMeta.buyTalent(id)) { toast('✦ 天賦點亮了'); StudentApp.render(); } },

  replayIntro() {
    const info = this.petInfo();
    ArcUI.intro(info, () => {});
  },

  /* ---------- 進遊戲 ---------- */
  play() {
    if (!PetRoom.webgl()) { toast('這台電腦沒辦法顯示 3D,換一台試試看'); return; }
    const m = ArcMeta.data, info = this.petInfo();
    const go = () => this.launch();
    if (!m.seenIntro) {
      ArcUI.intro(info, () => { m.seenIntro = true; ArcMeta.save(); go(); });
    } else go();
  },

  async launch() {
    const m = ArcMeta.data, info = this.petInfo();
    const stage = ArcUI.mount();
    ArcUI.$('arcBanner').innerHTML = '<strong>載入中…</strong>';
    ArcUI.$('arcBanner').classList.add('is-on');
    try {
      await ArcGame.start(stage, {
        petSrc: info.guardSrc, petName: info.petName, guardian: info.guardian,
        control: m.control || 'keyboard', school: this.school().id, stats: ArcMeta.startStats((StudentApp.student || {}).pet)
      });
      ArcUI.refresh();
      ArcUI.refreshHand();
    } catch (e) {
      console.error(e);
      ArcGame.stop();
      ArcUI.unmount();
      toast('遊戲打不開:' + e.message);
    }
  },

  exit() {
    ArcGame.stop();
    ArcUI.unmount();
    StudentApp.render();
  },

  again() {
    ArcGame.stop();
    ArcUI.unmount();
    this.launch();
  }
};
