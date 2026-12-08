/* ============================================
   守護獸的房間:即時 3D,可以自由走動
   ────────────────────────────────────────────
   上一版是預先算好的照片(只能站在幾個點、一格一格地轉),
   現在是 three.js 即時畫的。這一套盯的是「走得動、擋得住、存得起來」:

     1. three.js 是進房間才載的(老師端不必多載 600KB)
     2. 走路:前後左右、轉頭;穿不過牆、書桌、家具、守護獸
     3. 守護獸:點哪走哪;不穿家具、不貼在鏡頭上;學生走遠了會跟上來
     4. 家具:擺得進去、一樣的只有一件、會轉方向、存起來的資料壞掉也撐得住
     5. 換風格是換顏色,不重建場景;重畫畫面也不會多開一個 WebGL
     6. 電腦的熱區:看得到書桌才有,轉過去就收起來
     7. 雙擊 index.html 打開(file://)時守護獸的貼圖會被擋 ——
        要退到一張蓋在畫面上的圖,而不是一隻看不見的獸
     8. 沒有 WebGL 的電腦:安靜退回原本的守護獸畫面
============================================ */
import { readFileSync } from 'node:fs';
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
ok('three.js 不在 index.html 裡直接載(進房間才載,老師端不必多載 600KB)',
   !/three\.min\.js/.test(html));
ok('也不再載預先算好的相機資料(那是照片版的)', !/room-data\.js/.test(html));

