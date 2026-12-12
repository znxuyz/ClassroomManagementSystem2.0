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
    return ArcHub.html();     // 遊戲大廳:選一個遊戲(進了秘儀地城就是全螢幕的 renderArcadePage)
  },

  /* 進了某一個遊戲(arcadeGame)才是全螢幕。秘儀地城的主畫面和守護獸房間一樣:
     整頁是 3D 地城,左邊那條選單平常收起來,只留左上角一顆小鈕(ArcLobby.toggleRail)。
     在選單上點「遊戲大廳」會回到選遊戲的畫面(setTab 把 arcadeGame 清掉)。 */
  arcadeGame: null,
  arcadeFullPage() {
    return this.tab === 'arcade' && this.arcadeGame === 'dungeon'
      && !!this.student && this.arcadeOwned() && ArcLobby.ready();
  },

  renderArcadePage(pending) {
    const s = this.student;
    document.getElementById('studentView').innerHTML = `
      <div class="arc-home ${ArcLobby.railOpen ? 'is-rail' : ''}">
        ${ArcLobby.pageHtml()}
        ${this.sideRailHtml(s, pending)}
        ${this.topRightHtml()}
      </div>`;
    ArcLobby.mountScene();
    /* Esc 關掉備戰視窗(只掛一次) */
    if (!this._arcEsc) {
      this._arcEsc = e => {
        if (e.key !== 'Escape' || this.tab !== 'arcade' || ArcGame.running) return;
        if (ArcLobby.prep) ArcLobby.closePrep();
        else if (ArcLobby.railOpen) ArcLobby.toggleRail();
      };
      document.addEventListener('keydown', this._arcEsc);
    }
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
          <p>老師準備的原創遊戲都在這裡 —— 例如讓守護獸變身成守護神獸、闖進地底的「秘儀地城」。
             用一次積分開啟,之後隨時都能玩,以後加進來的遊戲也一起開。</p>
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

/* ---------- 遊戲大廳:選一個遊戲 ----------
   遊戲大廳是一個「放很多遊戲的地方」,秘儀地城只是其中一個。
   新遊戲加在 ARC_GAMES:id、名字、一句話、封面(cover 回傳 HTML)、
   進度(progress)、怎麼進去(open)。ready:false 的會顯示成「準備中」。 */
const ARC_GAMES = [
  {
    id: 'dungeon', name: '守護神獸 · 秘儀地城', ready: true,
    tags: ['動作', '牌組', '爬塔'],
    blurb: '守護獸變身成守護神獸,用符文、塔羅、卦象等六種流派的牌組,一層一層往地底的塔打下去。',
    cover() {
      const info = ArcLobby.petInfo();
      return `<div class="arc-cover is-dungeon">
        <span class="arc-cover-ring" aria-hidden="true">${'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ'.split('').map((g, i) =>
          `<i style="transform: rotate(${i * 30}deg) translateY(-92px)">${g}</i>`).join('')}</span>
        ${info.guardSrc ? `<img src="${escapeHtml(info.guardSrc)}" alt="">` : ''}
      </div>`;
    },
    progress() {
      const m = ArcMeta.data;
      if (!m) return '';
      if (!(m.schools || []).length) return '還沒開始冒險';
      return `目前在第 ${m.tower.floor} 層 · 已通關 ${m.cleared || 0} 層`;
    },
    open() { StudentApp.arcadeGame = 'dungeon'; StudentApp.render(); }
  }
];

const ArcHub = {
  html() {
    const games = ARC_GAMES.filter(g => g.ready);
    return `
      <section class="arc-hub">
        <header class="arc-hub-head">
          <h2>遊戲大廳</h2>
          <p>選一個遊戲開始玩。遊戲的結果不會影響積分與守護獸。</p>
        </header>
        <div class="arc-hub-grid">
          ${games.map(g => `
            <article class="arc-game">
              <button class="arc-game-cover" onclick="ArcHub.open('${g.id}')" aria-label="進入${escapeHtml(g.name)}">
                ${g.cover()}
                <span class="arc-game-title">${escapeHtml(g.name)}</span>
              </button>
              <div class="arc-game-body">
                <div class="arc-game-tags">${g.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>
                <p>${escapeHtml(g.blurb)}</p>
                <div class="arc-game-foot">
                  <span class="arc-game-prog">${escapeHtml(g.progress())}</span>
                  <button class="btn btn-accent" onclick="ArcHub.open('${g.id}')">進入遊戲</button>
                </div>
              </div>
            </article>`).join('')}
          <article class="arc-game is-soon" aria-label="更多遊戲準備中">
            <div class="arc-game-soon"><span aria-hidden="true">＋</span>
              <strong>更多遊戲準備中</strong><small>老師之後會在這裡放新的遊戲</small></div>
          </article>
        </div>
      </section>`;
  },

  open(id) {
    const g = ARC_GAMES.find(x => x.id === id && x.ready);
    if (g) g.open();
  }
};

/* 秘儀地城的主畫面與進出遊戲 */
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
     整頁就是那座地城(ArcLobbyScene,自己慢慢轉),畫面上只留三樣東西:
     上面中間的層數與「出發」、左下角的「備戰」、左上角收起來的選單鈕。
     流派、修練、天賦、玩法全部收進「備戰」那一個視窗 —— 地城才是主角。 */
  prep: null,          // 備戰視窗開著的話是哪一頁:school / train / talent / guide
  railOpen: false,     // 左上角的選單展開了沒

  openPrep(k) {
    if (!this.prep) { this.schoolView = null; this.talSel = null; }   // 每次打開都從「現在用的」看起
    this.prep = k || this.prep || 'school';
    StudentApp.render();
  },
  closePrep() { this.prep = null; StudentApp.render(); },

  /* 不重畫,只換 class:重畫會把展開的選單又收起來 */
  toggleRail() {
    this.railOpen = !this.railOpen;
    const el = document.querySelector('.arc-home');
    if (el) el.classList.toggle('is-rail', this.railOpen);
    const b = document.getElementById('arcRailBtn');
    if (b) b.setAttribute('aria-expanded', this.railOpen);
  },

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
    const m = ArcMeta.data, t = m.tower, sv = this.midFloor();
    const starter = !this.owned().length, cur = ARC_SCHOOLS.find(x => x.id === this.curSchool());
    /* 備戰鈕上的小紅點:有解鎖券沒用、或有星塵買得起修練 */
    const canBuy = ARC_TRAIN.some(x => ArcMeta.trainLv(x.id) < x.max && m.dust >= ArcMeta.trainCost(x.id));
    const dot = starter || ArcMeta.tickets() > 0 || canBuy;
    return `
      <div class="arc-home-stage" id="arcHomeStage" aria-hidden="true"></div>
      <div class="arc-home-shade" aria-hidden="true"></div>
      <button class="arc-home-rail-btn" id="arcRailBtn" aria-expanded="${this.railOpen}"
              onclick="ArcLobby.toggleRail()" title="選單" aria-label="選單">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"
          fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
      <header class="arc-home-head">
        <div class="arc-home-kicker">守護神獸 · 秘儀地城</div>
        <h2 class="arc-home-floor">第 ${t.floor} 層${sv ? ` <small>第 ${sv.wave} / 10 波</small>` : ''}</h2>
        <div class="arc-home-stats">已通關 <strong>${m.cleared || 0}</strong> 層 · 挑戰 <strong>${m.attempts || 0}</strong> 次</div>
        <button class="arc-home-go" onclick="ArcLobby.${starter ? "openPrep('school')" : 'play()'}">
          ${starter ? '選起始流派' : sv ? '繼續冒險' : '出發'}</button>
      </header>
      <button class="arc-home-prep-btn" onclick="ArcLobby.openPrep()">
        <span class="arc-home-prep-icon">${cur ? cur.icon : '⚔'}</span>
        <span class="arc-home-prep-text"><strong>備戰</strong>
          <small>${cur ? escapeHtml(cur.name) : '還沒選流派'} · ✦ ${m.dust}</small></span>
        ${dot ? '<i class="arc-home-dot" aria-label="有可以做的事"></i>' : ''}
      </button>
      ${this.prep ? this.prepHtml(starter, sv) : ''}`;
  },

  /* ---------- 備戰視窗:流派 / 基礎修練 / 天賦樹 / 玩法 ---------- */
  /* 備戰視窗的四頁都做成遊戲畫面,不是一格一格的清單:
     流派 = 一本會轉的法陣圖鑑、修練 = 五顆水晶、天賦 = 一棵真的樹 */
  PREP_TABS: [
    ['school', '流派', 'M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zm0 13a3 3 0 0 1 3-3h9'],
    ['train', '基礎修練', 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z'],
    ['talent', '天賦樹', 'M12 21v-7m0 0l-5-4m5 4l5-4M7 10V5m10 5V5m-5 9V7'],
    ['guide', '玩法', 'M7 4h10v16H7zM10 8h4M10 12h4M10 16h2']
  ],

  prepHtml(starter, sv) {
    const m = ArcMeta.data, k = this.prep;
    const body = k === 'train' ? this.trainTab() : k === 'talent' ? this.talentTab()
      : k === 'guide' ? this.guideHtml(sv) : this.schoolTab(starter, sv);
    return `<div class="arc-home-modal" onclick="if (event.target === this) ArcLobby.closePrep()">
      <section class="arc-home-prep" role="dialog" aria-modal="true" aria-label="備戰">
        <div class="arc-home-prep-head">
          <strong class="arc-home-banner">備戰</strong>
          <span class="arc-home-dust" title="星塵:每一層結束都會拿到">✦ ${m.dust}<small>星塵</small></span>
          <button class="arc-home-x" onclick="ArcLobby.closePrep()" aria-label="關閉" title="關閉(Esc)">✕</button>
        </div>
        <div class="arc-home-tabs" role="tablist">${this.PREP_TABS.map(([id, n, d]) =>
          `<button role="tab" aria-selected="${k === id}" class="${k === id ? 'is-on' : ''}"
                   onclick="ArcLobby.openPrep('${id}')">
             <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${d}" fill="none"
               stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${n}</button>`).join('')}</div>
        <div class="arc-home-prep-body is-${k}">${body}</div>
      </section>
    </div>`;
  },

  guideHtml(sv) {
    const m = ArcMeta.data, t = m.tower, info = this.petInfo();
    const rules = [
      ['ᚠ', '一座往下延伸的塔', '每層 <strong>10 波</strong>,打完一波從三件遺物裡挑一件。'],
      ['ᛉ', 'Boss', '第 10 波是 Boss:第 3、8 層小 Boss,第 5 層大 Boss,每 10 層兩階段的守門者。'],
      ['ᛋ', '存檔', '每一波開頭自動存檔,中途離開下次接著打。<strong>第 5 波是存檔點</strong>:力竭從第 5 波重來。'],
      ['ᛟ', '星塵', '遺物與金幣只在這一層有效;通關時遺物換成星塵,拿來修練、點天賦。'],
      ['ᛞ', '解鎖券', '每通關 10 層得一張,可以開一個新流派。']
    ];
    return `<div class="arc-guide">
        ${rules.map(([g, h, p]) => `<div class="arc-guide-item"><span class="arc-guide-rune">${g}</span>
          <div><strong>${h}</strong><p>${p}</p></div></div>`).join('')}
      </div>
      ${sv && t.cp ? '<p class="arc-guide-note">✦ 這一層已經到過第 5 波存檔點。</p>' : ''}
      ${info.guardian ? '<p class="arc-guide-note">✦ 你的守護獸已經是守護神獸:星塵 ×1.2</p>' : ''}
      ${this.seriesHtml()}
      <div class="arc-home-mini">
        <button class="arc-home-chip" onclick="ArcLobby.setControl('${m.control === 'mouse' ? 'keyboard' : 'mouse'}')"
                title="${m.control === 'mouse' ? '左鍵點地面走過去,點牌選取、右鍵發動' : 'WASD 移動,數字鍵選牌、空白鍵發動'}">
          操作:${m.control === 'mouse' ? '🖱️ 滑鼠戰術' : '⌨️ 鍵盤動作'} <span>點一下切換</span></button>
        <button class="arc-home-chip" onclick="ArcLobby.replayIntro()">重看開場動畫</button>
      </div>`;
  },

  /* 戰鬥畫面之外,這一頁的 3D 地城要掛上去(學生端每次重畫都會換掉容器) */
  mountScene() {
    const el = document.getElementById('arcHomeStage');
    if (!el || typeof ArcLobbyScene === 'undefined') return;
    ArcLobbyScene.mount(el, { floor: ArcMeta.data.tower.floor, school: this.curSchool() || 'rune',
                              guardSrc: this.petInfo().guardSrc, model3d: this.pet3dKey() });
  },

  /* 守護獸已經是守護神獸(第四階),而且這一種有 3D 模型:主畫面站的是 3D 的牠 */
  pet3dKey() {
    const info = this.petInfo();
    return info.guardian && typeof PetRoom !== 'undefined' ? PetRoom.modelKey(info.guardSrc) : null;
  },

  owned() {
    if (StudentApp.preview && StudentApp.arcadeTry) return ARC_SCHOOLS.map(s => s.id);
    return (ArcMeta.data.schools || []).slice();
  },

  /* ---------- 備戰 → 流派:法陣圖鑑 ----------
     中間一個大法陣(這一派的牌在外圈慢慢轉),右邊是這一派的介紹,
     底下一排六顆徽章切換要看哪一派。看 ≠ 選:按下面那顆大按鈕才算數。 */
  schoolView: null,

  viewSchool(id) { this.schoolView = id; StudentApp.render(); },
  stepSchool(d) {
    const ids = ARC_SCHOOLS.map(s => s.id);
    const i = ids.indexOf(this.schoolView || this.curSchool() || ids[0]);
    this.viewSchool(ids[(i + d + ids.length) % ids.length]);
  },

  schoolTab(starter, sv) {
    const owned = this.owned(), tk = ArcMeta.tickets(), cur = this.curSchool();
    const id = ARC_SCHOOLS.some(s => s.id === this.schoolView) ? this.schoolView : (cur || ARC_SCHOOLS[0].id);
    const s = ARC_SCHOOLS.find(x => x.id === id), D = arcDeck(id);
    const have = owned.includes(id), on = id === cur;
    const btn = starter ? ['選為起始流派', true, `ArcLobby.pickStarter('${id}')`]
      : on ? ['✦ 使用中', false, '']
      : have ? (sv ? ['這一層打完才能換', false, ''] : ['使用這個流派', true, `ArcLobby.chooseSchool('${id}')`])
      : tk > 0 ? ['🎟️ 用解鎖券開啟', true, `ArcLobby.unlock('${id}')`]
      : [`🔒 通關第 ${ArcMeta.nextTicketFloor()} 層得到解鎖券`, false, ''];
    const state = starter ? '可選為起始流派' : on ? '使用中' : have ? '已擁有' : '未解鎖';
    const cards = D.cards, n = cards.length;
    const ult = D.combos.filter(c => c.ult).length;
    return `
      <div class="arc-codex ${have || starter ? '' : 'is-locked'}">
        <button class="arc-codex-arrow is-prev" onclick="ArcLobby.stepSchool(-1)" aria-label="上一個流派">‹</button>
        <div class="arc-codex-sigil" aria-hidden="true">
          <div class="arc-codex-ring">${cards.map((c, i) =>
            `<span style="transform: rotate(${(i / n * 360).toFixed(1)}deg) translateY(calc(var(--sigil) / -2 + 18px))">${escapeHtml(c.glyph.replace('︎', ''))}</span>`).join('')}</div>
          <div class="arc-codex-core">${s.icon}</div>
        </div>
        <div class="arc-codex-info">
          <span class="arc-codex-state">${state}</span>
          <h3>${escapeHtml(s.name)}</h3>
          <p>${escapeHtml(s.blurb)}</p>
          <div class="arc-codex-nums"><span><strong>${n}</strong> 張牌</span><span><strong>${D.combos.length}</strong> 種組合</span><span><strong>${ult}</strong> 個大招</span></div>
          <div class="arc-codex-cats">${Object.values(D.cats).map(c =>
            `<span style="--c:${ArcUI.catColor(c)}">${escapeHtml(c.name)}</span>`).join('')}</div>
          <button class="arc-codex-go" ${btn[1] ? '' : 'disabled'} onclick="${btn[2]}">${btn[0]}</button>
        </div>
        <button class="arc-codex-arrow is-next" onclick="ArcLobby.stepSchool(1)" aria-label="下一個流派">›</button>
      </div>
      <div class="arc-codex-strip" role="tablist" aria-label="流派">
        ${ARC_SCHOOLS.map(x => {
          const h = owned.includes(x.id);
          return `<button class="arc-medal ${x.id === id ? 'is-view' : ''} ${x.id === cur ? 'is-on' : ''} ${h || starter ? '' : 'is-locked'}"
                    role="tab" aria-selected="${x.id === id}" aria-label="${escapeHtml(x.name)}" title="${escapeHtml(x.name)}"
                    onclick="ArcLobby.viewSchool('${x.id}')"><span>${x.icon}</span></button>`;
        }).join('')}
      </div>
      <p class="arc-home-sub">${starter ? '先看看每一派,選一個當起始流派(選了不能改)。'
        : sv ? '這一層打到一半,通關後下一層才能換流派。'
        : tk ? `🎟️ 你有 ${tk} 張解鎖券。` : '每一層開始前可以換流派;同一層的 10 波都用同一派。'}</p>`;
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

  /* ---------- 備戰 → 基礎修練:五顆水晶 ----------
     外圈是進度(練到第幾級),中間是圖示與等級,底下是「現在累積了多少」 */
  TRAIN_COLOR: { hp: '--arc-hp', atk: '--arc-ult', shield: '--arc-shield', crit: '--arc-gold', energy: '--arc-energy' },

  trainTab() {
    const m = ArcMeta.data;
    return `<div class="arc-altar">${ARC_TRAIN.map(t => {
      const lv = ArcMeta.trainLv(t.id), cost = ArcMeta.trainCost(t.id), full = lv >= t.max;
      const now = lv ? t.text.replace(/[\d.]+/, x => +(x * lv).toFixed(2)) : '還沒修練';
      return `<div class="arc-crystal ${full ? 'is-full' : ''}" style="--c: var(${this.TRAIN_COLOR[t.id] || '--arc-accent'}); --p: ${(lv / t.max * 100).toFixed(1)}">
          <div class="arc-crystal-orb"><span>${t.icon}</span><b>Lv ${lv}</b></div>
          <strong>${escapeHtml(t.name)}</strong>
          <small>${lv} / ${t.max}</small>
          <p class="arc-crystal-now">${escapeHtml(now)}</p>
          <p class="arc-crystal-step">每級 ${escapeHtml(t.text)}</p>
          <button class="arc-home-buy" ${!full && m.dust >= cost ? '' : 'disabled'} onclick="ArcLobby.buyTrain('${t.id}')">
            ${full ? '已練滿' : `✦ ${cost}`}</button>
        </div>`;
    }).join('')}</div>
    <p class="arc-home-sub">修練可以一直升級、越來越貴;卡關的時候多打幾次存星塵,就能變強。</p>`;
  },

  /* ---------- 備戰 → 天賦樹:一棵真的樹 ----------
     根在下面,三條枝往上長(生命 / 力量 / 秘儀),點亮的枝會發光。
     點一顆節點看詳細,右邊那塊才有「點亮」的按鈕 —— 不會一點就扣星塵。 */
  TAL_ICON: { life: '❤️', might: '⚔️', arcane: '✨' },
  talSel: null,

  selTalent(id) { this.talSel = id; StudentApp.render(); },

  talentTab() {
    const m = ArcMeta.data, paths = Object.keys(ARC_TALENT_PATHS);
    const cols = paths.map(p => ARC_TALENTS.filter(t => t.path === p));
    const tiers = Math.max(...cols.map(c => c.length));
    const st = t => ArcMeta.hasTalent(t.id) ? 'is-have'
      : t.need && !ArcMeta.hasTalent(t.need) ? 'is-locked'
      : m.dust >= t.cost ? 'is-ready' : 'is-open';
    /* 連線:座標用 0~100 的百分比,和格子的中心對齊 */
    const X = i => (i + 0.5) / paths.length * 100, Y = r => (r + 0.5) / (tiers + 1) * 100;
    const lines = [];
    cols.forEach((col, i) => col.forEach((t, k) => {
      const y1 = Y(tiers - 1 - k), [x0, y0] = k ? [X(i), Y(tiers - k)] : [50, Y(tiers)];
      lines.push(`<line x1="${x0}" y1="${y0}" x2="${X(i)}" y2="${y1}" class="${ArcMeta.hasTalent(t.id) ? 'is-lit' : ''}"/>`);
    }));
    const sel = ARC_TALENTS.find(t => t.id === this.talSel) || ARC_TALENTS.find(t => st(t) === 'is-ready')
      || ARC_TALENTS.find(t => st(t) === 'is-open') || ARC_TALENTS[0];
    const ss = st(sel), need = sel.need && ARC_TALENTS.find(t => t.id === sel.need);
    const got = (m.talents || []).length;
    return `<div class="arc-tree-wrap">
      <div class="arc-tree" style="--cols: ${paths.length}; --rows: ${tiers + 1}">
        <svg class="arc-tree-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>
        ${paths.map((p, i) => `<span class="arc-tree-path" style="grid-column: ${i + 1}">${ARC_TALENT_PATHS[p]}</span>`).join('')}
        ${cols.map((col, i) => col.map((t, k) => `
          <button class="arc-node ${st(t)} ${t.id === sel.id ? 'is-sel' : ''}" style="grid-column: ${i + 1}; grid-row: ${tiers - k}"
                  onclick="ArcLobby.selTalent('${t.id}')" aria-label="${escapeHtml(t.name)}">
            <span class="arc-node-gem">${this.TAL_ICON[t.path] || '✦'}</span>
            <span class="arc-node-name">${escapeHtml(t.name)}</span>
          </button>`).join('')).join('')}
        <div class="arc-tree-root" style="grid-row: ${tiers + 1}"><span>✦</span><small>${got} / ${ARC_TALENTS.length}</small></div>
      </div>
      <aside class="arc-tree-card ${ss}">
        <span class="arc-tree-card-path">${this.TAL_ICON[sel.path] || ''} ${ARC_TALENT_PATHS[sel.path]}</span>
        <h3>${escapeHtml(sel.name)}</h3>
        <p>${escapeHtml(sel.text)}</p>
        <p class="arc-tree-card-note">${ss === 'is-have' ? '已經點亮,永久生效。'
          : ss === 'is-locked' ? `要先點亮「${escapeHtml(need ? need.name : '')}」。`
          : ss === 'is-ready' ? '星塵夠了,可以點亮。' : `還差 ✦ ${sel.cost - m.dust}。`}</p>
        <button class="arc-codex-go" ${ss === 'is-ready' ? '' : 'disabled'} onclick="ArcLobby.buyTalent('${sel.id}')">
          ${ss === 'is-have' ? '✦ 已點亮' : `點亮 ✦ ${sel.cost}`}</button>
      </aside>
    </div>`;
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
    if (!this.owned().length) { this.openPrep('school'); return; }
    this.prep = null;
    this.railOpen = false;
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
