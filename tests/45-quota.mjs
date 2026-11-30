/* ============================================
   今天的用量滿了
   ────────────────────────────────────────────
   Firebase 免費額度是**每個專案每天**算的,用完之後 Firestore 把讀寫
   全部擋掉,而且**時間一到會自己重置**(太平洋時間的午夜,
   換算成台灣時間是下午 4 點;美國夏令時間那半年是 3 點,所以不能寫死)。

   原本的行為是各處各自 console.warn 一句,畫面上什麼都沒有 ——
   學生只看到「怎麼按都沒反應」,老師只看到積分存不進去,
   兩邊都不知道發生什麼事、也不知道等一下就會好。

   這一套盯住:
     1. 認得出這個錯,而且**不要**把權限不足、網路斷線算進去
        (那兩種等到明天也不會好,訊息要講的也完全不一樣)
     2. 畫面上有一條講清楚幾點恢復
     3. 重置時間要用時區當場算,不可以寫死 16:00
     4. 時間到了自己恢復,不必等誰來按重新整理
     5. 中途也會試 —— 額度是整個專案共用的,別班少用一點可能提早就通了
============================================ */
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

const r = await page.evaluate(async () => {
  const out = {};

  /* ---------- 認錯 ---------- */
  out.byCode = Quota.isQuota({ code: 'resource-exhausted' });
  out.byMessage = Quota.isQuota({ message: 'Quota exceeded for reads' });
  out.notPermission = Quota.isQuota({ code: 'permission-denied' });
  out.notOffline = Quota.isQuota({ code: 'unavailable', message: 'client is offline' });
  out.notNull = Quota.isQuota(null);

  /* ---------- 重置時間 ---------- */
  // 太平洋時間的午夜。隨便挑一個時刻,算出來的那一刻在太平洋應該是 00:00
  const at = Quota.nextReset(Date.UTC(2026, 10, 30, 3, 12, 0));
  const pac = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', hour12: false,
    hour: '2-digit', minute: '2-digit'
  }).format(at);
  out.pacMidnight = pac;
  out.inFuture = Quota.nextReset() > Date.now();
  // 夏令時間那半年要差一小時,所以兩個季節算出來的台灣時間不可以一樣
  const winter = Quota.nextReset(Date.UTC(2026, 0, 15, 3, 0, 0)).getUTCHours();
  const summer = Quota.nextReset(Date.UTC(2026, 6, 15, 3, 0, 0)).getUTCHours();
  out.dstDiffers = winter !== summer;

  /* ---------- 畫面 ---------- */
  Quota.out = false;
  const bar0 = !document.getElementById('quotaBar');
  out.noBarBefore = bar0;

  // 不是額度的錯不要跳
  Quota.note({ code: 'permission-denied' });
  out.quietOnOther = !document.getElementById('quotaBar');

  let reloaded = 0;
  Quota.resume = function (why) { reloaded++; this.out = false; };

  const hit = Quota.note({ code: 'resource-exhausted' });
  out.returnsTrue = hit === true;
  const bar = document.getElementById('quotaBar');
  out.hasBar = !!bar;
  out.saysWhen = bar ? /\d\d:\d\d/.test(bar.textContent) : false;
  out.saysNotYourFault = bar ? /不是你的問題/.test(bar.textContent) : false;

  // 叫第二次不要疊出第二條
  Quota.note({ code: 'resource-exhausted' });
  out.onlyOneBar = document.querySelectorAll('.quota-bar').length;

  /* ---------- 中途試一次 ---------- */
  Quota.out = true;
  Cloud.db = { collection: () => ({ limit: () => ({ get: async () => ({}) }) }) };
  await Quota.try();
  out.resumedWhenOk = reloaded >= 1;

  Quota.out = true;
  reloaded = 0;
  Cloud.db = { collection: () => ({ limit: () => ({ get: async () => {
    throw { code: 'resource-exhausted' };
  } }) }) };
  await Quota.try();
  out.staysWhenStillOut = reloaded === 0;

  // 伺服器有回應(只是沒權限)就當成通了
  Quota.out = true;
  Cloud.db = { collection: () => ({ limit: () => ({ get: async () => {
    throw { code: 'permission-denied' };
  } }) }) };
  await Quota.try();
  out.resumedOnOtherError = reloaded >= 1;

  if (bar) bar.remove();
  return out;
});

ok('認得出 resource-exhausted', r.byCode === true && r.byMessage === true);
ok('**不要**把權限不足和網路斷線算成額度用完 —— '
   + '那兩種等到明天也不會好',
   r.notPermission === false && r.notOffline === false && r.notNull === false);

ok('重置時刻在太平洋時間是午夜', r.pacMidnight === '00:00', r.pacMidnight);
ok('算出來的是未來的時間', r.inFuture === true);
ok('夏令時間會自己差一小時(所以不能寫死下午 4 點)', r.dstDiffers === true);

ok('沒出事的時候畫面上沒有那一條', r.noBarBefore === true);
ok('別種錯誤不要跳那一條', r.quietOnOther === true);
ok('額度用完會跳出來,而且回報「這是額度問題」', r.hasBar === true && r.returnsTrue === true);
ok('上面寫得出幾點會恢復', r.saysWhen === true);
ok('而且講明「不是你的問題」—— 不然學生會以為是自己弄壞的',
   r.saysNotYourFault === true);
ok('叫很多次也只有一條', r.onlyOneBar === 1, String(r.onlyOneBar));

ok('中途試到通了就恢復', r.resumedWhenOk === true);
ok('還沒通就繼續等', r.staysWhenStillOut === true);
ok('伺服器有回應(只是沒權限)也算通了 —— 那和額度無關',
   r.resumedOnOtherError === true);

await close();
process.exit(report('用量滿了之後', lines, errors) ? 0 : 1);