const r = await page.evaluate(async () => {
  const out = {};
  out.threeBefore = typeof THREE;
  PetRoom.meta = null;
  await PetRoom.load();
  out.available = PetRoom.available();
  out.threeAfter = typeof THREE;

  /* 型錄 */
  out.items = PetRoom.items.map(i => i.id);
  out.catalogOk = PetRoom.items.every(i => i.name && i.desc && i.price > 0 && i.star > 0);
  out.lookFor = PetRoom.styles.filter(s => !PetRoom.LOOKS[s.id]).map(s => s.id);

  /* 掛上去 */
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;left:0;top:0;width:900px;height:560px';
  document.body.appendChild(host);
  PetRoom.setStyle('wood');
  PetRoom.setPlaced([]);
  PetRoom.view = { x: 0, y: -2.6, yaw: 0, pitch: -0.2 };
  PetRoom.petSpot = { x: 0.8, y: 0.6 };
  host.innerHTML = PetRoom.html({ img: 'assets/pets/bear-adult.png', name: '小熊' });
  PetRoom.mount();
  await new Promise(res => setTimeout(res, 600));
  /* 每一件家具都有自己的樣子(不是預設那一塊方塊) */
  out.shaped = PetRoom.items.filter(i => PetRoom.buildItem(i.id).children.length < 2)
    .map(i => i.id);
  const canvas1 = host.querySelector('canvas');
  out.canvas = !!canvas1;
  out.pixels = canvas1 ? canvas1.width * canvas1.height : 0;

  /* 重畫之後還是同一個 canvas(WebGL 一個分頁只能開十幾個) */
  host.innerHTML = PetRoom.html({ img: 'assets/pets/bear-adult.png', name: '小熊' });
  PetRoom.mount();
  out.sameCanvas = host.querySelector('canvas') === canvas1;

  /* file:// 下貼圖被擋 → 退到 <img> */
  await new Promise(res => setTimeout(res, 800));
  const dom = host.querySelector('.room-pet-dom');
  out.petDom = !!dom && dom.style.display !== 'none' && parseFloat(dom.style.height) > 20;
  out.petDomH = dom ? parseFloat(dom.style.height) : 0;

  /* 電腦熱區:面向後牆看得到,轉過去就沒有 */
  PetRoom.view = { x: -2.5, y: 2, yaw: 0, pitch: -0.1 };
  await new Promise(res => setTimeout(res, 120));
  out.deskSeen = PetRoom.deskRect();
  PetRoom.view.yaw = Math.PI;
  await new Promise(res => setTimeout(res, 120));
  out.deskBehind = PetRoom.deskRect();

  /* ---- 走路(用 step 推,不靠時間) ---- */
  const run = (keys, n) => { PetRoom.keys = keys; for (let i = 0; i < n; i++) PetRoom.step(1 / 30); PetRoom.keys = {}; };
  PetRoom.petSpot = { x: 4, y: -4 };
  PetRoom.view = { x: 0, y: 0, yaw: 0, pitch: 0 };
  run({ f: true }, 15);
  out.forward = PetRoom.view.y;                         // 面向 +y,往前 y 變大
  PetRoom.view = { x: 0, y: 0, yaw: 0, pitch: 0 };
  run({ r: true }, 15);
  out.right = PetRoom.view.x;
  PetRoom.view = { x: 0, y: 0, yaw: 0, pitch: 0 };
  run({ tl: true }, 15);
  out.turnLeft = PetRoom.view.yaw;
  /* 穿不過牆 */
  PetRoom.view = { x: 0, y: 0, yaw: 0, pitch: 0 };
  run({ f: true }, 400);
  out.wallY = PetRoom.view.y;
  /* 穿不過書桌(書桌在後牆左邊) */
  PetRoom.view = { x: PetRoom.DESK.x, y: 2, yaw: 0, pitch: 0 };
  run({ f: true }, 400);
  out.deskStop = PetRoom.DESK.y - PetRoom.view.y;
  /* 穿不過家具 */
  PetRoom.setPlaced([{ id: 'bed', x: 0, y: 1.5 }]);
  PetRoom.view = { x: 0, y: -1, yaw: 0, pitch: 0 };
  run({ f: true }, 300);
  out.bedGap = Math.hypot(PetRoom.view.x, PetRoom.view.y - 1.5);
  /* 地毯是平的,可以走上去 */
  PetRoom.setPlaced([{ id: 'rug', x: 0, y: 1.5 }]);
  PetRoom.view = { x: 0, y: -1, yaw: 0, pitch: 0 };
  PetRoom.goTo(0, 1.5);
  for (let i = 0; i < 200 && (PetRoom.walkTo); i++) PetRoom.step(1 / 30);
  out.onRug = Math.hypot(PetRoom.view.x, PetRoom.view.y - 1.5);
  PetRoom.setPlaced([]);

  /* ---- 守護獸 ---- */
  PetRoom.view = { x: 0, y: -3, yaw: 0, pitch: 0 };
  PetRoom.petSpot = { x: 0, y: 0 };
  PetRoom.petGo(2, 2);
  for (let i = 0; i < 300 && PetRoom.petTo; i++) PetRoom.step(1 / 30);
  out.petArrived = Math.hypot(PetRoom.petSpot.x - 2, PetRoom.petSpot.y - 2);
  PetRoom.petGo(0, -3);                               // 叫牠走到學生腳下
  for (let i = 0; i < 300 && PetRoom.petTo; i++) PetRoom.step(1 / 30);
  out.petKeptAway = Math.hypot(PetRoom.petSpot.x, PetRoom.petSpot.y + 3);
  PetRoom.setPlaced([{ id: 'toybox', x: -2, y: 0 }]);
  PetRoom.petSpot = { x: -4, y: 0 };
  PetRoom.petGo(0, 0);
  for (let i = 0; i < 300 && PetRoom.petTo; i++) PetRoom.step(1 / 30);
  out.petBlocked = Math.hypot(PetRoom.petSpot.x + 2, PetRoom.petSpot.y) >= 0.99;
  PetRoom.setPlaced([]);
  PetRoom.petGo(99, 99);
  for (let i = 0; i < 600 && PetRoom.petTo; i++) PetRoom.step(1 / 30);
  out.petInRoom = Math.max(Math.abs(PetRoom.petSpot.x), Math.abs(PetRoom.petSpot.y));
  /* 學生走到房間另一頭,牠會跟上來 */
  PetRoom.petSpot = { x: -4.5, y: -4.5 };
  PetRoom.petTo = null;
  PetRoom.view = { x: 4, y: 4, yaw: 0, pitch: 0 };
  PetRoom.step(1 / 30);
  for (let i = 0; i < 400 && PetRoom.petTo; i++) PetRoom.step(1 / 30);
  out.followed = Math.hypot(PetRoom.petSpot.x - 4, PetRoom.petSpot.y - 4);
  /* 學生往牠走過去,牠會讓開(不然鏡頭會穿進牠身體裡) */
  PetRoom.petTo = null;
  PetRoom.view = { x: 0, y: -2, yaw: 0, pitch: 0 };
  PetRoom.petSpot = { x: 0, y: 0 };
  run({ f: true }, 60);
  out.viewPetGap = Math.hypot(PetRoom.view.x - PetRoom.petSpot.x, PetRoom.view.y - PetRoom.petSpot.y);

  /* ---- 家具 ---- */
  let saved = 0;
  PetRoom.onChange = () => { saved++; };
  PetRoom.setPlaced([]);
  PetRoom.view = { x: 3, y: -3, yaw: Math.PI / 2, pitch: 0 };      // 面向 -x
  out.addOk = PetRoom.add('rug');
  out.addTwice = PetRoom.add('rug');
  out.addUnknown = PetRoom.add('沒這件');
  const rug = PetRoom.placed[0];
  out.addedAhead = rug.x < 3 - 1.5 && Math.abs(rug.y + 3) < 0.2;     // 擺在眼前
  out.meshes = Object.keys(PetRoom.itemMeshes);
  out.removeOk = PetRoom.remove('rug');
  out.meshesAfter = Object.keys(PetRoom.itemMeshes).length;
  out.saved = saved;
  /* 存起來的資料壞掉 */
  PetRoom.setPlaced([
    { id: 'rug', x: 1, y: 1, r: 405 },
    { id: '已經刪掉的家具', x: 0, y: 0 },
    { id: 'bed', x: NaN, y: 999 },
    { id: 'bed', x: 2, y: 2 }
  ]);
  out.loaded = PetRoom.placed.map(p => p.id);
  out.rotNorm = PetRoom.placed[0].r;
  out.sanitised = PetRoom.placed.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)
    && Math.abs(p.y) <= PetRoom.ROOM / 2 && Math.abs(p.x) <= PetRoom.ROOM / 2);
  /* 拖到書桌上會被推出來 */
  const onDesk = PetRoom.clampFloor({ x: PetRoom.DESK.x, y: PetRoom.DESK.y });
  out.offDesk = Math.abs(onDesk.x - PetRoom.DESK.x) > 0.8 || Math.abs(onDesk.y - PetRoom.DESK.y) > 0.4;

  /* ---- 風格 ---- */
  out.freeStyle = PetRoom.freeStyle();
  /* 換風格是整間房間換一套:窗、燈、書桌、地毯、牆的貼圖都不一樣 */
  const look = () => ({ parts: JSON.stringify(Object.assign({}, PetRoom.parts, { style: '' })),
                        wallTex: PetRoom.mats.wall.map && PetRoom.mats.wall.map.image,
                        screen: PetRoom.screen, floor: PetRoom.floor });
  const before = look();
  out.switched = PetRoom.setStyle('night') && PetRoom.style === 'night';
  const after = look();
  out.wallChanged = before.wallTex !== after.wallTex && before.parts !== after.parts
    && before.screen !== after.screen && !!after.screen && after.floor !== before.floor;
  /* 五種的零件組合都不一樣(不是同一個房間換顏色) */
  const combos = PetRoom.styles.map(st => {
    PetRoom.setStyle(st.id);
    const p = PetRoom.parts;
    return [p.window, p.lamp, p.desk, p.rug].join('/');
  });
  out.combos = combos;
  out.allDiffer = new Set(combos.map(c => c.split('/')[0])).size === combos.length
    && new Set(combos.map(c => c.split('/')[2])).size === combos.length;
  /* 家具也跟著換外型:同一件家具在五種風格的長相(零件的形狀、尺寸、顏色)都不一樣,
     而且每一種都至少兩個零件、擺好的位置不變 */
  const shapeOf = m => { const a = []; m.traverse(o => { if (o.isMesh) a.push(o.geometry.type + JSON.stringify(o.geometry.parameters || {}) + (o.material.color ? o.material.color.getHexString() : '')); }); return a.join(','); };
  PetRoom.setPlaced([{ id: 'bed', x: 2, y: 1, r: 0.5 }]);
  out.furnSame = [];
  out.furnPosLost = false;
  /* 地毯的花樣畫在貼圖上(形狀可能一樣),上面 parts.rug 已經比過 */
  for (const it of PetRoom.items.filter(i => i.id !== 'rug')) {
    const looks = PetRoom.styles.map(st => {
      PetRoom.setStyle(st.id);
      const g = PetRoom.buildItem(it.id);
      const sig = g.children.length >= 2 ? shapeOf(g) + '#' + g.children.length : '';
      PetRoom.dispose(g);
      return sig;
    });
    if (looks.includes('') || new Set(looks).size !== looks.length) out.furnSame.push(it.id);
  }
  out.furnPosKept = PetRoom.placed[0].x === 2 && PetRoom.placed[0].r === 0.5;
  PetRoom.setPlaced([]);
  /* 每一種的電腦都點得到(熱區算得出來) */
  out.screens = PetRoom.styles.every(st => {
    PetRoom.setStyle(st.id);
    return PetRoom.screen && PetRoom.screen.name === 'screen' && PetRoom.screen.parent;
  });
  PetRoom.setStyle('night');
  out.nightDim = PetRoom.sun.intensity < 1;
  out.unknownStyle = PetRoom.setStyle('沒這種');
  out.stillNight = PetRoom.style;
  PetRoom.setStyle('wood');

  /* ---- 擺設模式:鍵盤不走路 ---- */
  PetRoom.setEditing(true);
  const y0 = PetRoom.view.y;
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'w' }));
  PetRoom.step(1 / 30);
  window.dispatchEvent(new KeyboardEvent('keyup', { key: 'w' }));
  out.editNoWalk = PetRoom.view.y === y0;
  out.editHint = host.querySelector('.room-hint').textContent;
  PetRoom.setEditing(false);

  PetRoom.onChange = null;
  host.remove();
  await new Promise(res => setTimeout(res, 100));

  /* ---- 沒有 WebGL ---- */
  const keepWebgl = PetRoom.webgl;
  PetRoom.webgl = () => false;
  PetRoom.meta = null;
  await PetRoom.load();
  out.noWebgl = PetRoom.available();
  out.htmlWhenMissing = PetRoom.html({ img: 'x', name: 'y' });
  PetRoom.webgl = keepWebgl;
  PetRoom.meta = null;
  await PetRoom.load();
  return out;
});

