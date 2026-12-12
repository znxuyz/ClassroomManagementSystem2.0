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
    return '';      // 讀好了就是全螢幕的主畫面(renderArcadePage),不會走到這裡
  },

  /* 遊戲大廳的主畫面和守護獸房間一樣是全螢幕:整頁是 3D 地城,
     左邊選單與右上角照舊浮在上面 */
  arcadeFullPage() {
    return this.tab === 'arcade' && !!this.student && this.arcadeOwned() && ArcLobby.ready();
  },

  renderArcadePage(pending) {
    const s = this.student;
    document.getElementById('studentView').innerHTML = `
      <div class="arc-home">
        ${ArcLobby.pageHtml()}
        ${this.sideRailHtml(s, pending)}
        ${this.topRightHtml()}
      </div>`;
    ArcLobby.mountScene();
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

  /* ---------- 主畫面 ----------
     整頁就是那座地城(ArcLobbyScene,自己慢慢轉),介面浮在上面:
     上面中間是標題與「出發」,左下角選流派,右下角是升級(修練/天賦)。
     學生端的左邊選單與右上角照舊在,所以兩塊面板都要讓開它們。 */
  upTab: 'train',      // 右下角那一塊:train 基礎修練 / talent 天賦樹

  setUpTab(k) { this.upTab = k; StudentApp.render(); },

  /* 這一層打到一半(有存檔)就不能換流派 —— 只有一層最開頭能換 */
  midFloor() {
    const t = ArcMeta.data.tower;
    return t.save && t.save.floor === t.floor ? t.save : null;
  },

  /* 下一次出發用哪一派 */
  curSchool() {
    const m = ArcMeta.data, owned = this.owned(), sv = this.midFloor();
    if (sv && owned.includes(sv.school)) return sv.school;
    return owned.includes(m.school) ? m.school : (owned[0] || null);
  },

  pageHtml() {
    const m = ArcMeta.data, t = m.tower, sv = this.midFloor(), info = this.petInfo();
    const starter = !this.owned().length;
    return `
      <div class="arc-home-stage" id="arcHomeStage" aria-hidden="true"></div>
      <div class="arc-home-shade" aria-hidden="true"></div>
      <header class="arc-home-head">
        <div class="arc-home-kicker">守護神獸 · 秘儀地城</div>
        <h2 class="arc-home-floor">第 ${t.floor} 層${sv ? ` <small>第 ${sv.wave} / 10 波</small>` : ''}</h2>
        <div class="arc-home-stats">已通關 <strong>${m.cleared || 0}</strong> 層 · 挑戰 <strong>${m.attempts || 0}</strong> 次</div>
        <button class="arc-home-go" ${starter ? 'disabled' : ''} onclick="ArcLobby.play()">
          ${starter ? '先在左下角選起始流派' : sv ? '繼續冒險' : '出發'}</button>
        <div class="arc-home-rule">每層 10 波 · 第 5 波是存檔點 · 遺物只在這一層有效,通關換成星塵</div>
        ${sv && t.cp ? '<div class="arc-home-rule is-on">已經到過第 5 波存檔點:力竭的話從第 5 波重來</div>' : ''}
        ${info.guardian ? '<div class="arc-home-rule is-on">✦ 你的守護獸已經是守護神獸:星塵 ×1.2</div>' : ''}
        ${this.seriesHtml()}
        <div class="arc-home-mini">
          <button class="arc-home-chip" onclick="ArcLobby.setControl('${m.control === 'mouse' ? 'keyboard' : 'mouse'}')"
                  title="${m.control === 'mouse' ? '左鍵點地面走過去,點牌選取、右鍵發動' : 'WASD 移動,數字鍵選牌、空白鍵發動'}">
            操作:${m.control === 'mouse' ? '🖱️ 滑鼠戰術' : '⌨️ 鍵盤動作'} <span>點一下切換</span></button>
          <button class="arc-home-chip" onclick="ArcLobby.replayIntro()">重看開場動畫</button>
        </div>
      </header>
      ${this.schoolPanel(starter, sv)}
      ${this.upgradePanel()}`;
  },

  /* 戰鬥畫面之外,這一頁的 3D 地城要掛上去(學生端每次重畫都會換掉容器) */
  mountScene() {
    const el = document.getElementById('arcHomeStage');
    if (!el || typeof ArcLobbyScene === 'undefined') return;
    ArcLobbyScene.mount(el, { floor: ArcMeta.data.tower.floor, school: this.curSchool() || 'rune',
                              guardSrc: this.petInfo().guardSrc });
  },

  owned() {
    if (StudentApp.preview && StudentApp.arcadeTry) return ARC_SCHOOLS.map(s => s.id);
    return (ArcMeta.data.schools || []).slice();
  },

  /* ---------- 左下角:流派 ---------- */
  schoolPanel(starter, sv) {
    const owned = this.owned(), tk = ArcMeta.tickets(), cur = this.curSchool();
    const sub = starter ? '選一個當起始流派;每通關 10 層得一張解鎖券,再開一派'
      : sv ? `這一層打到一半,通關後下一層才能換`
      : tk ? `🎟️ 你有 ${tk} 張解鎖券,點沒開的流派就能開`
      : `下一張解鎖券:通關第 ${ArcMeta.nextTicketFloor()} 層`;
    const curS = ARC_SCHOOLS.find(s => s.id === cur);
    return `<section class="arc-home-panel is-left" aria-label="流派">
      <div class="arc-home-panel-head"><strong>流派</strong><span>${sub}</span></div>
      <div class="arc-home-schools">
        ${ARC_SCHOOLS.map(s => {
          const have = owned.includes(s.id), on = s.id === cur;
          const act = starter ? 'pickStarter' : have ? 'chooseSchool' : 'unlock';
          const can = starter || (have ? !sv && !on : tk > 0);
          const note = starter ? '選這個' : on ? '使用中' : have ? (sv ? '下一層可換' : '換這個')
            : tk > 0 ? '用解鎖券開啟' : '🔒 還沒解鎖';
          return `<button class="arc-home-school ${on ? 'is-on' : ''} ${have || starter ? '' : 'is-locked'}"
                    ${can ? '' : 'disabled'} title="${escapeHtml(s.blurb)}"
                    onclick="ArcLobby.${act}('${s.id}')">
              <span class="arc-home-school-icon">${s.icon}</span>
              <span class="arc-home-school-name">${escapeHtml(s.name)}</span>
              <em>${note}</em>
            </button>`;
        }).join('')}
      </div>
      <p class="arc-home-panel-foot">${curS && !starter ? `${curS.icon} ${escapeHtml(curS.name)}:${escapeHtml(curS.blurb)}` : '每一層開始時才能換流派;同一層的 10 波都用同一派。'}</p>
    </section>`;
  },

  chooseSchool(id) {
    if (this.midFloor() || !this.owned().includes(id)) return;
    ArcMeta.data.school = id;
    ArcMeta.save();
    StudentApp.render();
  },

  pickStarter(id) {
    const s = ARC_SCHOOLS.find(x => x.id === id);
    if (!s || !confirm(`起始流派選「${s.name}」嗎?選了就不能改,其他流派要用解鎖券開啟。`)) return;
    if (ArcMeta.pickStarter(id)) { toast(`✦ ${s.name} 是你的起始流派`); StudentApp.render(); }
  },
  unlock(id) {
    const s = ARC_SCHOOLS.find(x => x.id === id);
    if (!s || !confirm(`用 1 張解鎖券開啟「${s.name}」嗎?`)) return;
    if (ArcMeta.unlockSchool(id)) { toast(`🎟️ ${s.name} 解鎖了!下一層開始就能用`); StudentApp.render(); }
  },

  /* ---------- 右下角:升級 ---------- */
  upgradePanel() {
    const m = ArcMeta.data, k = this.upTab;
    const tabs = [['train', '基礎修練'], ['talent', '天賦樹']];
    return `<section class="arc-home-panel is-right" aria-label="升級">
      <div class="arc-home-panel-head">
        <div class="arc-home-tabs" role="tablist">${tabs.map(([id, n]) =>
          `<button role="tab" aria-selected="${k === id}" class="${k === id ? 'is-on' : ''}"
                   onclick="ArcLobby.setUpTab('${id}')">${n}</button>`).join('')}</div>
        <span class="arc-home-dust" title="星塵:每一層結束都會拿到">✦ ${m.dust}</span>
      </div>
      <div class="arc-home-list">${k === 'talent' ? this.talentRows() : this.trainRows()}</div>
      <p class="arc-home-panel-foot">${k === 'talent' ? '天賦一格永久生效,要先點前一格。' : '修練可以一直升級,越來越貴;卡關時多打幾次存星塵就能變強。'}</p>
    </section>`;
  },

  row(o) {
    return `<div class="arc-home-row ${o.done ? 'is-done' : ''}">
      <div class="arc-home-row-text"><strong>${o.name}</strong><span>${escapeHtml(o.text)}</span></div>
      <button class="arc-home-buy" ${o.can ? '' : 'disabled'} onclick="${o.on}">${o.btn}</button>
    </div>`;
  },

  trainRows() {
    const m = ArcMeta.data;
    return ARC_TRAIN.map(t => {
      const lv = ArcMeta.trainLv(t.id), cost = ArcMeta.trainCost(t.id), full = lv >= t.max;
      return this.row({ name: `${t.icon} ${escapeHtml(t.name)} <small>Lv ${lv}/${t.max}</small>`,
        text: '每一級 ' + t.text, done: full, can: !full && m.dust >= cost,
        btn: full ? '練滿' : `✦ ${cost}`, on: `ArcLobby.buyTrain('${t.id}')` });
    }).join('');
  },

  talentRows() {
    return Object.keys(ARC_TALENT_PATHS).map(path => `
      <div class="arc-home-group">${ARC_TALENT_PATHS[path]}</div>
      ${ARC_TALENTS.filter(t => t.path === path).map(t => {
        const have = ArcMeta.hasTalent(t.id), can = ArcMeta.canBuyTalent(t);
        const locked = t.need && !ArcMeta.hasTalent(t.need);
        return this.row({ name: escapeHtml(t.name), text: t.text, done: have, can: !have && can,
          btn: have ? '已點亮' : locked ? '先點上一格' : `✦ ${t.cost}`, on: `ArcLobby.buyTalent('${t.id}')` });
      }).join('')}`).join('');
  },
  buyTrain(id) { if (ArcMeta.buyTrain(id)) { toast('✦ 修練提升了'); StudentApp.render(); } },

  setControl(k) { ArcMeta.data.control = k; ArcMeta.save(); StudentApp.render(); },
  buyTalent(id) { if (ArcMeta.buyTalent(id)) { toast('✦ 天賦點亮了'); StudentApp.render(); } },

  replayIntro() {
    const info = this.petInfo();
    ArcUI.intro(info, () => {});
  },

  /* ---------- 進遊戲 ---------- */
  play() {
    if (!PetRoom.webgl()) { toast('這台電腦沒辦法顯示 3D,換一台試試看'); return; }
    const m = ArcMeta.data, info = this.petInfo();
    if (!this.owned().length) { toast('先選一個起始流派'); return; }
    const go = () => this.launch();
    if (!m.seenIntro) {
      ArcUI.intro(info, () => { m.seenIntro = true; ArcMeta.save(); go(); });
    } else go();
  },

  async launch() {
    const m = ArcMeta.data, info = this.petInfo();
    const owned = this.owned();
    const t = m.tower;
    const sv = t.save && t.save.floor === t.floor ? t.save : null;
    if (typeof ArcLobbyScene !== 'undefined') ArcLobbyScene.stop();
    const stage = ArcUI.mount();
    ArcUI.$('arcBanner').innerHTML = '<strong>載入中…</strong>';
    ArcUI.$('arcBanner').classList.add('is-on');
    try {
      await ArcGame.start(stage, {
        petSrc: info.guardSrc, petName: info.petName, guardian: info.guardian,
        control: m.control || 'keyboard',
        school: this.curSchool(), picked: !sv,   // 新的一層:大廳左下角已經選好了
        schools: owned, floor: t.floor, save: sv, cp: sv ? t.cp : null,
        stats: ArcMeta.startStats((StudentApp.student || {}).pet),
        onSave: o => ArcMeta.saveTower(o),
        onFloorEnd: (r, o) => ArcMeta.settleFloor(r, info.guardian, o)
      });
      ArcUI.refresh();
      ArcUI.refreshHand();
      /* 打到一半每 3 秒把生命記在這台電腦:關掉分頁再開,不會滿血重來 */
      clearInterval(this._hpTimer);
      this._hpTimer = setInterval(() => {
        const G = ArcGame, s2 = ArcMeta.data.tower.save;
        if (!G.running || G.phase !== 'fight' || !s2 || s2.floor !== G.floor || s2.wave !== G.wave) return;
        const hp = Math.max(1, Math.ceil(G.p.hp));
        if (hp < s2.hp) { s2.hp = hp; ArcMeta.saveLocal(); }
      }, 3000);
    } catch (e) {
      console.error(e);
      ArcGame.stop();
      ArcUI.unmount();
      toast('遊戲打不開:' + e.message);
    }
  },

  exit() {
    clearInterval(this._hpTimer);
    ArcGame.stop();
    ArcUI.unmount();
    StudentApp.render();
  },

  again() {
    clearInterval(this._hpTimer);
    ArcGame.stop();
    ArcUI.unmount();
    this.launch();
  }
};
