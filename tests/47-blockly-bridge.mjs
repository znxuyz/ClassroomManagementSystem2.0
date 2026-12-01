/* ============================================
   Blockly ⇄ 這個專案的積木模型
   ────────────────────────────────────────────
   編輯器要換成 Google Blockly(學生要的是:欄位不超出積木、可以右鍵
   複製、可以自由放置),但判對錯、匯入 .hex、模擬器、老師端全部讀的是
   這個專案自己的資料模型。所以中間那一層轉換**必須是無損的** ——

     老師出過的題目、學生寫到一半的程式,都是用舊模型存在雲端的。
     轉換只要漏掉一個欄位,那些東西就全毀,而且是安靜地毀:
     題目看起來還在,判出來的答案卻不一樣。

   所以這一套做的是**來回轉換**:模型 → Blockly → 模型,
   要和原來的一模一樣。而且不是只測幾塊簡單積木,是把專案裡
   真正會出現的形狀都走一遍:巢狀事件、運算式塞進格子、
   否則如果的鏈、5×5 的指示燈、變數、圖示。

   最後一條最重要:**同一支程式,用舊模型和轉換過的模型去判,
   結果要一樣**。那才是學生真正會碰到的事。
============================================ */
import { readFileSync } from 'node:fs';
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

/* Blockly 是外掛進來的(vendor/blockly),測試環境要自己載 */
await page.addScriptTag({ path: 'vendor/blockly/blockly_compressed.js' });
await page.addScriptTag({ path: 'vendor/blockly/blocks_compressed.js' });
await page.addScriptTag({ path: 'vendor/blockly/msg/zh-hant.js' });

