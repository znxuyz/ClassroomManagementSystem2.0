/* ============================================
   全螢幕的守護獸房間
   ────────────────────────────────────────────
   守護獸那一頁本來是「左邊一張卡、右邊一堆區塊、下面一條長長的紀錄」。
   房間做出來之後那個版面就不對了 —— 房間被擠成右邊一小格,
   而它才是這一頁真正要看的東西。

   改成:房間佔滿整個畫面,其餘收成兩塊懸浮 UI(左上角一張毛玻璃小卡、
   下面一排圓鈕),細節收進房間裡那台電腦。

   這一套盯住的,是這個改版最容易壞掉的幾個地方:

     1. **分頁列收起來之後,路不能斷** —— 去別的地方只剩那一排圓鈕,
        而且挑戰那一顆的紅點不能省,不然學生不會知道老師出了新東西。
     2. **拖著轉房間不可以誤觸電腦** —— 電腦就在畫面中間,
        不擋的話每轉一次就跳一個視窗出來。
     3. **房間轉動時電腦要跟著走**,不然點的位置會和看到的位置差一截。
     4. 電腦視窗裡,沒學會的技能**只寫還有幾個** ——
        一個一個列出來會變成一面「你沒有的東西」的牆。
     5. 積分明細在視窗裡**自己捲**,不要把整個視窗撐長到分頁被推出畫面。
     6. 房間的圖還沒放進來時要退回原本的版面 ——
        沒有房間的全螢幕畫面是一片空白。
============================================ */
import { readFileSync } from 'node:fs';
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium, { width: 1440, height: 1000 });
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

await page.evaluate(() => {
  window.__apply(window.__fixture({ students: 8, historyPer: 4, questions: 3 }));
  const s = state.students[0];
  s.pet = 'bear';
  s.totalPoints = 420;
  s.currentPoints = 56;
  s.petName = '小黑';
  s.starsEarned = 12;
  s.inventory = [SkillEngine.fruitId(PET_SKILLS[0].id),
                 SkillEngine.fruitId(PET_SKILLS[1].id)];
  state.skills = { enabled: true, weeks: 1 };
  // 有一份沒交的考卷 —— 挑戰那一顆才會有紅點
  state.quizzes = [{ id: 'z1', title: '乘法小考', name: '乘法小考', status: 'open',
    pointsPerQuestion: 2, scoreMode: 'all',
    questions: [{ id: 'q1', type: 'choice', text: '3×3',
                  options: ['9', '6'], answer: 0 }] }];
  showApp();
  navGoItem('preview', 'preview', '');
});
await page.waitForTimeout(2600);
const f = () => page.frames().find(x => x !== page.mainFrame());
await page.evaluate(() => { StudentPreview.setDevice('desktop'); });
await page.waitForTimeout(1200);

const a = await f().evaluate(() => {
  const r = document.querySelector('.room-page');
  const room = document.querySelector('.room-page .room');
  return {
    fullscreen: !!r,
    noHeader: !document.querySelector('.student-header'),
    noTabs: document.querySelectorAll('.student-tab').length,
    noPane: !document.querySelector('.student-pane'),
    roomFills: room ? Math.round(room.getBoundingClientRect().width) : 0,
    viewport: Math.round(window.innerWidth),
    name: (document.querySelector('.hud-name') || {}).textContent || '',
    petName: (document.querySelector('.hud-pet-name') || {}).textContent || '',
    points: (document.querySelector('.hud-points strong') || {}).textContent || '',
    bar: (document.querySelector('.hud-bar i') || {}).style.width || '',
    dock: [...document.querySelectorAll('.dock-label')].map(x => x.textContent.trim()),
    badge: (document.querySelector('.dock-badge') || {}).textContent || ''
  };
});

ok('守護獸那一頁是全螢幕的房間', a.fullscreen === true);
ok('頁首、分頁列、下面那一長條都收起來了',
   a.noHeader && a.noTabs === 0 && a.noPane,
   `分頁 ${a.noTabs} 個`);
ok('房間撐滿整個寬度', Math.abs(a.roomFills - a.viewport) <= 2,
   `${a.roomFills} / ${a.viewport}`);

