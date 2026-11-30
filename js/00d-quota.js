/* ============================================
   用量滿了之後的事
   ────────────────────────────────────────────
   Firebase 免費方案的額度是**每個專案每天**算的,而且時間一到會自己重置
   —— 重置時間是太平洋時間的午夜,換算成台灣時間是下午 4 點
   (美國夏令時間那半年是下午 3 點,所以不能寫死,要當場算)。

   額度用完之後 Firestore 會回 resource-exhausted,讀寫全部被擋。
   原本的行為是各處各自 console.warn 一句,畫面上什麼都沒有 ——
   學生只會看到「怎麼按都沒反應」,老師只會看到積分存不進去,
   兩邊都不知道發生什麼事,也不知道等一下就會好。

   這個模組做三件事:
     1. 認出這個錯(不要和網路斷線、權限不足混在一起)
     2. 在畫面上講清楚:現在的狀況、幾點會恢復、不是你的問題
     3. **到時間自己恢復** —— 不必等誰來按重新整理

   另外每隔幾分鐘試一次:額度是整個專案共用的,別班的人少用一點、
   或老師中途開了帳單,可能提早就通了。通了就直接恢復,不用等到下午 4 點。
============================================ */

const Quota = {
  ZONE: 'America/Los_Angeles',   // 免費額度照太平洋時間算
  PROBE_EVERY: 5 * 60 * 1000,

  out: false,        // 現在是不是處於「額度用完」
  since: 0,
  _timer: null,
  _probe: null,

  /* 是不是「額度用完」。
     權限不足、網路斷線都不是 —— 那兩種等到明天也不會好,
     訊息要講的話也完全不一樣。 */
  isQuota(e) {
    if (!e) return false;
    const code = e.code || '';
    if (code === 'resource-exhausted') return true;
    // compat 版 SDK 偶爾只給訊息,沒給 code
    return /resource[-_ ]?exhausted|quota.*exceed/i.test(e.message || '');
  },

  /* 下一次重置是什麼時候(本地時間的 Date)。
     太平洋時間的午夜 —— 夏令時間會差一小時,所以當場用時區算,
     不要寫死「下午 4 點」。 */
  nextReset(from) {
    const now = from ? new Date(from) : new Date();
    /* 先問「此刻在太平洋是幾點幾分」,再往前推到那邊的午夜,
       然後加一天。用時區偏移硬算的話,夏令時間交界那幾天會錯。 */
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: this.ZONE, hour12: false,
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).formatToParts(now).reduce((a, p) => (a[p.type] = p.value, a), {});
    const h = Number(parts.hour) % 24;
    const m = Number(parts.minute);
    const s = Number(parts.second);
    const sinceMidnight = ((h * 60 + m) * 60 + s) * 1000;
    return new Date(now.getTime() - sinceMidnight + 24 * 3600 * 1000);
  },

  resetText() {
    const d = this.nextReset();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const today = d.toDateString() === new Date().toDateString();
    return (today ? '今天 ' : '明天 ') + hh + ':' + mm;
  },

  /* 哪裡抓到這個錯就叫一下。重複叫沒關係。 */
  note(e) {
    if (!this.isQuota(e) || this.out) return this.out;
    this.out = true;
    this.since = Date.now();
    console.warn('[用量] 今天的額度用完了,', this.resetText(), '會自己恢復');
    this.show();
    this.schedule();
    return true;
  },

  /* 恢復。整頁重新載入是最乾淨的做法 ——
     額度用完的那段時間裡,各種監聽與快取的狀態已經亂了,
     一條一條接回去不如重來一次。 */
  resume(why) {
    if (!this.out) return;
    console.info('[用量]', why || '額度恢復了', ',重新載入');
    this.out = false;
    clearTimeout(this._timer);
    clearInterval(this._probe);
    location.reload();
  },

  schedule() {
    clearTimeout(this._timer);
    clearInterval(this._probe);

    // 到重置時間自己恢復。多等 30 秒,免得剛好卡在邊界又撞一次。
    const wait = Math.max(5000, this.nextReset() - Date.now() + 30000);
    this._timer = setTimeout(() => this.resume('時間到了'), wait);

    /* 中途也試試看:額度是整個專案共用的,別班的人少用一點
       (或老師開了帳單)可能提早就通了。一次只花 1 筆讀取。 */
    this._probe = setInterval(() => this.try(), this.PROBE_EVERY);
  },

  async try() {
    if (!this.out || !Cloud || !Cloud.db) return;
    try {
      await Cloud.db.collection('classes').limit(1).get();
      this.resume('提早恢復了');
    } catch (e) {
      /* 還是不行就繼續等。權限不足也算「通了」—— 那代表讀得到伺服器,
         只是這個身分沒權限,和額度沒關係。 */
      if (!this.isQuota(e)) this.resume('伺服器回應了');
    }
  },

  /* 畫面上的那一條。用原生的 DOM,不依賴任何畫面框架 ——
     額度用完的時候,畫面可能正卡在任何一個狀態。 */
  show() {
    if (document.getElementById('quotaBar')) return;
    const bar = document.createElement('div');
    bar.id = 'quotaBar';
    bar.className = 'quota-bar';
    bar.innerHTML = `
      <strong>今天的雲端用量滿了</strong>
      <span>資料暫時存不進去也讀不到新的。
        <b>${this.resetText()}</b> 會自動恢復,這個畫面會自己重新載入 ——
        不用一直重整,也不是你的問題。</span>
      <button type="button" onclick="Quota.try()">現在試一次</button>`;
    document.body.appendChild(bar);
  }
};
