/* ============================================
   學生按「檢查看看」的那一條路
   ────────────────────────────────────────────
   這一套是從一個真實的失敗長出來的,而且那個失敗花了四天:

     老師勾了「圖案自己畫」,學生照著做、畫了自己的三張圖,
     系統還是說錯。老師改了題目、加了清空畫面、重新整理很多次,
     都沒用。我先懷疑是瀏覽器快取 —— **我猜錯了,而且推給了老師**。

   真正的原因:學生按「檢查看看」時,程式自己重組了一份考卷,
   只帶 script 和 expect:

       BlockJudge.runCompiled({ script: t.script, expect: t.expect }, program)

   drawFree、expectAll、seeds 全部被丟掉。所以「圖案自己畫」那個橫幅
   照樣顯示(那是讀題目畫的),判定卻完全沒收到這個設定。

   我之前寫的那些判定測試全部是對的 —— 它們直接呼叫 runCompiled,
   而學生走的不是那條路。**測錯了層。**

   所以這一套只做一件事:**從學生真的會按的那顆按鈕開始測。**
============================================ */
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

const r = await page.evaluate(() => {
  const out = {};
  const g = s => s.replace(/\//g, '');
  const show = grid => ({ t: 'show_leds', grid });
  const eq = (name, n) => ({ t: 'cmp', a: { t: 'var', name }, op: '=', b: n });

  /* 老師的剪刀石頭布:開機設 0、晃動抽 1~3、重複無限次四支 */
  const build = (name, pats) => ([
    { t: 'on_start', body: [{ t: 'set_var', name, v: 0 }] },
    { t: 'on_gesture', g: '晃動', body: [
      { t: 'set_var', name,
        v: { t: 'random', from: { t: 'num', v: 1 }, to: { t: 'num', v: 3 } } }] },
    { t: 'forever', body: [
      { t: 'if', cond: eq(name, 1), body: [show(pats[0])], elseBody: [
        { t: 'if', cond: eq(name, 2), body: [show(pats[1])], elseBody: [
          { t: 'if', cond: eq(name, 3), body: [show(pats[2])],
            elseBody: [{ t: 'clear' }] }] }] }] }
  ]);

  const TEACHER = [g('00100/00100/00100/00000/00000'),
                   g('01110/11011/10001/11011/01110'),
                   g('11111/10001/10001/10001/11111')];
  const MINE = [g('00010/00100/01000/00000/00000'),
                g('00100/01010/10001/01010/00100'),
                g('11011/10101/01110/10101/11011')];

  /* 老師出題 → 發布 → 學生拿到的就是 papers() 裡那一份 */
  state.blockTasks = [{
    id: 'bk4', name: '積木挑戰4-剪刀石頭布', spec: '…', points: 3,
    status: 'open', free: true, drawFree: true, hints: [],
    solution: build('猜拳', TEACHER)
  }];
  const paper = BlockTasks.papers()[0];
  out.published = !!paper;
  out.paperHasDrawFree = paper && paper.drawFree === true;
  out.paperHasSeeds = !!(paper && paper.seeds && paper.seeds.length === 3);
  out.paperHasAll = !!(paper && paper.expectAll && paper.expectAll.length === 3);

  /* 學生端:照真的流程走 —— 進題目、寫程式、按「檢查看看」 */
  StudentApp.classInfo = { classId: 'C1', className: '601', name: '鄭同學' };
  StudentApp.blockTasks = [paper];
  StudentApp.myBlockWork = {};
  StudentApp.bkHints = 0;
  StudentApp.student = { id: 's0', currentPoints: 0, totalPoints: 0 };
  StudentApp.tab = 'blocks';

  const check = (program) => {
    StudentApp.bkTask = paper;
    StudentApp.bkResult = null;
    BlockEditor.mount(document.createElement('div'), { program });
    StudentApp.bkCheck();
    return StudentApp.bkResult;
  };

  const r1 = check(build('123', MINE));
  out.ownDrawing = { kind: r1.kind, score: r1.score, text: r1.text };

  const r2 = check(build('猜拳', TEACHER));
  out.sameAsTeacher = { kind: r2.kind, score: r2.score };

  /* 該擋的還是要擋 —— 不可以為了讓它過就整題放水 */
  const r3 = check(build('123', [MINE[0], MINE[0], MINE[2]]));
  out.duplicate = { kind: r3.kind, text: r3.text };

  const r4 = check(build('123', [g('00100/00100/00000/00000/00000'), MINE[1], MINE[2]]));
  out.tooEmpty = { kind: r4.kind, text: r4.text };

  /* 少寫一支:只有三種亂數都跑過才抓得到(expectAll 被丟掉就抓不到) */
  const r5 = check([
    { t: 'on_start', body: [{ t: 'set_var', name: '123', v: 0 }] },
    { t: 'on_gesture', g: '晃動', body: [
      { t: 'set_var', name: '123',
        v: { t: 'random', from: { t: 'num', v: 1 }, to: { t: 'num', v: 3 } } }] },
    { t: 'forever', body: [
      { t: 'if', cond: eq('123', 1), body: [show(MINE[0])], elseBody: [
        { t: 'if', cond: eq('123', 2), body: [show(MINE[1])],
          elseBody: [{ t: 'clear' }] }] }] }
  ]);
  out.missingBranch = { kind: r5.kind, text: r5.text };

  /* 沒勾「圖案自己畫」的題目,照舊嚴格比 */
  state.blockTasks[0].drawFree = false;
  const strict = BlockTasks.papers()[0];
  StudentApp.blockTasks = [strict];
  StudentApp.bkTask = strict;
  StudentApp.bkResult = null;
  BlockEditor.mount(document.createElement('div'), { program: build('123', MINE) });
  StudentApp.bkCheck();
  out.strictStillStrict = StudentApp.bkResult.kind;

  return out;
});

ok('老師發布的考卷帶著「圖案自己畫」', r.paperHasDrawFree === true);
ok('也帶著三種亂數(少寫一支才躲不掉)',
   r.paperHasSeeds === true && r.paperHasAll === true);

ok('**學生畫自己的三張圖,按「檢查看看」會過** —— '
   + '這一條四天前就該成立,但學生那條路把 drawFree 丟掉了',
   r.ownDrawing.kind === 'pass',
   r.ownDrawing.score + '% · ' + r.ownDrawing.text);
ok('和老師畫得一樣當然也要過', r.sameAsTeacher.kind === 'pass',
   r.sameAsTeacher.score + '%');

ok('三種情況畫成同一張還是要擋,而且說得出原因',
   r.duplicate.kind === 'fail' && /同一張/.test(r.duplicate.text),
   r.duplicate.text);
ok('一張只亮兩顆還是要擋',
   r.tooEmpty.kind === 'fail' && /亮 3 顆燈/.test(r.tooEmpty.text),
   r.tooEmpty.text);
ok('少寫一支還是要擋(這一條靠的就是被丟掉的那組亂數)',
   r.missingBranch.kind === 'fail', r.missingBranch.text);
ok('沒勾「圖案自己畫」的題目照舊嚴格比',
   r.strictStillStrict === 'fail');

await close();
process.exit(report('學生按「檢查看看」的那一條路', lines, errors) ? 0 : 1);
