/* ============================================
   編輯器:自由擺放、複製貼上、不要一直存
   ────────────────────────────────────────────
   老師用了一個學期之後,指名要的就三件事:

     1. 可以複製貼上積木
     2. 積木可以隨意擺,不是只能排成直直一排
     3. 不要一直刷新畫面(他的話:「可以都先不儲存,按測試再比對就好」)

   第三件的真正原因不是畫面重畫,是**存檔**:
   老師每挪一塊積木就 save() 一次,而 save() 會把所有開放中的題目
   重新編譯一遍考卷(每題三種亂數、每種跑十步)。題目一多就卡,
   拖曳變得一頓一頓的。

   這一套盯住的,是這三件事最容易做壞的地方:

     · 自由擺放之後,**舊的程式還要打得開**(以前存的沒有座標)
     · 複製出來的積木要有**自己的 id** —— 共用 id 的話,
       改一塊另一塊會跟著變,那是最難查的一種 bug
     · 快捷鍵**不可以搶走格子裡的打字** —— 在數字格按 Ctrl+C
       應該是複製那個數字
     · 存檔延後了,但**離開題目前一定要存掉**,不然最後幾下會不見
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
  const host = document.createElement('div');
  host.id = 'bk_free';
  host.style.cssText = 'width:900px;height:600px';
  document.body.appendChild(host);

  /* ---------- 舊的程式(沒有座標)還要打得開 ---------- */
  BlockEditor.mount(host, { program: [
    { t: 'on_start', body: [{ t: 'show_number', v: 1 }] },
    { t: 'on_button', btn: 'A', body: [{ t: 'show_number', v: 2 }] }
  ] });
  out.oldOpens = document.querySelectorAll('#bk_free .bk-top').length;
  out.autoLaidOut = BlockEditor.program.every(b =>
    typeof b.x === 'number' && typeof b.y === 'number');
  // 自動排出來的不可以疊在一起
  out.notStacked = BlockEditor.program[0].y !== BlockEditor.program[1].y;

  /* ---------- 畫布要撐得開 ----------
     絕對定位的積木撐不開捲動範圍,沒有墊片的話第二塊就被切掉。 */
  const pad = document.querySelector('#bk_free .bk-canvas-pad');
  out.hasPad = !!pad;
  out.padCovers = pad
    && parseInt(pad.style.height) > Math.max(...BlockEditor.program.map(b => b.y));

  /* ---------- 座標要存得下來 ---------- */
  BlockEditor.program[0].x = 320;
  BlockEditor.program[0].y = 180;
  BlockEditor.render();
  const top = document.querySelector('#bk_free .bk-top');
  out.honoursXY = top && top.style.left === '320px' && top.style.top === '180px';
  out.inValue = (() => {
    const v = BlockEditor.value()[0];
    return v.x === 320 && v.y === 180;
  })();

  /* 座標不可以影響判對錯 —— 它只是「放在哪裡」,不是程式的一部分 */
  const withXY = BlockEditor.value();
  const withoutXY = withXY.map(b => {
    const c = JSON.parse(JSON.stringify(b));
    delete c.x; delete c.y;
    return c;
  });
  const paper = BlockJudge.compile({ id: 't', solution: withoutXY });
  out.judgeIgnoresXY = BlockJudge.runCompiled(paper, withXY).pass;

  /* ---------- 複製貼上 ---------- */
  const first = BlockEditor.program[0];
  BlockEditor.select(first.id);
  out.selected = BlockEditor.sel === first.id;
  out.selShows = !!document.querySelector('#bk_free .bk-blk.is-sel');

  const before = BlockEditor.program.length;
  BlockEditor.copy();
  BlockEditor.paste();
  out.pasted = BlockEditor.program.length === before + 1;

  const a = BlockEditor.program[0];
  const b = BlockEditor.program[BlockEditor.program.length - 1];
  out.newIds = a.id !== b.id
    && a.body[0].id !== b.body[0].id;        // 裡面那一塊也要有新的 id
  const bare = o => {
    const c = JSON.parse(JSON.stringify(o));
    const strip = x => {
      delete x.id; delete x.x; delete x.y;
      Object.values(x).forEach(v => {
        if (Array.isArray(v)) v.forEach(y => y && typeof y === 'object' && strip(y));
        else if (v && typeof v === 'object') strip(v);
      });
      return x;
    };
    return JSON.stringify(strip(c));
  };
  out.sameShape = bare(a) === bare(b);
  out.shapeA = bare(a);
  out.shapeB = bare(b);
  // 貼在旁邊一點,不要完全疊住(疊住看起來像沒反應)
  out.offset = b.x !== a.x || b.y !== a.y;

  /* 改了複製出來的那一塊,原本那一塊不可以跟著變 ——
     共用 id 或共用物件的話就會,而且那是最難查的一種 bug */
  b.body[0].v = 99;
  out.independent = a.body[0].v !== 99;

  /* ---------- 刪除 ---------- */
  BlockEditor.select(b.id);
  const n = BlockEditor.program.length;
  BlockEditor.removeSelected();
  out.deleted = BlockEditor.program.length === n - 1;

  /* ---------- 右鍵選單 ---------- */
  BlockEditor.select(BlockEditor.program[0].id);
  BlockEditor.showMenu(100, 100, BlockEditor.program[0].id);
  const menu = document.getElementById('bkMenu');
  out.menu = menu ? [...menu.querySelectorAll('button')].map(x => x.textContent.trim()) : [];
  BlockEditor.closeMenu();
  out.menuCloses = !document.getElementById('bkMenu');

  /* ---------- 運算式不能單獨放在畫布上 ---------- */
  BlockEditor.clip = { t: 'num', v: 5 };
  const n2 = BlockEditor.program.length;
  const pasteExpr = BlockEditor.paste();
  out.exprRefused = pasteExpr === false && BlockEditor.program.length === n2;

  host.remove();
  return out;
});