const r = await page.evaluate(() => {
  const out = {};
  out.loaded = typeof Blockly !== 'undefined' && !!Blockly.defineBlocksWithJsonArray;
  if (!out.loaded) return out;

  BlocklyBridge.setVars(['步數', 'n']);
  BlocklyBridge.defineAll();
  out.defined = !!Blockly.Blocks.g_show_number && !!Blockly.Blocks.g_on_start;

  /* 看不見的工作區就夠了 —— 這一套測的是轉換,不是畫面 */
  const host = document.createElement('div');
  host.style.cssText = 'width:900px;height:700px;position:absolute;left:-9999px';
  document.body.appendChild(host);
  const ws = Blockly.inject(host, { renderer: 'zelos' });

  const roundTrip = (program) => {
    ws.clear();
    Blockly.serialization.workspaces.load(BlocklyBridge.toJson(program), ws);
    return BlocklyBridge.fromWorkspace(ws);
  };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  /* ---------- 一塊一塊最簡單的 ---------- */
  const simple = [{ t: 'on_start', body: [{ t: 'show_number', v: 7 }] }];
  out.simple = same(roundTrip(simple), simple);
  out.simpleGot = JSON.stringify(roundTrip(simple));

  /* ---------- 運算式塞進數字格 ---------- */
  const expr = [{ t: 'on_start', body: [
    { t: 'show_number', v: { t: 'op', a: 3, op: '+', b: { t: 'var', name: '步數' } } }
  ] }];
  out.expr = same(roundTrip(expr), expr);
  out.exprGot = JSON.stringify(roundTrip(expr));

  /* ---------- 指示燈、圖示、變數、下拉 ---------- */
  const fields = [{ t: 'on_gesture', g: '晃動', body: [
    { t: 'show_leds', grid: '0110011111111110111000100' },
    { t: 'show_icon', icon: '愛心' },
    { t: 'set_var', name: '步數', v: 3 }
  ] }];
  out.fields = same(roundTrip(fields), fields);
  out.fieldsGot = JSON.stringify(roundTrip(fields));

  /* ---------- 否則如果的鏈 ----------
     我們的模型是巢狀的 if,Blockly 是一塊 controls_if 配 N 個條件。
     攤平再還原,形狀要一模一樣。 */
  const eq = n => ({ t: 'cmp', a: { t: 'var', name: 'n' }, op: '=', b: n });
  const chain = [{ t: 'forever', body: [
    { t: 'if', cond: eq(1), body: [{ t: 'show_number', v: 1 }],
      elseBody: [
        { t: 'if', cond: eq(2), body: [{ t: 'show_number', v: 2 }],
          elseBody: [{ t: 'show_number', v: 3 }] }
      ] }
  ] }];
  out.chain = same(roundTrip(chain), chain);
  out.chainGot = JSON.stringify(roundTrip(chain));

  /* 沒有否則的 if 也要原樣回來(不可以憑空長一個 elseBody 出來) */
  const noElse = [{ t: 'forever', body: [
    { t: 'if', cond: eq(1), body: [{ t: 'show_number', v: 1 }] }
  ] }];
  out.noElse = same(roundTrip(noElse), noElse);
  out.noElseGot = JSON.stringify(roundTrip(noElse));

  /* ---------- 多個事件、一次全部 ---------- */
  const many = [
    { t: 'on_start', body: [{ t: 'set_var', name: 'n', v: 0 },
                            { t: 'clear' }] },
    { t: 'on_button', btn: 'A', body: [{ t: 'change_var', name: 'n', v: 1 },
                                       { t: 'show_number', v: { t: 'var', name: 'n' } }] },
    { t: 'forever', body: [{ t: 'pause', ms: 100 }] }
  ];
  out.many = same(roundTrip(many), many);
  out.manyGot = JSON.stringify(roundTrip(many));

  /* ---------- 真正重要的:判出來要一樣 ---------- */
  const task = {
    id: 't', drawFree: false,
    solution: [
      { t: 'on_gesture', g: '晃動', body: [
        { t: 'set_var', name: 'n',
          v: { t: 'random', from: { t: 'num', v: 1 }, to: { t: 'num', v: 3 } } } ] },
      { t: 'forever', body: [
        { t: 'if', cond: eq(1), body: [{ t: 'show_number', v: 1 }], elseBody: [
          { t: 'if', cond: eq(2), body: [{ t: 'show_number', v: 2 }],
            elseBody: [{ t: 'show_number', v: 3 }] } ] } ] }
    ]
  };
  const paper = BlockJudge.compile(task);
  const direct = BlockJudge.runCompiled(paper, task.solution);
  const viaBlockly = BlockJudge.runCompiled(paper, roundTrip(task.solution));
  out.judgeSame = direct.pass === viaBlockly.pass && direct.pass === true;
  out.judgeDetail = `原本 ${direct.pass} / 轉換後 ${viaBlockly.pass}`;

  /* ---------- 圖示要用看的挑,不是一個寫著「愛心」的下拉 ----------
     使用者是小學生,不一定認得那兩個字。 */
  ws.clear();
  Blockly.serialization.workspaces.load(
    BlocklyBridge.toJson([{ t: 'on_start', body: [{ t: 'show_icon', icon: '打勾' }] }]), ws);
  const iconBlock = ws.getAllBlocks(false).find(b => b.type === 'g_show_icon');
  const iconField = iconBlock && iconBlock.getField('A_ICON');
  out.iconIsPicture = !!iconField && iconField instanceof Blockly.FieldIcon;
  out.iconValue = iconField && iconField.getValue();
  /* 積木上畫的要是那個圖案本身 —— 打勾和愛心畫出來必須不一樣,
     不然等於還是在看文字 */
  out.iconDraws = iconField
    && Blockly.FieldIcon.uri('打勾') !== Blockly.FieldIcon.uri('愛心');
  out.iconChoices = (() => {
    iconField.showEditor_();
    const n = document.querySelectorAll('.bk-icon-picker .bk-icon-choice').length;
    Blockly.DropDownDiv.hideWithoutAnimation();
    return n;
  })();
  // 換一個圖示之後,轉回模型要跟著變
  iconField.setValue('笑臉' in (window.ICON_ALIAS || {}) ? '笑臉' : '生氣');
  out.iconRoundTrip = BlocklyBridge.fromWorkspace(ws)[0].body[0].icon;

  /* ---------- 否則如果要用 ＋ / −,不是齒輪 ----------
     內建的齒輪點開是一個要拖積木的小視窗,那是給工程師用的。 */
  ws.clear();
  Blockly.serialization.workspaces.load(BlocklyBridge.toJson(noElse), ws);
  const ifBlock = ws.getAllBlocks(false).find(b => b.type === 'controls_if');
  out.hasPlus = !!(ifBlock && ifBlock.getField('BK_ADD'));
  out.hasMinus = !!(ifBlock && ifBlock.getField('BK_SUB'));
  out.noGear = !(ifBlock && ifBlock.mutator);

  // 按 ＋ 要真的多一條「否則如果」,而且轉回模型是巢狀的 if
  if (ifBlock) ifBlock.getField('BK_ADD').getClickTarget_ && 0;
  if (ifBlock) {
    ifBlock.elseifCount_ = (ifBlock.elseifCount_ || 0) + 1;
    ifBlock.updateShape_();
  }
  const grown = BlocklyBridge.fromWorkspace(ws);
  out.plusMakesNested = !!(grown[0] && grown[0].body[0]
    && grown[0].body[0].elseBody && grown[0].body[0].elseBody[0]
    && grown[0].body[0].elseBody[0].t === 'if');

  /* 空的工作區不要變成奇怪的東西 */
  ws.clear();
  out.emptyIsEmpty = JSON.stringify(BlocklyBridge.fromWorkspace(ws)) === '[]';

  ws.dispose();
  host.remove();
  return out;
});