ok('進房間才載 three.js', r.threeBefore === 'undefined' && r.threeAfter === 'object',
   r.threeBefore + ' → ' + r.threeAfter);
ok('有 WebGL 就用得了', r.available === true);
ok('家具型錄有名稱、說明與兩種價錢', r.items.length >= 4 && r.catalogOk, r.items.join(','));
ok('每一件家具都有自己的樣子', r.shaped.length === 0, r.shaped.join(','));
ok('每一種風格都有顏色與光', r.lookFor.length === 0, r.lookFor.join(','));
ok('畫得出來', r.canvas && r.pixels > 1000);
ok('**重畫之後還是同一個 canvas** —— 一個分頁只能開十幾個 WebGL,學生端一節課會重畫上百次',
   r.sameCanvas === true);
ok('雙擊打開(file://)時守護獸退到一張蓋在畫面上的圖,而不是看不見',
   r.petDom === true, Math.round(r.petDomH) + 'px 高');
ok('面向書桌時電腦的熱區在畫面裡', !!r.deskSeen && r.deskSeen.width > 10,
   JSON.stringify(r.deskSeen && { w: Math.round(r.deskSeen.width) }));
ok('轉過去就沒有熱區(不然會有一塊看不見卻點得到的東西)', r.deskBehind === null);

