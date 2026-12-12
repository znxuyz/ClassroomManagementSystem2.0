/* ============================================
   版本資訊 + 意見回饋
   ────────────────────────────────────────────
   每次推上新版本:在 CHANGELOG 最上面加一筆,APP_INFO.version 跟著改。
   學生端、老師端的「說明」最上面會出現「版本更新」,
   而且看到新版本之前「說明」那一顆會亮一個「新」。

   版本號規則(三段):大改版.新功能.修正
     · 第一段:整個介面大翻新才加
     · 第二段:有新功能
     · 第三段:只修 bug、小調整

   who:'學生' / '老師' / '全部' —— 學生端只列跟學生有關的。
============================================ */
const APP_INFO = {
  version: '2.7.1',
  date: '2026-12-11',
  /* 意見回饋表單(Google 表單)。老師建好表單之後把網址貼在這裡;
     留空的話「意見回饋」那顆按鈕就不會出現。
     怎麼建表單:docs/意見回饋表單.md */
  feedbackUrl: 'https://forms.gle/V7ZScqb4i3tvd9iC8'
};

const CHANGELOG = [
  { version: '2.7.1', date: '2026-12-11', items: [
    { type: '改善', who: '學生', text: '遊戲大廳主畫面更乾淨:流派、基礎修練、天賦樹、玩法說明都收進左下角的「備戰」;左邊的選單平常收起來,按左上角的小按鈕才展開' },
    { type: '改善', who: '學生', text: '遊戲大廳的主畫面換成真正的 3D 地城:整個畫面是一座會自己慢慢轉的地下大廳,中間是往下延伸的塔井,守護神獸浮在井口上。左下角選這一層要用的流派(和用解鎖券開新流派),右下角是升級(基礎修練、天賦樹)' },
    { type: '新功能', who: '學生', text: '秘儀地城改成爬塔:一座塔一直往下打,每層 10 波(第 10 波是 Boss 或精英大波),打完一波選一件遺物。每波開頭自動存檔,中途離開下次從那一波接著打;第 5 波是存檔點,力竭就從第 5 波(還沒到就從第 1 波)重來。通關時遺物化成星塵,下一層可以換流派' },
    { type: '新功能', who: '學生', text: '第一次進遊戲自己選起始流派;每通關 10 層得一張解鎖券,想開哪一派自己挑。天賦樹多了「基礎修練」:用星塵買生命、攻擊、護盾、爆擊、能量,可以一直升級。成就改成爬塔版(例如「用某流派累計通關 10 層」)' },
    { type: '新功能', who: '學生', text: '天干地支、煉金術有了各自的專屬遺物(每派 20 件固定 + 10 組可升級,例如五行輪盤、三合羅盤、銜尾蛇環、賢者之石碎片)。成就多 5 個,共 30 個:干支通曉、煉金學徒、五行流轉、賢者之石、六道歸一' },
    { type: '修正', who: '學生', text: '遊戲大廳挑遺物時,其他流派的專屬遺物不會再寫成「盧恩專用」' },
    { type: '新功能', who: '學生', text: '遊戲大廳多了兩個流派:天干地支(十天干是建木、金烏、燭龍、干將莫邪等上古神術,十二地支是生肖召喚;照木→火→土→金→水出牌,五行相生傷害 +25%)和煉金術(硫汞鹽三原質、七種金屬嬗變、黑白黃紅四道工序,最後煉成賢者之石)。天干地支要用任兩個流派抵達第 10 層、煉金術要累計 1000 星塵才解鎖' },
    { type: '新功能', who: '學生', text: '遊戲大廳的遺物補齊了:企劃表上 290 項(110 件固定、60 組可升級 I/II/III)全部都會掉落。可升級的遺物每升一階也會加一點屬性' },
    { type: '新功能', who: '學生', text: '新的「成就」選單(左邊,有開遊戲大廳的班才有):25 個成就分入門、進階、傳說三段,累計型的看得到進度條。遊戲大廳裡不再放成就' },
    { type: '新功能', who: '老師', text: '遊戲大廳(試玩版):設定 → 遊戲設定 可以只在某一個班打開。第一款遊戲「守護神獸 · 秘儀地城」:學生的守護神獸用盧恩符文闖地城,有小 Boss、大 Boss、十層守門者、遺物、商店、事件、天賦樹與成就。遊戲結果不影響積分' },
    { type: '新功能', who: '學生', text: '遊戲大廳裡,守護獸的系列有各自的開局加成(台灣特有種:生命上限 +15、中國神話:預知下 2 張牌、每層免費重洗 1 次、希臘神話:傷害 +8%、歐美傳說:爆擊率 +6%)。有開遊戲大廳的班,選守護獸時就看得到' },
    { type: '新功能', who: '學生', text: '遊戲大廳四個流派都能玩了:大阿爾克納(22 張塔羅)、易經卜卦(陰陽爻組卦)、西洋占星(12 星座 + 10 行星),各有自己的組合技、大招與專屬遺物。深層地城多了霜翼蝠、熔岩蛞蝓、影刺客' },
    { type: '修正', who: '學生', text: '十層守門者血量掉到一半變身時,上方的血條標題會立刻換成「狂怒」' }
  ] },
  { version: '2.7.0', date: '2026-12-11', items: [
    { type: '新功能', who: '學生', text: '守護獸從 8 隻變成 44 隻:台灣特有種、中國神話、希臘神話、歐美傳說四個系列。選守護獸時先選系列、再挑一隻,卡片上看得到牠長大後的樣子' },
    { type: '新功能', who: '老師', text: '幫學生選守護獸的視窗也改成先選系列、再選物種' }
  ] },
  { version: '2.6.9', date: '2026-12-11', items: [
    { type: '修正', who: '學生', text: '帝雉和台灣藍鵲的翅膀角度修好了:飛的時候翅膀放平往後拍,不會像拿著扇子;停下來翅膀往後收、貼著身體' }
  ] },
  { version: '2.6.8', date: '2026-12-11', items: [
    { type: '新功能', who: '學生', text: '台灣獼猴的守護神獸也變成 3D 的了:會走路、跑步,身邊有粉紅色的風和金色的光點。八隻守護神獸全部都是 3D 了' }
  ] },
  { version: '2.6.7', date: '2026-12-11', items: [
    { type: '新功能', who: '學生', text: '山羌的守護神獸也變成 3D 的了:四隻腳走路,身邊有綠色和金黃色的光' }
  ] },
  { version: '2.6.6', date: '2026-12-11', items: [
    { type: '新功能', who: '學生', text: '穿山甲的守護神獸也變成 3D 的了:四隻腳走路、尾巴會晃;身邊有金色沙塵和青色的光' }
  ] },
  { version: '2.6.5', date: '2026-12-11', items: [
    { type: '新功能', who: '學生', text: '台灣藍鵲的守護神獸也變成 3D 的了:停著收翅膀,移動時飛過去;身邊有藍紫色的風和橘色星芒' }
  ] },
  { version: '2.6.4', date: '2026-12-10', items: [
    { type: '新功能', who: '學生', text: '帝雉的守護神獸也變成 3D 的了:停著的時候翅膀收在身上,移動時拍翅膀飛過去再降落,點牠會張開翅膀;身邊有紫色閃電和星星' }
  ] },
  { version: '2.6.3', date: '2026-12-10', items: [
    { type: '新功能', who: '學生', text: '櫻花鉤吻鮭的守護神獸也變成 3D 的了:浮在半空中擺尾巴游來游去,身邊有藍色水流和櫻花色的光' }
  ] },
  { version: '2.6.2', date: '2026-12-09', items: [
    { type: '新功能', who: '學生', text: '石虎的守護神獸也變成 3D 的了:四隻腳走路,身邊有綠色的光' },
    { type: '修正', who: '學生', text: '有 3D 的守護獸,進房間時不會先閃一下 2D 圖才換成 3D' }
  ] },
  { version: '2.6.1', date: '2026-12-09', items: [
    { type: '新功能', who: '學生', text: '黑熊守護神獸身邊有特效了:藍色水流繞著轉、星芒一閃一閃、胸口寶石會發光,點牠跳的時候整套亮一下' }
  ] },
  { version: '2.6.0', date: '2026-12-09', items: [
    { type: '新功能', who: '學生', text: '台灣黑熊的守護神獸變成 3D 的了:會走路、會轉頭看你,點牠會跳' },
    { type: '改善', who: '學生', text: '房間裡的意見信箱會跟著房間風格換樣子(郵筒、樹屋、和風木箱、舷窗、太空艙)' }
  ] },
  { version: '2.5.1', date: '2026-12-09', items: [
    { type: '新功能', who: '學生', text: '「意見回饋」開放了:轉身看房間門旁邊的信箱,點它就能寫想要的功能、遇到的問題' }
  ] },
  { version: '2.5.0', date: '2026-12-08', items: [
    { type: '新功能', who: '全部', text: '說明裡多了「版本更新」,每次更新都寫在這裡' },
    { type: '新功能', who: '全部', text: '可以從「意見回饋」告訴老師想要的新功能或遇到的問題' },
    { type: '改善', who: '學生', text: '點數不夠時按兌換,會直接告訴你還差多少' },
    { type: '改善', who: '學生', text: '家具、房間風格、技能果實換了就能用,不再列兌換紀錄' },
    { type: '改善', who: '老師', text: '兌換紀錄只列實體獎品,技能果實改看兌換統計長條' },
    { type: '修正', who: '老師', text: '再按一次「上架家具」會讓存檔失敗(資料格式有誤)' }
  ] },
  { version: '2.4.0', date: '2026-12-07', items: [
    { type: '新功能', who: '學生', text: '每一件家具都會跟著房間風格換外型(森林、和室、海底、星空)' },
    { type: '改善', who: '學生', text: '電腦太舊、畫面太卡時,房間會自動改成省電畫質' },
    { type: '改善', who: '老師', text: '連續加分會合併成一次存檔,比較不容易用完每日額度' }
  ] },
  { version: '2.3.0', date: '2026-12-03', items: [
    { type: '新功能', who: '學生', text: '換房間風格會整間換一套:牆、地板、窗外風景、燈、書桌' },
    { type: '新功能', who: '學生', text: '「兌換」分成家具裝飾、技能果實、獎品三類' },
    { type: '改善', who: '學生', text: '家具、房間風格、技能果實不用等老師確認' },
    { type: '修正', who: '學生', text: '「作答紀錄(權限不足)」的錯誤訊息' }
  ] },
  { version: '2.2.0', date: '2026-12-02', items: [
    { type: '新功能', who: '學生', text: '守護獸的房間變成可以走進去的 3D 房間' },
    { type: '改善', who: '全部', text: '全站改成一條左側選單,學習挑戰收成下拉' }
  ] },
  { version: '2.1.1', date: '2026-12-01', items: [
    { type: '改善', who: '全部', text: '系統發現你開的是舊版時,會提醒你重新整理' },
    { type: '修正', who: '學生', text: '積木冒險按「檢查看看」時,老師的設定被忽略' }
  ] },
  { version: '2.1.0', date: '2026-11-30', items: [
    { type: '新功能', who: '學生', text: '守護獸有了自己的房間:可以兌換家具、自由擺放、換房間風格' },
    { type: '改善', who: '學生', text: '題庫全部答完還可以再答,佔領分拿一半' },
    { type: '修正', who: '學生', text: '進到題目裡面,考卷還是舊的' },
    { type: '修正', who: '學生', text: '守護獸四階的階梯不見了' },
    { type: '新功能', who: '老師', text: '可以一個班一個 Firebase 專案,切班會自動換' },
    { type: '新功能', who: '老師', text: '可以從備份檔匯入資料' },
    { type: '改善', who: '老師', text: '每日用量滿了會講清楚,時間到自己恢復' },
    { type: '改善', who: '老師', text: '沒在看蜂巢戰紀的人不再佔用讀取量' }
  ] },
  { version: '2.0.2', date: '2026-11-26', items: [
    { type: '新功能', who: '全部', text: '作業繳交改接 Google 雲端硬碟' },
    { type: '新功能', who: '學生', text: '技能果實可以用星星兌換' },
    { type: '修正', who: '學生', text: '剪刀石頭布:剛開始的那一瞬間不算' },
    { type: '新功能', who: '老師', text: 'AI 助手可以改接免費的 Gemini' },
    { type: '改善', who: '老師', text: '編輯題目時畫面不再一直整個重畫' }
  ] },
  { version: '2.0.1', date: '2026-11-23', items: [
    { type: '新功能', who: '學生', text: '積木冒險的「如果」可以按 ⊕ 加「否則如果」' },
    { type: '修正', who: '學生', text: '要自己畫圖的題目,畫得不一樣但正確也算對' },
    { type: '修正', who: '學生', text: '有亂數的題目會換幾組亂數都檢查,不會矇對' }
  ] },
  { version: '2.0.0', date: '2026-11-16', items: [
    { type: '新功能', who: '全部', text: '守護獸學園 2.0 開始記錄版本' }
  ] }
];