ok('以前存的程式(沒有座標)還打得開,而且會自動排好',
   r.oldOpens === 2 && r.autoLaidOut === true && r.notStacked === true,
   r.oldOpens + ' 塊');
ok('畫布撐得開 —— 不然絕對定位的積木會被切掉',
   r.hasPad === true && r.padCovers === true);
ok('放在哪裡就記在哪裡', r.honoursXY === true && r.inValue === true);
ok('**座標不影響判對錯** —— 它只是「放在哪」,不是程式的一部分',
   r.judgeIgnoresXY === true);

ok('點一下選得起來,而且看得出選到哪一塊',
   r.selected === true && r.selShows === true);
ok('複製貼上多出一塊', r.pasted === true);
ok('**複製出來的有自己的 id**(連裡面那一塊也是)', r.newIds === true);
ok('而且內容一模一樣', r.sameShape === true, r.shapeA + ' / ' + r.shapeB);
ok('貼在旁邊一點,不要完全疊住(疊住看起來像沒反應)', r.offset === true);
ok('改了複製出來的那一塊,原本那一塊不會跟著變', r.independent === true);
ok('刪得掉', r.deleted === true);

ok('右鍵選單有複製、貼上、刪除',
   JSON.stringify(r.menu) === JSON.stringify(['複製', '貼上', '刪除']),
   r.menu.join('/'));
ok('選單點掉會關', r.menuCloses === true);
ok('運算式不能單獨放在畫布上(它一定要塞在格子裡)', r.exprRefused === true);

/* ---------- 快捷鍵不可以搶走格子裡的打字 ---------- */
const src = readFileSync(new URL('../js/blocks/04-editor.js', import.meta.url), 'utf8');
ok('在格子裡打字時不攔快捷鍵(Ctrl+C 應該是複製那個數字)',
   /tagName === 'INPUT'[\s\S]{0,120}return;/.test(src));
ok('滑鼠不在編輯器上時不攔快捷鍵(同一頁還有別的東西)',
   /this\._hover/.test(src));

/* ---------- 存檔延後,但離開前一定要存掉 ---------- */
const t = readFileSync(new URL('../js/blocks/06-teacher.js', import.meta.url), 'utf8');
ok('老師改積木不再是每一下都存 —— 停手才存',
   /saveSoon\(\)/.test(t) && !/t\.solution = program;[\s\S]{0,200}\n\s*save\(\);/.test(t));
ok('**離開題目前一定要存掉**,不然最後幾下會不見',
   /closeEdit\(\)\s*{\s*this\.flushSave\(\)/.test(t));
const app = readFileSync(new URL('../js/99-app.js', import.meta.url), 'utf8');
ok('關頁面、切走分頁也會存掉(手機上常常不觸發 beforeunload)',
   /visibilitychange/.test(app) && /pagehide/.test(app)
   && /flushSave/.test(app));

await close();
process.exit(report('編輯器:自由擺放與複製貼上', lines, errors) ? 0 : 1);