ok('W 往前走(鏡頭看出去的方向)', r.forward > 0.5, r.forward.toFixed(2));
ok('D 往畫面的右邊走', r.right > 0.5, r.right.toFixed(2));
ok('← 往左轉', r.turnLeft > 0.3, r.turnLeft.toFixed(2));
ok('穿不過牆', r.wallY < 6 - 0.3 && r.wallY > 4.5, r.wallY.toFixed(2));
ok('穿不過書桌', r.deskStop > 0.6, r.deskStop.toFixed(2));
ok('穿不過家具', r.bedGap >= 1.1, r.bedGap.toFixed(2));
ok('地毯是平的,走得上去', r.onRug < 0.05, r.onRug.toFixed(2));

ok('點地板,守護獸就走到那裡', r.petArrived < 0.05, r.petArrived.toFixed(3));
ok('叫牠走到學生腳下,牠會停在外面(太近會蓋滿整個畫面)',
   r.petKeptAway >= 1.29, r.petKeptAway.toFixed(2));
ok('守護獸穿不過家具', r.petBlocked === true);
ok('守護獸走不出房間', r.petInRoom <= 6, r.petInRoom.toFixed(2));
ok('學生走到房間另一頭,牠會跟上來', r.followed < 3.5, r.followed.toFixed(2));
ok('學生往牠走過去,牠會讓開(鏡頭不會穿進牠身體)', r.viewPetGap >= 0.59, r.viewPetGap.toFixed(2));

