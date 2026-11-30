/* ============================================
   讀取量:沒在看的人不要付錢
   ────────────────────────────────────────────
   老師回報:五個班擠在同一個 Firebase 專案,蜂巢戰紀打起來就頂到
   免費額度。頂到之後連積分都寫不進去 —— 不是只有遊戲壞掉。

   算過之後最大的一筆是這個:**學生一登入就訂閱整場戰況,而且一整天掛著**。
   他在看守護獸、做測驗、寫積木的時候,全班每答對一題,
   他那台都要付一次讀取。30 人的班、一節課幾百題,
   光是「沒在看的人」就吃掉幾千次。

   所以:只有真的站在蜂巢戰紀那一頁的人才接戰況。

   這一套盯住:
     1. 預設不接 —— 一登入不會自己掛上去
     2. 切到蜂巢戰紀才接,切走就放掉
     3. 設定那一條**一直都要在** —— 分頁要不要出現靠它,只有一份文件
     4. 老師那一台一律接 —— 自動壓縮和失手補登都靠他
     5. 老師收工把學生踢回守護獸時也要放掉(那條路沒走 setTab)

   另外驗多專案的切法:一個班一個 Firebase 專案、同一個網址用 ?c= 區分。
============================================ */
import { readFileSync } from 'node:fs';
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

const r = await page.evaluate(() => {
  const out = {};
  const live = { config: 0, events: 0, fails: 0, attempts: 0 };

  // 把四條流換成假的,記下「現在有幾條掛著」
  const fake = (k) => (...args) => {
    live[k]++;
    return () => { live[k]--; };
  };
  Cloud.ready = true;
  Object.defineProperty(Cloud, 'uid', { value: 'KID', configurable: true });
  Cloud.watchTerritoryConfig = (cid, cb) => { out._cfg = cb; return fake('config')(); };
  Cloud.watchTerritoryEvents = fake('events');
  Cloud.watchTerritoryFails = fake('fails');
  Cloud.watchTerritoryAttempts = fake('attempts');

  /* 學生端:onUpdate 有值 = 學生(見 TerritoryGame.isTeacherSide) */
  TerritoryGame.start(() => {}, 'C1');
  out._cfg({ status: 'running', wrongPenalty: 2, compactedAt: 0 });

  out.idleEvents = live.events;
  out.idleFails = live.fails;
  out.idleConfig = live.config;
  out.idleAttempts = live.attempts;

  TerritoryGame.setLive(true);
  out.liveEvents = live.events;
  out.liveFails = live.fails;
  out.liveAttempts = live.attempts;      // 嘗試紀錄一律只有老師那台訂

  TerritoryGame.setLive(false);
  out.offEvents = live.events;
  out.offFails = live.fails;
  out.stillConfig = live.config;

  TerritoryGame.stop();

  /* 老師端:沒有 onUpdate */
  TerritoryGame.start(null, 'C1');
  out._cfg({ status: 'running', wrongPenalty: 2, compactedAt: 0 });
  out.teacherEvents = live.events;
  out.teacherAttempts = live.attempts;
  TerritoryGame.stop();
  out.afterStop = live.events + live.fails + live.config + live.attempts;

  return out;
});

ok('學生登入後預設**不接**戰況(沒在看就不要付錢)',
   r.idleEvents === 0 && r.idleFails === 0,
   `事件 ${r.idleEvents} · 失手 ${r.idleFails}`);
ok('但設定那一條一直都在 —— 分頁要不要出現靠它,只有一份文件',
   r.idleConfig === 1);
ok('嘗試紀錄一律只有老師那台訂(最大的一份集合)',
   r.idleAttempts === 0);

ok('切到蜂巢戰紀才接上去', r.liveEvents === 1 && r.liveFails === 1,
   `事件 ${r.liveEvents} · 失手 ${r.liveFails}`);
ok('學生端仍然不訂嘗試紀錄', r.liveAttempts === 0);
ok('切走就放掉', r.offEvents === 0 && r.offFails === 0,
   `事件 ${r.offEvents} · 失手 ${r.offFails}`);
ok('切走之後設定那一條還在(不然分頁會消失)', r.stillConfig === 1);

ok('老師那一台一律接(自動壓縮與失手補登靠他)',
   r.teacherEvents === 1 && r.teacherAttempts === 1,
   `事件 ${r.teacherEvents} · 嘗試 ${r.teacherAttempts}`);
ok('stop() 之後全部放乾淨,不會漏監聽', r.afterStop === 0, String(r.afterStop));