ok('左上角那張卡上有班級姓名、守護獸、經驗值、可用積分',
   a.name.includes('學生0') && a.petName.includes('小黑')
   && a.points === '56' && /%/.test(a.bar),
   `${a.name} · ${a.petName} · ${a.points} · ${a.bar}`);

ok('**去別的地方的路還在**:擺設、學習挑戰、兌換、排行榜、說明',
   ['擺設', '學習挑戰', '兌換', '排行榜', '說明'].every(x => a.dock.includes(x)),
   a.dock.join('/'));
ok('挑戰那一顆的紅點不能省(分頁列收起來之後只剩這裡會通知)',
   Number(a.badge) > 0, a.badge);

/* ---------- 電腦 ---------- */
const b = await f().evaluate(() => {
  const pc = document.getElementById('roomPc');
  const box = pc ? pc.getBoundingClientRect() : null;
  const out = {
    exists: !!pc,
    tag: pc ? (pc.textContent || '').trim() : '',
    at: box ? [Math.round(box.left), Math.round(box.top)] : null
  };

  /* 拖著轉房間不可以誤觸。模擬:按下去、移開一段距離、再放開。 */
  const fire = (type, x, y) => pc.dispatchEvent(new PointerEvent(type, {
    clientX: x, clientY: y, bubbles: true }));
  StudentApp.pcOpen = false;
  fire('pointerdown', 400, 300);
  pc.dispatchEvent(new MouseEvent('click', { clientX: 480, clientY: 300, bubbles: true }));
  out.afterDrag = StudentApp.pcOpen;

  // 原地點一下就要開
  fire('pointerdown', 400, 300);
  pc.dispatchEvent(new MouseEvent('click', { clientX: 401, clientY: 301, bubbles: true }));
  out.afterTap = StudentApp.pcOpen;
  return out;
});

ok('房間裡有一台電腦,而且上面寫著可以點', b.exists === true
   && /點擊查看個人資料/.test(b.tag), b.tag);
ok('**拖著轉房間不會誤觸** —— 不然每轉一次就跳一個視窗出來',
   b.afterDrag === false);
ok('原地點一下會開', b.afterTap === true);

/* 電腦的熱區是**算出來的**:desk 是圖上的比例,而圖會放大到蓋滿容器、
   還會因為上下看而上下滑動。算錯的話點的位置會和看到的差一截。

   轉頭之後有兩種正確結果:書桌還看得到就要移位置,轉到背後去就要
   整個收起來(不收的話畫面邊緣會有一塊看不見卻點得到的東西)。 */
const c = await f().evaluate(() => {
  StudentApp.closePc();
  const el = () => document.getElementById('roomPc');
  const read = () => ({ hidden: el().style.display === 'none',
                        left: Math.round(el().getBoundingClientRect().left),
                        top: Math.round(el().getBoundingClientRect().top) });
  PetRoom.show(0);
  PetRoom.setPan(0);
  const before = read();
  PetRoom.show(1);
  const turned = read();
  PetRoom.show(0);
  PetRoom.setPan(-1);
  const panned = read();
  PetRoom.setPan(0);
  return { before, turned, panned };
});
ok('上下看的時候電腦也跟著走(熱區是算出來的,不是固定的百分比)',
   !c.panned.hidden && c.panned.top !== c.before.top,
   c.before.top + ' → ' + c.panned.top);
ok('房間轉動時電腦跟著走,轉到背後就整個收起來',
   c.turned.hidden || c.turned.left !== c.before.left,
   c.turned.hidden ? '收起來了' : `${c.before.left} → ${c.turned.left}`);

/* ---------- 走動:從學生真的會做的動作開始測 ----------
   不直接呼叫 petGo / go —— 那樣測不到中間「點一下 vs 拖曳」的判斷,
   也測不到腳印按鈕有沒有真的接上。踩過一次:測試直接呼叫底層,
   學生按的那顆按鈕卻把設定丟掉了,活了四天。 */
/* 一進房間就要看得到牠,而且腳在畫面裡。
   踩過兩次:一開始的方向背對著牠(會走之後背後的東西要收起來,
   於是一進來就找不到牠);站得太近,腳在畫面外,只剩一顆大頭蓋滿畫面。 */