ok('擺一件家具進房間,而且場景裡真的多一件',
   r.addOk === true && r.meshes.length === 1);
ok('新擺的家具出現在**眼前**(不是房間正中央)', r.addedAhead === true);
ok('一樣的家具只能有一件', r.addTwice === false);
ok('型錄裡沒有的擺不進來', r.addUnknown === false);
ok('收得起來,場景裡也拿掉了', r.removeOk === true && r.meshesAfter === 0);
ok('擺動之後會通知外面存起來', r.saved === 2, String(r.saved));
ok('存起來的資料裡有已刪除的家具、重複的,跳過就好',
   JSON.stringify(r.loaded) === JSON.stringify(['rug', 'bed']), r.loaded.join(','));
ok('方向角度會整理成 0~359', r.rotNorm === 45, String(r.rotNorm));
ok('座標是 NaN 或超出房間的會被拉回來', r.sanitised === true);
ok('拖到書桌上的家具會被推出來', r.offDesk === true);

ok('一開始用的是免費那一種風格', r.freeStyle === 'wood');
ok('換風格是整間房間換一套(牆、窗、燈、書桌都換了)', r.switched && r.wallChanged);
ok('五種風格的窗戶、書桌都不一樣', r.allDiffer, (r.combos || []).join(' | '));
ok('每一件家具在五種風格都長得不一樣', r.furnSame.length === 0, r.furnSame.join(','));
ok('換風格家具位置和方向不變', r.furnPosKept);
ok('每一種風格的電腦都還在、點得到', r.screens === true);
ok('夜晚的太陽是暗的', r.nightDim === true);
ok('型錄裡沒有的風格換不了,也不會把現在這個弄壞',
   r.unknownStyle === false && r.stillNight === 'night');