/* ---------- 切走的另一條路 ---------- */
const src = readFileSync(new URL('../js/student/04-war.js', import.meta.url), 'utf8');
ok('老師收工把學生踢回守護獸時也要放掉(那條路沒走 setTab)',
   /this\.tab = 'pet';[\s\S]{0,200}TerritoryGame\.setLive\(false\)/.test(src));
const app = readFileSync(new URL('../js/student/01-app.js', import.meta.url), 'utf8');
ok('切分頁時會跟著開關',
   /setTab\([\s\S]{0,400}TerritoryGame\.setLive\(tab === 'war'\)/.test(app));

/* ---------- 一個班一個 Firebase 專案 ---------- */
const p = await page.evaluate(() => {
  const out = {};
  out.offByDefault = Projects.enabled();      // 還沒設定 → 整個機制等於不存在
  out.configFallsBack = Projects.config() === FIREBASE_CONFIG;
  out.noPickNeeded = Projects.needsPick();

  // 假裝老師設定了三個班
  const keep = FIREBASE_PROJECTS.slice();
  FIREBASE_PROJECTS.push(
    { key: '601', name: '601 班', config: { projectId: 'p601' } },
    { key: '605', name: '605 班', config: { projectId: 'p605' } });

  Projects.remember('');
  out.needsPickWhenUnknown = Projects.needsPick();
  out.picker = /601 班[\s\S]*605 班/.test(Projects.pickerHtml());

  Projects.remember('605');
  out.remembered = (Projects.current() || {}).key;
  out.usesItsConfig = (Projects.config() || {}).projectId;

  // 網址優先於記住的 —— 老師把 601 的連結傳出去,上次用 605 的人也要跟著換
  Projects.fromUrl = () => '601';
  out.urlWins = (Projects.current() || {}).key;

  // 網址帶了不存在的班級 → 不要亂連,回去問
  Projects.fromUrl = () => '999';
  Projects.remember('');
  out.unknownKey = Projects.needsPick();

  FIREBASE_PROJECTS.length = 0;
  keep.forEach(x => FIREBASE_PROJECTS.push(x));
  return out;
});

ok('沒設定多專案時整個機制等於不存在(不想分的人什麼都不必做)',
   p.offByDefault === false && p.configFallsBack === true
   && p.noPickNeeded === false);
ok('設定了多專案但還不知道是哪一班 → 先讓他選,不要亂連',
   p.needsPickWhenUnknown === true && p.picker === true);
ok('選過就記住', p.remembered === '605' && p.usesItsConfig === 'p605',
   p.remembered + ' / ' + p.usesItsConfig);
ok('網址優先於記住的 —— 老師發 601 的連結,上次用 605 的人也要跟著換',
   p.urlWins === '601', p.urlWins);
ok('網址帶了不存在的班級 → 回去問,不要連到別班的資料庫',
   p.unknownKey === true);

/* ---------- 老師切班:介面不變,只是有些班在別的資料庫 ---------- */
const sw = await page.evaluate(() => {
  const out = {};
  const keep = FIREBASE_PROJECTS.slice();
  FIREBASE_PROJECTS.push(
    { key: '601', name: '601 班', config: { projectId: 'p601' } },
    { key: '605', name: '605 班', config: { projectId: 'p605' } });
  Projects.remember('601');

  window.__apply(window.__fixture({ students: 4, historyPer: 1, questions: 0 }));
  state.myClasses = [{ id: state.classId, className: '601' }];
  renderClassSwitcher();
  const sel = document.querySelector('.class-switcher-select');
  out.html = sel ? sel.innerHTML : '';
  out.hasOther = /__proj:605/.test(out.html);
  out.noSelf = !/__proj:601/.test(out.html);
  out.stillManage = /__manage/.test(out.html);

  let went = '';
  const real = Projects.switchTo;
  Projects.switchTo = k => { went = k; };
  onClassSwitcherChange({ value: '__proj:605' });
  out.went = went;
  Projects.switchTo = real;

  FIREBASE_PROJECTS.length = 0;
  keep.forEach(x => FIREBASE_PROJECTS.push(x));
  Projects.remember('');
  return out;
});

ok('別的班也在同一個下拉裡(介面不變,老師不必記哪一班在哪個資料庫)',
   sw.hasOther === true);
ok('自己這一班不會重複出現', sw.noSelf === true);
ok('「管理班級…」還在', sw.stillManage === true);
ok('選到別的班就切過去(換資料庫,所以是重新載入)', sw.went === '605', sw.went);

await close();
process.exit(report('讀取量與多專案', lines, errors) ? 0 : 1);
