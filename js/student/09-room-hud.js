/* ============================================
   學生主畫面:全螢幕的房間
   ────────────────────────────────────────────
   原本的守護獸分頁是「左邊一張卡、右邊一堆區塊、下面一條長長的紀錄」。
   房間做出來之後那個版面就不對了 —— 房間被擠成右邊一小格,
   而它才是這一頁真正要看的東西。

   所以守護獸這一頁改成:**房間佔滿整個畫面**,其餘的東西收成
   兩塊懸浮的 UI:

     · 左上角一張毛玻璃小卡:班級姓名、守護獸與經驗值、可用積分
     · 下方一排圓鈕:擺設、挑戰(有未完成會亮紅點)、兌換、排行榜、說明

   詳細的資料(技能、本週統計、積分明細)收進**房間裡那台電腦** ——
   點電腦會開一個擬真的螢幕視窗。這樣主畫面永遠是乾淨的,
   想看細節的人自己去點,而不是一打開就被一面牆的數字糊住。

   ── 為什麼電腦的位置要從 Blender 來 ──
   房間會轉,電腦在畫面上的位置跟著變。那個範圍是算圖時把螢幕的
   八個角投影出來存下來的(room-data.js 的 desk),不是猜的 ——
   所以不管轉到哪一格,點的位置都準。
============================================ */
Object.assign(StudentApp, {

  pcOpen: false,
  pcTab: 'pet',

  /* ---------- 左上角那張卡 ---------- */
  roomHudHtml(s) {
    const stage = PetEngine.getStage(s.totalPoints);
    const next = STAGE_THRESHOLDS[stage + 1];
    const pct = next ? Math.min(100, Math.round(s.totalPoints / next * 100)) : 100;
    const species = PET_SPECIES.find(p => p.id === s.pet);

    return `
      <div class="hud-card">
        <div class="hud-who">
          <span class="hud-class">${escapeHtml(this.classInfo.className)}</span>
          <span class="hud-name">${escapeHtml(this.classInfo.name)}</span>
        </div>
        <div class="hud-pet">
          <span class="hud-pet-name">${escapeHtml(
            s.petName || (species ? species.name : '守護獸'))}</span>
          <span class="hud-stage">${STAGE_NAMES[stage]}</span>
        </div>
        <div class="hud-bar" role="progressbar" aria-valuenow="${pct}"
             aria-valuemin="0" aria-valuemax="100"
             aria-label="距離下一階段">
          <i style="width:${pct}%"></i>
        </div>
        <div class="hud-xp">${next
          ? `再 ${Math.max(0, next - s.totalPoints)} 經驗進化`
          : '已達最高階段'}</div>
        <div class="hud-points">
          <strong>${s.currentPoints}</strong><span>可用積分</span>
          ${(s.starsEarned || 0) ? `<em>★ ${this.myStars()}</em>` : ''}
        </div>
      </div>`;
  },

  /* ---------- 下面那一排圓鈕 ----------
     分頁列收起來之後,去別的地方的路就剩這一排 ——
     所以挑戰那一顆的紅點不能省,不然學生不會知道老師出了新的東西。 */
  roomDockHtml(pending) {
    const st = k => this.tabState(k, pending);
    const blocks = st('blocks');
    const war = st('war');
    const hw = st('homework');
    const todo = (st('quiz').badge || 0) + (blocks.badge || 0) + (hw.badge || 0);

    const btn = (key, icon, label, badge, on) => !on ? '' : `
      <button class="dock-btn" onclick="StudentApp.setTab('${key}')"
              title="${label}" aria-label="${label}">
        <span class="dock-ico">${icon}</span>
        <span class="dock-label">${label}</span>
        ${badge > 0 ? `<span class="dock-badge">${badge}</span>` : ''}
      </button>`;

    return `
      <div class="room-dock">
        <button class="dock-btn ${PetRoom.editing ? 'is-on' : ''}"
                onclick="StudentApp.toggleRoomEdit()"
                title="房間擺設" aria-label="房間擺設">
          <span class="dock-ico">🪑</span>
          <span class="dock-label">擺設</span>
        </button>
        ${btn('quiz', '📝', '挑戰', todo, true)}
        ${btn('war', '🐝', '蜂巢戰紀', 0, war.live)}
        ${btn('shop', '🎁', '兌換', 0, true)}
        ${btn('rank', '🏅', '排行榜', 0, true)}
        ${btn('help', '❓', '說明', 0, true)}
      </div>`;
  },

  /* ---------- 房間裡那台電腦 ----------
     位置由算圖時投影出來的 desk 決定,所以房間轉到哪它就在哪。 */
  roomPcHtml() {
    const f = PetRoom.meta && PetRoom.meta.frames[PetRoom.frame];
    const d = f && f.desk;
    if (!d) return '';
    return `
      <button class="room-pc" id="roomPc" type="button"
              style="left:${d.x * 100}%; top:${d.y * 100}%;
                     width:${d.w * 100}%; height:${d.h * 100}%"
              aria-label="點擊查看個人資料">
        <span class="room-pc-tag">點擊查看個人資料</span>
      </button>`;
  },

  /* 房間轉動時,電腦的位置要跟著走 */
  syncRoomPc() {
    const el = document.getElementById('roomPc');
    const f = PetRoom.meta && PetRoom.meta.frames[PetRoom.frame];
    if (!el || !f || !f.desk) return;
    const d = f.desk;
    el.style.left = (d.x * 100) + '%';
    el.style.top = (d.y * 100) + '%';
    el.style.width = (d.w * 100) + '%';
    el.style.height = (d.h * 100) + '%';
  },

  /* ---------- 電腦視窗 ---------- */
  openPc(tab) {
    this.pcOpen = true;
    if (tab) this.pcTab = tab;
    this.render();
  },

  closePc() {
    this.pcOpen = false;
    this.render();
  },

  setPcTab(tab) {
    this.pcTab = tab;
    this.render();
  },

  pcHtml(s) {
    if (!this.pcOpen) return '';
    const TABS = [
      ['pet', '守護獸狀態'],
      ['week', '本週積分'],
      ['log', '積分紀錄']
    ];
    return `
      <div class="pc-back" onclick="StudentApp.closePc()">
        ${/* 視窗本身不要跟著關 —— 點裡面是在用它,不是要關掉 */''}
        <div class="pc-win" role="dialog" aria-modal="true"
             aria-label="個人資料" onclick="event.stopPropagation()">
          <div class="pc-bezel">
            <div class="pc-screen">
              <div class="pc-tabs">
                ${TABS.map(([k, label]) => `
                  <button class="pc-tab ${this.pcTab === k ? 'is-on' : ''}"
                          onclick="StudentApp.setPcTab('${k}')">${label}</button>`).join('')}
                <div class="pc-sp"></div>
                <button class="pc-x" onclick="StudentApp.closePc()"
                        aria-label="關閉">✕</button>
              </div>
              <div class="pc-body">
                ${this.pcTab === 'pet' ? this.pcPetHtml(s) : ''}
                ${this.pcTab === 'week' ? this.renderWeekCard(s) : ''}
                ${this.pcTab === 'log' ? this.renderHistory() : ''}
              </div>
            </div>
          </div>
          <div class="pc-stand"></div>
        </div>
      </div>`;
  },

  /* 守護獸狀態:進化階段 + 已經學會的技能。
     沒學會的**不要一個一個列出來** —— 那會變成一面「你沒有的東西」的牆,
     看起來像在催他花錢。只寫還有幾個,想看就自己去商店。 */
  pcPetHtml(s) {
    const stage = PetEngine.getStage(s.totalPoints);
    const next = STAGE_THRESHOLDS[stage + 1];
    const owned = SkillEngine.ownedSkills(s);
    const left = PET_SKILLS.length - owned.length;

    return `
      <div class="pc-pet">
        <div class="pc-pet-top">
          <div class="pc-pet-img">${PetEngine.getIcon(s)}</div>
          <div>
            <div class="pc-pet-name">${escapeHtml(s.petName || '守護獸')}</div>
            <div class="pc-pet-stage">${STAGE_NAMES[stage]}</div>
            <div class="pc-pet-xp">累積經驗 ${s.totalPoints}${
              next ? ` · 再 ${Math.max(0, next - s.totalPoints)} 進化` : ' · 已達最高階段'}</div>
          </div>
        </div>

        ${/* 四階階梯。只寫「成獸」看不出那是第幾階、後面還有沒有 ——
             這一塊在改版時差點被弄丟,是測試抓回來的。 */''}
        <div class="pet-ladder" aria-hidden="true">
          ${STAGE_NAMES.map((n, i) => `
            <span class="pet-ladder-step ${i < stage ? 'done' : ''} ${i === stage ? 'now' : ''}">
              <span class="pet-ladder-dot"></span>
              <span class="pet-ladder-name">${escapeHtml(n)}</span>
            </span>`).join('')}
        </div>

        <div class="pc-sec-title">學會的技能
          <small>${owned.length} / ${PET_SKILLS.length}</small></div>
        ${owned.length ? `
          <div class="pc-skills">
            ${groupByArea(owned, sk => sk.area).map(g => `
              <div class="pc-skill-group">
                <div class="pc-skill-area">${g.info.icon} ${escapeHtml(g.info.name)}</div>
                ${g.items.map(sk => {
                  const n = SkillEngine.usesAt(sk.id, stage);
                  return `<div class="pc-skill">
                    ${skillIconHtml(sk, 30)}
                    <div>
                      <div class="pc-skill-name">${escapeHtml(sk.name)}</div>
                      <div class="pc-skill-use">${n > 0
                        ? `這一階每週 ${n} 次` : '這一階還不能用,進化後解鎖'}</div>
                    </div>
                  </div>`;
                }).join('')}
              </div>`).join('')}
          </div>`
        : '<div class="pc-empty">還沒有技能 —— 到兌換商店換一顆技能果實就學得會。</div>'}

        ${left > 0 ? `
          <div class="pc-more">
            還有 <strong>${left}</strong> 個技能沒學會。
            <button class="btn btn-accent btn-small"
                    onclick="StudentApp.closePc(); StudentApp.setTab('shop')">
              去兌換商店看看
            </button>
          </div>` : ''}
      </div>`;
  }
});
