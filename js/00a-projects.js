/* ============================================
   多個 Firebase 專案(一個班一個)
   ────────────────────────────────────────────
   Firebase 免費方案是**每個專案**每天 5 萬次讀取。五個班擠在同一個專案裡,
   蜂巢戰紀打起來就會頂到上限 —— 一頂到,全班連積分都寫不進去。

   所以可以一個班開一個 Firebase 專案,但**網址還是同一個**:

       .../ClassroomManagementSystem2.0/?c=601

   後面帶哪一班,就連到那一班的專案。老師給每一班不同的連結就好,
   學生加一次書籤之後不必再選。

   ── 沒設定就照舊 ──
   PROJECTS 是空的(或只有一個)時,整個機制等於不存在,
   走的就是原本那一份 FIREBASE_CONFIG。所以不想分專案的人什麼都不必做。

   ── 代價(要先知道) ──
   · 每一個專案都要自己設定一次:Firestore、安全規則、Google 登入、
     授權網域、把自己設成 teacher。一個大約 15 分鐘。
   · 老師端切班級會變成**重新載入頁面**(換專案等於換資料庫)。
   · 跨班排行榜沒辦法做 —— 資料在不同的資料庫裡。
============================================ */

/* 一個班一筆。config 從 Firebase 控制台的「網頁應用程式」那一段複製過來。
   這一段可以公開,安全性是由 firestore.rules 控管(和單一專案時一樣)。

   例:
     { key: '601', name: '601 班', config: { apiKey: '…', projectId: '…', … } },
*/
const FIREBASE_PROJECTS = [
  // 還沒分專案 —— 留空就是全部共用下面那一份 FIREBASE_CONFIG
];

const Projects = {
  STORAGE: 'guardian-project-key',

  all() { return FIREBASE_PROJECTS.filter(p => p && p.key && p.config); },

  enabled() { return this.all().length > 0; },

  byKey(key) { return this.all().find(p => p.key === key) || null; },

  /* 網址上帶的那一個。?c=601 或 #c=601 都接受 ——
     有些通訊軟體會把問號後面吃掉,留一條後路。 */
  fromUrl() {
    try {
      const u = new URL(location.href);
      return (u.searchParams.get('c')
        || (location.hash.match(/[?&#]c=([^&]+)/) || [])[1] || '').trim();
    } catch (e) {
      return '';
    }
  },

  remembered() {
    try { return localStorage.getItem(this.STORAGE) || ''; }
    catch (e) { return ''; }
  },

  remember(key) {
    try {
      if (key) localStorage.setItem(this.STORAGE, key);
      else localStorage.removeItem(this.STORAGE);
    } catch (e) { /* 無痕模式:記不起來就每次從網址帶 */ }
  },

  /* 這一次要用哪一個專案。
     網址優先於記住的 —— 老師把 601 的連結傳給學生,
     學生上次用的是 605 也要以連結為準。 */
  current() {
    if (!this.enabled()) return null;
    const fromUrl = this.byKey(this.fromUrl());
    if (fromUrl) {
      this.remember(fromUrl.key);
      return fromUrl;
    }
    return this.byKey(this.remembered());
  },

  /* 要用的設定。沒分專案就是原本那一份。 */
  config() {
    const p = this.current();
    return p ? p.config : (typeof FIREBASE_CONFIG !== 'undefined' ? FIREBASE_CONFIG : null);
  },

  /* 還沒決定是哪一班 —— 要先讓他選,不能直接連。
     連錯專案的話他會用自己的帳號在別班的資料庫裡建一個空班級。 */
  needsPick() { return this.enabled() && !this.current(); },

  /* 換一班。等於換一個資料庫,所以一定要重新載入整頁 ——
     Firebase SDK 初始化之後沒辦法換專案,硬換會留下一堆指向舊專案的監聽。 */
  switchTo(key) {
    if (!this.byKey(key)) return;
    this.remember(key);
    const u = new URL(location.href);
    u.searchParams.set('c', key);
    location.href = u.toString();
  },

  /* 選班級的畫面。只有設定了多專案、而且還沒決定時才出現。
     沿用登入畫面那一張卡的樣式,不另外長一套。 */
  pickerHtml() {
    return `
      <div class="gate-card">
        <div class="gate-title">守護獸學園</div>
        <div class="gate-subtitle">— 請 選 擇 你 的 班 級 —</div>
        <div class="gate-desc">
          選過一次就會記住,下次直接進來。
        </div>
        <div class="proj-pick">
          ${this.all().map(p => `
            <button class="btn btn-primary btn-block"
                    onclick="Projects.switchTo('${escapeHtml(p.key)}')">
              ${escapeHtml(p.name || p.key)}
            </button>`).join('')}
        </div>
        <div class="gate-foot">
          沒有你的班級?請老師給你正確的連結(網址後面會帶
          <code>?c=班級</code>)。
        </div>
      </div>`;
  }
};