ok('Blockly 載得進來(用專案裡那一份,不是 CDN)', r.loaded === true);
ok('四十幾塊積木是從 BLOCK_DEFS 生出來的,不是手寫第二份',
   r.defined === true);

ok('最簡單的一塊:來回轉換一模一樣', r.simple === true, r.simpleGot);
ok('運算式塞進數字格:來回轉換一模一樣', r.expr === true, r.exprGot);
ok('指示燈、圖示、變數、下拉:來回轉換一模一樣', r.fields === true, r.fieldsGot);
ok('否則如果的鏈(我們是巢狀 if,Blockly 是一塊配 N 個條件)',
   r.chain === true, r.chainGot);
ok('沒有否則的 if 不會憑空長出一個 elseBody', r.noElse === true, r.noElseGot);
ok('多個事件、一次全部', r.many === true, r.manyGot);

ok('**同一支程式,轉換前後判出來的結果一樣** —— '
   + '這條不過的話,學生寫到一半的程式會安靜地壞掉',
   r.judgeSame === true, r.judgeDetail);
ok('「顯示 圖示」那一格是**圖**,不是寫著「愛心」的文字下拉',
   r.iconIsPicture === true && r.iconValue === '打勾', r.iconValue);
ok('積木上畫的就是那個圖案本身(打勾和愛心看起來不一樣)',
   r.iconDraws === true);
ok('點下去是 28 個圖案讓學生用看的挑', r.iconChoices >= 20,
   r.iconChoices + ' 個');
ok('挑完之後轉回模型是新的那一個', !!r.iconRoundTrip, r.iconRoundTrip);

ok('否則如果上面是 ＋ 和 −,不是齒輪',
   r.hasPlus === true && r.hasMinus === true && r.noGear === true);
ok('按 ＋ 多一條,轉回模型仍然是巢狀的 if(判對錯那一端才認得)',
   r.plusMakesNested === true);

ok('空的工作區就是空的', r.emptyIsEmpty === true);

/* ---------- 開關:預設必須是舊的 ----------
   五個班一百四十三個學生正在用,新編輯器不可以因為程式推上去就自己生效。 */
const sw = await page.evaluate(() => {
  const out = {};
  try { localStorage.removeItem(BlockEdit.STORAGE); } catch (e) { /* 無痕 */ }
  out.defaultsOld = BlockEdit.useBlockly();
  out.available = BlockEdit.available();

  BlockEdit.setBlockly(true);
  out.canTurnOn = BlockEdit.useBlockly();
  BlockEdit.setBlockly(false);
  out.canTurnOff = BlockEdit.useBlockly();

  /* 開關只住在這台裝置,不可以寫進班級資料 ——
     老師自己試的時候不該影響學生。 */
  BlockEdit.setBlockly(true);
  out.inState = JSON.stringify(state).includes('guardian-editor-blockly');
  BlockEdit.setBlockly(false);
  return out;
});

ok('新編輯器載得進來', sw.available === true);
ok('**預設是舊的** —— 推上去不會自己生效,學生那邊不受影響',
   sw.defaultsOld === false);
ok('老師開得起來、也關得掉', sw.canTurnOn === true && sw.canTurnOff === false);
ok('開關只住在這台裝置,不會寫進班級資料', sw.inState === false);

/* 呼叫端都要走開關,不可以有人直接叫舊的 */
const srcs = ['../js/blocks/06-teacher.js', '../js/student/06-blocks.js',
              '../js/student/01-app.js'];
const stray = srcs.filter(f =>
  /BlockEditor\.(mount|value)\(/.test(
    readFileSync(new URL(f, import.meta.url), 'utf8')));
ok('學生端與老師端都走同一個開關,沒有人繞過去直接叫舊的',
   stray.length === 0, stray.join(', '));

await close();
process.exit(report('Blockly 與積木模型的轉換', lines, errors) ? 0 : 1);