const first = await f().evaluate(() => {
  const pet = document.getElementById('roomPet');
  const room = document.getElementById('petRoom');
  return { hidden: pet.style.visibility === 'hidden',
           feet: parseFloat(pet.style.top), h: room.clientHeight,
           tall: parseFloat(pet.style.getPropertyValue('--h')) };
});
ok('一進房間就看得到守護獸', first.hidden === false);
ok('牠的腳在畫面裡(不是一顆被切掉的大頭)',
   first.feet <= first.h && first.tall < first.h * 0.8,
   `腳 ${Math.round(first.feet)} / 畫面 ${first.h},身高 ${Math.round(first.tall)}`);

const wk = await f().evaluate(async () => {
  StudentApp.closePc();
  PetRoom.show(0);
  PetRoom.setPan(0);
  const room = document.getElementById('petRoom');
  const r = room.getBoundingClientRect();
  const out = { before: { ...PetRoom.petSpot } };
  /* 在畫面下方三分之一、偏左的地方點一下(那裡一定是地板) */
  const at = { clientX: r.left + r.width * 0.4, clientY: r.top + r.height * 0.8,
               pointerId: 1, bubbles: true, isPrimary: true };
  room.dispatchEvent(new PointerEvent('pointerdown', at));
  room.dispatchEvent(new PointerEvent('pointerup', at));
  await new Promise(res => setTimeout(res, 1600));
  out.afterTap = { ...PetRoom.petSpot };

  /* 拖一段是環顧,不是叫牠走 */
  const spot0 = { ...PetRoom.petSpot };
  room.dispatchEvent(new PointerEvent('pointerdown', at));
  room.dispatchEvent(new PointerEvent('pointermove', { ...at, clientX: at.clientX + 120 }));
  room.dispatchEvent(new PointerEvent('pointerup', { ...at, clientX: at.clientX + 120 }));
  await new Promise(res => setTimeout(res, 300));
  out.dragDidNotWalk = Math.hypot(PetRoom.petSpot.x - spot0.x, PetRoom.petSpot.y - spot0.y) < 1e-6;
  PetRoom.show(0);

  /* 點天花板(畫面最上面)不會讓牠往背後跑 */
  PetRoom.setPan(1);
  const top = { clientX: r.left + r.width * 0.5, clientY: r.top + 4,
                pointerId: 1, bubbles: true, isPrimary: true };
  room.dispatchEvent(new PointerEvent('pointerdown', top));
  room.dispatchEvent(new PointerEvent('pointerup', top));
  out.ceilingIgnored = PetRoom.petTo === null;
  PetRoom.setPan(0);

  /* 鍵盤 W:按住走、放開停 */
  const y0 = PetRoom.petSpot.y;
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'w', bubbles: true }));
  await new Promise(res => setTimeout(res, 400));
  window.dispatchEvent(new KeyboardEvent('keyup', { key: 'w', bubbles: true }));
  out.wMoved = PetRoom.petSpot.y - y0;
  await new Promise(res => setTimeout(res, 100));
  const y1 = PetRoom.petSpot.y;
  await new Promise(res => setTimeout(res, 300));
  out.stopped = Math.abs(PetRoom.petSpot.y - y1) < 1e-6;

  /* 腳印:畫面上看得到至少一個,點下去就換站點 */
  const spots = [...document.querySelectorAll('.room-spot')]
    .filter(b => b.style.display !== 'none');
  out.spots = spots.length;
  if (spots[0]) {
    const k = Number(spots[0].dataset.k);
    spots[0].click();
    out.went = PetRoom.station === k;
    out.pcStillSynced = !!document.getElementById('roomPc');
  }
  /* 回到正中央,後面的測試照舊 */
  PetRoom.go(0);
  return out;
});
ok('點地板,守護獸就走過去',
   Math.hypot(wk.afterTap.x - wk.before.x, wk.afterTap.y - wk.before.y) > 0.3,
   JSON.stringify(wk.before) + ' → ' + JSON.stringify(wk.afterTap));
ok('拖曳是環顧,不會叫牠走', wk.dragDidNotWalk === true);
ok('點到天花板不算(不然牠會往背後跑)', wk.ceilingIgnored === true);
ok('按住 W 往前走,放開就停', wk.wMoved > 0.2 && wk.stopped === true,
   wk.wMoved.toFixed(2) + ' 公尺');
