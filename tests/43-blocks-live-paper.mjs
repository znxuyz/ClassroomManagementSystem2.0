/* ============================================
   學生進到題目裡面之後,考卷還要不要跟著更新
   ────────────────────────────────────────────
   老師回報兩件事,其實是同一個 bug:

     · 「我改了題目標題,學生畫面還是舊的」
     · 「我已經勾了『圖案自己畫』,學生還是一直被判錯」

   原因:bkTask 是學生**進去那一刻抄下來的一份考卷**。
   題目的即時監聽本來只在「還沒進去」的時候才更新畫面,
   所以已經在裡面的人,拿的是進去之前的舊考卷 —— 連判法都是舊的。
   老師看自己的畫面是對的,兩邊永遠對不起來。

   這一套盯住:
     1. 老師改了標題、敘述、提示,裡面的人會跟著變
     2. 判法變了(script / drawFree)也要換,而且上一次的結果要作廢
     3. **不可以把學生正在寫的程式洗掉** —— 這是最重要的一條,
        換考卷的時候重新 mount 編輯器,他半小時的進度就沒了
     4. 老師把題目收回去,裡面的人要被請出來,不是對著一題不存在的題目發呆
============================================ */
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

const r = await page.evaluate(async () => {
  const out = {};

  /* 假的即時監聽:把 callback 抓在手上,想推什麼就推什麼 */
  let push = null;
  Cloud.db = Cloud.db || {};
  Cloud.watchBlockTasks = (classId, cb) => { push = cb; return () => {}; };

  const paper = (over) => Object.assign({
    id: 'bk1', name: '積木挑戰4-剪刀石頭布', spec: '原本的敘述',
    points: 3, hints: ['提示一'], palette: null, free: true,
    starLimitPublic: 8, drawFree: false,
    script: [{ do: 'start', label: '開機' }],
    expect: [{ screen: null, frames: [] }]
  }, over || {});

  StudentApp.classInfo = { classId: 'c1', className: '601', name: '學生0' };
  StudentApp.myBlockWork = {};
  StudentApp.tab = 'blocks';
  StudentApp.activeQuiz = null;
  StudentApp.student = { id: 's0', currentPoints: 10, totalPoints: 10 };
  StudentApp.watchBlockTasks();
  push({ tasks: [paper()] });

  StudentApp.bkOpen('bk1');
  out.opened = !!StudentApp.bkTask && StudentApp.bkTask.name;

  /* 學生寫了一半的程式 */
  BlockEditor.program = [{ id: 'b1', t: 'on_start', body: [
    { id: 'b2', t: 'show_number', v: 7 }] }];
  /* x / y 是「放在畫布的哪裡」,不是程式的一部分 —— 比的時候要拿掉 */
  const noXY = o => JSON.stringify(o, (k, v) =>
    (k === 'x' || k === 'y') ? undefined : v);
  const mine = noXY(BlockEditor.value());
  StudentApp.bkResult = { pass: false, steps: [] };

  /* 老師改了標題、敘述,而且勾了「圖案自己畫」 */
  push({ tasks: [paper({
    name: '積木挑戰4-猜拳', spec: '改過的敘述', drawFree: true,
    hints: ['提示一', '提示二']
  })] });

  out.name = StudentApp.bkTask.name;
  out.spec = StudentApp.bkTask.spec;
  out.hints = (StudentApp.bkTask.hints || []).length;
  out.drawFree = StudentApp.bkTask.drawFree;
  out.resultCleared = StudentApp.bkResult === null;
  out.programKept = noXY(BlockEditor.value()) === mine;

  /* 只改敘述、判法沒變的話,上一次的結果不該被清掉 ——
     學生剛按完檢查,畫面上那句回饋不要無緣無故消失 */
  StudentApp.bkResult = { pass: true, steps: [] };
  push({ tasks: [paper({ name: '積木挑戰4-猜拳', spec: '又改了一次',
                         drawFree: true })] });
  out.resultKept = StudentApp.bkResult !== null;

  /* 老師把題目收回去 */
  push({ tasks: [] });
  out.kicked = StudentApp.bkTask === null;

  return out;
});

ok('學生進得去題目', r.opened === '積木挑戰4-剪刀石頭布', r.opened);
ok('老師改了標題,裡面的人跟著變', r.name === '積木挑戰4-猜拳', r.name);
ok('敘述也跟著變', r.spec === '改過的敘述', r.spec);
ok('提示也跟著變', r.hints === 2, String(r.hints));
ok('「圖案自己畫」這種**判法**的設定也要跟著變 —— '
   + '不然老師勾了,學生還是一直被判錯', r.drawFree === true);
ok('判法變了,上一次的檢查結果作廢', r.resultCleared === true);
ok('**學生寫到一半的程式不可以被洗掉**', r.programKept === true);
ok('只改敘述的話,剛按完的檢查結果不要無緣無故消失', r.resultKept === true);
ok('老師把題目收回去,裡面的人會被請出來', r.kicked === true);

await close();
process.exit(report('題目改了,裡面的人要跟著更新', lines, errors) ? 0 : 1);