const AppInfo = {
  SEEN: 'guardian-seen-version',

  /* 這台電腦上看過的最新版本 */
  seen() {
    try { return localStorage.getItem(this.SEEN) || ''; } catch (e) { return ''; }
  },
  markSeen() {
    try { localStorage.setItem(this.SEEN, APP_INFO.version); } catch (e) { /* 無痕模式 */ }
  },
  /* 「說明」要不要亮「新」:有看過舊版、但還沒看過這一版。
     第一次用的人不亮 —— 對他來說全部都是新的,亮了也沒意義。 */
  hasNew() {
    const s = this.seen();
    if (!s) { this.markSeen(); return false; }
    return s !== APP_INFO.version;
  },

  /* 給說明頁用的兩段:版本更新、意見回饋 */
  helpSections(which) {
    const forStudent = which === 'student';
    const logs = CHANGELOG.map(v => {
      const items = v.items.filter(i => !forStudent || i.who !== '老師');
      if (!items.length) return '';
      return `<div class="changelog-ver">
          <div class="changelog-head"><strong>v${escapeHtml(v.version)}</strong>
            <span>${escapeHtml(v.date)}</span>
            ${v.version === APP_INFO.version ? '<span class="changelog-now">目前版本</span>' : ''}</div>
          ${items.map(i => `<div class="changelog-item">
            <span class="changelog-type is-${{ '新功能': 'new', '改善': 'better', '修正': 'fix' }[i.type] || 'new'}">${escapeHtml(i.type)}</span>
            ${escapeHtml(i.text)}</div>`).join('')}
        </div>`;
    }).filter(Boolean);
    /* 最近三版直接攤開,更早的收進「更早的版本」,點開才看 */
    const SHOW = 3;
    const older = logs.slice(SHOW);
    const html = logs.slice(0, SHOW).join('') + (older.length ? `
      <details class="changelog-older"><summary>更早的版本(${older.length} 個)</summary>
        ${older.join('')}</details>` : '');
    const secs = [{ icon: '🆕', title: '版本更新', items: [html] }];
    secs.push({ icon: '💬', title: '意見回饋', items: APP_INFO.feedbackUrl ? [
      `${forStudent ? '想要什麼新功能、哪裡壞掉了、哪裡看不懂,都可以告訴老師。' : '學生和老師的建議、bug 回報都會進到這份表單。'}
       <div style="margin-top:10px;">${this.feedbackButton()}</div>`
    ] : [forStudent ? '老師還沒開放意見回饋。' : '還沒設定意見回饋表單(設定方法見 docs/意見回饋表單.md)。'] });
    return secs;
  },

  feedbackButton(cls) {
    if (!APP_INFO.feedbackUrl) return '';
    return `<a class="btn btn-primary ${cls || ''}" href="${escapeHtml(APP_INFO.feedbackUrl)}"
               target="_blank" rel="noopener">💬 填寫意見回饋</a>`;
  }
};