ok('地上看得到其他站點的腳印', wk.spots >= 1, wk.spots + ' 個');
ok('點腳印就走到那個站點', wk.went === true);

/* ---------- 電腦視窗的三個分頁 ---------- */
const d = await f().evaluate(() => {
  StudentApp.openPc('pet');
  const out = {
    tabs: [...document.querySelectorAll('.pc-tab')].map(x => x.textContent.trim()),
    stage: (document.querySelector('.pc-pet-stage') || {}).textContent || '',
    ownedShown: document.querySelectorAll('.pc-skill').length,
    moreText: (document.querySelector('.pc-more') || {}).textContent || ''
  };
  // 沒學會的不可以一個一個列出來
  out.listsAllSkills = document.querySelectorAll('.pc-skill').length >= PET_SKILLS.length;

  StudentApp.setPcTab('week');
  out.weekBars = document.querySelectorAll('.pc-body .week-bar, .pc-body .week-col').length;
  out.hasWeek = /這禮拜/.test((document.querySelector('.pc-body') || {}).textContent || '');

  StudentApp.setPcTab('log');
  const body = document.querySelector('.pc-body');
  out.logRows = document.querySelectorAll('.pc-body .student-history-row').length;
  out.scrolls = body ? getComputedStyle(body).overflowY : '';

  // 點背景關掉、點視窗裡面不要關
  document.querySelector('.pc-win').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  out.stillOpenOnInside = StudentApp.pcOpen;
  document.querySelector('.pc-back').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  out.closedOnBackdrop = !StudentApp.pcOpen;
  return out;
});

ok('電腦視窗有三個分頁',
   JSON.stringify(d.tabs) === JSON.stringify(['守護獸狀態', '本週積分', '積分紀錄']),
   d.tabs.join('/'));
ok('守護獸狀態寫得出進化階段', /獸|卵/.test(d.stage), d.stage);
ok('已經學會的技能列得出來', d.ownedShown === 2, String(d.ownedShown));
ok('**沒學會的只寫還有幾個**,不要列成一面「你沒有的東西」的牆',
   d.listsAllSkills === false && /還有\s*\d+\s*個技能沒學會/.test(d.moreText),
   d.moreText.trim().slice(0, 40));
ok('本週積分那一頁是長條圖', d.hasWeek === true);
ok('積分明細列得出來', d.logRows > 0, d.logRows + ' 筆');
ok('明細在視窗裡自己捲(不要把分頁推出畫面)',
   d.scrolls === 'auto' || d.scrolls === 'scroll', d.scrolls);
ok('點視窗裡面不會關掉', d.stillOpenOnInside === true);
ok('點旁邊的暗背景會關掉', d.closedOnBackdrop === true);

/* ---------- 房間的圖還沒放進來 ---------- */
const e = await f().evaluate(() => {
  const keep = PetRoom.meta;
  PetRoom.meta = false;
  StudentApp.render();
  const out = {
    /* 退回去的樣子:不是全螢幕房間,而是原本那個有內容區的版面。
       頁首已經不存在了(全站共用左邊那條選單),所以看的是內容區。 */
    fellBack: !document.querySelector('.room-page')
      && !!document.querySelector('.student-main')
      && !!document.querySelector('.side-rail')
  };
  PetRoom.meta = keep;
  StudentApp.render();
  return out;
});
ok('房間的圖還沒放進來時退回原本的版面(不是一片空白)',
   e.fellBack === true);

/* ---------- CSS 的兩個要求 ---------- */
const css = readFileSync(new URL('../css/room-page.css', import.meta.url), 'utf8');
ok('左上角那張卡是毛玻璃,而且不支援的瀏覽器也讀得到字',
   /backdrop-filter:\s*blur/.test(css) && /rgba\(16, 20, 28/.test(css));
ok('提示標籤在「減少動態」時不要一直浮',
   /prefers-reduced-motion[\s\S]*room-pc-tag[\s\S]*animation:\s*none/.test(css));

await close();
process.exit(report('全螢幕的守護獸房間', lines, errors) ? 0 : 1);