ok('擺設模式下按 W 不會走(點地板是在搬家具)', r.editNoWalk === true);
ok('擺設模式的提示說得出怎麼擺', /拖曳家具/.test(r.editHint), r.editHint);

ok('沒有 WebGL 的電腦安靜退掉,不影響其他功能', r.noWebgl === false);
ok('而且不畫一個壞掉的框', r.htmlWhenMissing === '');

/* ---------- 家具是不是真的接上商店 ---------- */
const shop = await page.evaluate(() => {
  const out = {};
  window.PET_ROOM_ITEMS = [
    { id: 'rug', name: '地毯', desc: 'x', price: 30, star: 10 },
    { id: 'bed', name: '睡墊', desc: 'y', price: 45, star: 15 }
  ];
  window.PET_ROOM_STYLES = [
    { id: 'wood', name: '原木', desc: 'a', price: 0, star: 0, free: true, tint: '' },
    { id: 'night', name: '夜晚', desc: 'b', price: 90, star: 30, tint: 'brightness(.62)' }
  ];
  window.__apply(window.__fixture({ students: 6, historyPer: 1, questions: 0 }));
  state.shopItems = [];
  listRoomItems();
  out.listed = state.shopItems.map(i => i.id);
  out.bothPrices = state.shopItems.every(i => i.price > 0 && i.starPrice > 0);

  // 老師改過的價錢不可以被「再按一次」蓋掉
  updateShopItem('room_rug', 'starPrice', '99');
  listRoomItems();
  out.keptPrice = state.shopItems.find(i => i.id === 'room_rug').starPrice;

  /* 說明改過再按一次(會走「更新」那條):風格不可以多出 roomItem: undefined,
     不然 Firestore 整份存檔被擋(老師看到「資料格式有誤 shopItems[27].roomItem」) */
  state.shopItems.forEach(i => { i.description = '舊的說明'; });
  listRoomItems();
  out.undefFields = state.shopItems.flatMap(i => Object.keys(i).filter(k => i[k] === undefined).map(k => i.id + '.' + k));
  out.formatOk = validateForFirestore({ shopItems: state.shopItems }).length === 0;

  // 買過的不能再買
  const s = state.students[0];
  s.inventory = ['room_rug'];
  out.ownsIt = RoomShop.has(s, 'rug');
  out.ownedList = RoomShop.owned(s);

  /* 免費那一種不上架(不用買),但學生永遠算有 */
  out.freeNotListed = !state.shopItems.some(i => i.id === 'roomstyle_wood');
  out.ownsFree = RoomShop.hasStyle(s, 'wood');
  out.ownsPaid = RoomShop.hasStyle(s, 'night');
  s.inventory.push('roomstyle_night');
  out.afterBuying = RoomShop.ownedStyles(s);
  return out;
});

ok('老師按一次就把家具和房間風格全部上架',
   JSON.stringify(shop.listed)
     === JSON.stringify(['room_rug', 'room_bed', 'roomstyle_night']),
   shop.listed.join(','));
ok('免費那一種風格不上架(不用買),但學生永遠算有',
   shop.freeNotListed === true && shop.ownsFree === true
   && shop.ownsPaid === false);
ok('買了之後就換得到',
   JSON.stringify(shop.afterBuying) === JSON.stringify(['wood', 'night']),
   shop.afterBuying.join(','));
ok('每一件都有積分價和星星價', shop.bothPrices === true);
ok('再按一次上架家具,不會留下 undefined 欄位(Firestore 存得進去)', shop.undefFields.length === 0 && shop.formatOk, shop.undefFields.join(','));
ok('老師改過的價錢不會被「再按一次上架」蓋掉', shop.keptPrice === 99,
   String(shop.keptPrice));
ok('認得出學生買了哪幾件', shop.ownsIt === true
   && JSON.stringify(shop.ownedList) === JSON.stringify(['rug']));

await close();
process.exit(report('守護獸的房間與家具', lines, errors) ? 0 : 1);
