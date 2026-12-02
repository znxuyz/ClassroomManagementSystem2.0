/* ============================================
   守護獸的房間:站在裡面環顧四周 + 可以擺的家具
   ────────────────────────────────────────────
   相機站在房間正中央原地轉一圈,每個角度一張圖。守護獸是那 32 張插畫,
   家具也是預先算好的圖。要讓它成立,只有一件事真的難:

     **2D 的東西要真的待在 3D 的地板上。**

   地板是一個平面,所以「地板座標 ↔ 畫面座標」是一個 3×3 的單應矩陣,
   算圖時從相機矩陣精確取出來(room-data.js 裡的 H)。這一套就是在盯
   那個矩陣有沒有被正確使用 —— 算錯的話家具會黏在手指旁邊而不是地板上。

   搬進房間裡之後多了四件只會在這個做法下出事的:

     · 圖會放大到蓋滿容器,**所以 0~1 不等於容器的百分比**。
       直接當百分比用的話,家具會整排離開地板浮在半空中。
     · 轉動會繞回來。轉到最後一格卻停住,學生會以為卡住了。
     · 中間不能擺東西 —— 相機就站在那裡,擺上去會糊在鏡頭上。
     · 轉到背後的東西要收起來。單應矩陣對相機後面的點照樣算得出
       一個座標,那個座標是鏡像的,畫出來是一件憑空黏在牆上的家具。

   原本就在盯的:
     1. 兩個方向都要準:擺上去 → 拖走 → 再算回來,要回到同一點
     2. 轉動時東西跟著走,站得越遠畫得越小
     3. 近的要蓋住遠的(不然守護獸會站在睡墊後面卻畫在上面)
     4. 拖不出房間
     5. 沒買的家具擺不進來;一樣的只能有一件
     6. 存起來的資料壞掉(型錄改過、座標是 NaN)不能讓房間畫不出來
     7. 房間的圖沒放進來時,整個守護獸分頁照舊能用
============================================ */
import { readFileSync, existsSync } from 'node:fs';
import { loadPlaywright, openApp, prepare, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await prepare(page);

const lines = [];
const ok = (n, c, e) => lines.push((c ? '✓ ' : '✗ ') + n + (e ? ' — ' + e : ''));

/* ---------- 先驗真的那份資料 ---------- */
const META = new URL('../assets/room/room.json', import.meta.url);
if (existsSync(META)) {
  const m = JSON.parse(readFileSync(META, 'utf8'));
  const good = m.frames.every(f =>
    Array.isArray(f.H) && f.H.length === 3 && f.H.every(r => r.length === 3)
    && Array.isArray(f.cam) && f.cam.length === 3 && f.unit > 0);
  ok('算好的 room.json 每一格都有相機矩陣與縮放基準',
     m.frames.length >= 8 && good, m.frames.length + ' 格');
  ok('家具是在一個參考位置算的,而且那個位置一起存下來了 —— '
     + '少了它,家具只能擺在房間正中央(那是鏡頭所在的位置)',
     !!(m.ref && m.ref.x > 0 && m.ref.unit > 0
        && Array.isArray(m.ref.screen) && m.ref.screen.length === 2));
  ok('算出來的畫面比要顯示的高,多出來的留給上下看',
     m.view > 0.3 && m.view < 1, String(m.view));
  /* 這兩個是「站在房間裡」的定義。視野太窄會像從管子裡看出去,
     相機不在房間裡就又變回在外面看娃娃屋了。 */
  ok('視野是廣角(站在房間裡要看得寬)', m.fov >= 60 && m.fov <= 90, m.fov + '°');
  ok('相機**站在房間裡面**,而且在人的視線高度',
     Math.hypot(m.frames[0].cam[0], m.frames[0].cam[1]) < m.room / 2 - 1
     && m.frames[0].cam[2] > 1 && m.frames[0].cam[2] < 2,
     m.frames[0].cam.join(', '));
  ok('每一種房間風格的圖都算好了', (() => {
    const src = readFileSync(new URL('../assets/room/shells-data.js', import.meta.url), 'utf8');
    const styles = JSON.parse(src.slice(src.indexOf('['), src.lastIndexOf(']') + 1));
    return styles.length >= 2 && styles.some(s => s.free)
      && styles.every(st => m.frames.every((f, i) =>
        existsSync(new URL(`../assets/room/shells/${st.id}/${String(i).padStart(2, '0')}.webp`,
                           import.meta.url))));
  })());
  /* 相機**不可以移動** —— 這一版是站在原地轉頭,不是繞著房間走。
     會動的話走到牆邊就會穿出去,而且家具一張圖就不夠用了。 */
  const moved = Math.max(...m.frames.map(f =>
    Math.hypot(f.cam[0] - m.frames[0].cam[0], f.cam[1] - m.frames[0].cam[1])));
  ok('相機站在原地沒有移動(是轉頭,不是繞著房間走)', moved < 1e-6,
     moved.toExponential(1));
  // 但角度要真的轉完一圈
  const angs = m.frames.map(f => f.angle);
  ok('而且角度轉完一整圈(可以一直轉下去)',
     Math.max(...angs) - Math.min(...angs) > 300,
     angs[0] + '° → ' + angs[angs.length - 1] + '°');
} else {
  ok('算好的 room.json 每一格都有相機矩陣與縮放基準', false, '還沒算圖');
}

const ITEMS = new URL('../assets/room/items-data.js', import.meta.url);
if (existsSync(ITEMS)) {
  const src = readFileSync(ITEMS, 'utf8');
  const list = JSON.parse(src.slice(src.indexOf('['), src.lastIndexOf(']') + 1));
  ok('家具型錄有名稱、說明與兩種價錢',
     list.length >= 4 && list.every(i => i.id && i.name && i.desc
                                    && i.price > 0 && i.star > 0),
     list.length + ' 件');
  const missing = list.filter(i =>
    !existsSync(new URL('../assets/room/items/' + i.id + '/00.webp', import.meta.url)));
  ok('每一件家具的圖都算好了', missing.length === 0,
     missing.map(i => i.id).join(','));
  /* 裁過的圖要帶著「原本在畫面的哪一塊」,不然擺回去會變形又站錯地方。
     一件一張,所以 box 是一組四個數字 —— 不是一個角度一組。 */
  ok('每一件都只有一張圖,而且記著它原本在畫面的哪一塊',
     list.every(i => Array.isArray(i.box) && i.box.length === 4
                     && i.box.every(v => typeof v === 'number')),
     JSON.stringify((list[0] || {}).box));
} else {
  ok('家具型錄有名稱、說明與兩種價錢', false, '還沒算圖');
}

/* ---------- 用假資料驗行為 ----------
   測試不該依賴算好的圖:算圖要幾十分鐘,而這一套要驗的是
   「拿到矩陣之後有沒有算對」,不是算圖本身。
   矩陣用一個真的相機算出來的值,不是亂填的。 */
const r = await page.evaluate(async () => {
  const out = {};
  const N = 12;
  const EYE = 1.45, FOV = 70 * Math.PI / 180, PITCH = 10 * Math.PI / 180;
  const W = 840, H = 1050, VIEW = 0.72 / 1.25, REF_R = 2.0;
  const tx = Math.tan(FOV / 2);
  const ty = tx * H / W;

  /* 一台**真的**針孔相機:站在正中央 (0, 0, EYE),原地轉一圈、往下壓 10 度。
     投影矩陣照定義推出來,不是湊一個「看起來會變」的矩陣 ——
     這樣這一套就同時在驗產品程式的幾何算得對不對。 */
  const mk = (a) => {
    const cp = Math.cos(PITCH), sp = Math.sin(PITCH);
    const F = [-Math.sin(a) * cp, Math.cos(a) * cp, -sp];   // 看出去的方向
    const R = [Math.cos(a), Math.sin(a), 0];                 // 右手邊
    const U = [R[1] * F[2] - R[2] * F[1],                    // 上 = 右 × 前
               R[2] * F[0] - R[0] * F[2],
               R[0] * F[1] - R[1] * F[0]];
    /* 地板上的點 (x, y, 0) 到相機座標:z 那一項固定是 -EYE,
       所以第三行就是它貢獻的常數。 */
    return [[R[0] / tx, R[1] / tx, -EYE * R[2] / tx],
            [U[0] / ty, U[1] / ty, -EYE * U[2] / ty],
            [F[0], F[1], -EYE * F[2]]];
  };

  const frames = Array.from({ length: N }, (_, i) => {
    const deg = 360 * i / N;
    return { angle: deg, H: mk(deg * Math.PI / 180), cam: [0, 0, EYE],
             unit: 0.18, desk: { x: 0.3, y: 0.37, w: 0.09, h: 0.07 } };
  });

  const host = document.createElement('div');
  host.style.width = '800px';
  host.style.height = '500px';
  document.body.appendChild(host);

  window.PET_ROOM = { width: W, height: H, view: VIEW, fov: 70, eye: EYE,
                      room: 6, wallH: 3,
                      ref: { x: REF_R, screen: [0.5, 0.62], unit: 0.18 },
                      frames };
  window.PET_ROOM_STYLES = [
    { id: 'wood', name: '原木', desc: 'a', price: 0, star: 0, free: true, tint: '' },
    { id: 'night', name: '夜晚', desc: 'b', price: 90, star: 30,
      tint: 'brightness(.62)' }
  ];
  window.PET_ROOM_ITEMS = [
    { id: 'rug', name: '地毯', desc: 'x', price: 30, star: 10, flat: true },
    { id: 'bed', name: '睡墊', desc: 'y', price: 45, star: 15 }
  ];
  PetRoom.meta = null;
  await PetRoom.load();
  PetRoom.frame = 3;
  PetRoom.pan = 0;

  /* 1. 兩個方向要對得起來 */
  const f = PetRoom.meta.frames[3];
  const round = [];
  for (const p of [[0, 0], [1.5, -1.2], [-2, 1.8]]) {
    const s = PetRoom.toScreen(f, p[0], p[1]);
    const back = PetRoom.toFloor(f, s.x, s.y);
    round.push(Math.hypot(back.x - p[0], back.y - p[1]));
  }
  out.roundTrip = Math.max(...round);

  /* 2. 遠的要小。相機在正中央,所以「遠近」是離中心多遠 */
  out.nearScale = PetRoom.scaleAt(f, 0, -1.4);
  out.farScale = PetRoom.scaleAt(f, 0, 2.6);
  // 參考位置本身要剛好是原尺寸(家具就是在那裡算的)
  out.refScale = PetRoom.scaleAt(f, 0, 2.0);

  /* 3. 近的要畫在上面 */
  out.nearDepth = PetRoom.depthAt(f, 0, -1.4);
  out.farDepth = PetRoom.depthAt(f, 0, 2.6);

  /* 4. 拖不出房間,也不能擺在鏡頭上 */
  const c1 = PetRoom.clampFloor({ x: 99, y: -99 });
  out.clamped = [c1.x, c1.y];
  const c2 = PetRoom.clampFloor({ x: 0.1, y: 0.1 });
  out.pushedOut = Math.hypot(c2.x, c2.y);
  const c3 = PetRoom.clampFloor({ x: 0, y: 0 });
  out.deadCentre = Math.hypot(c3.x, c3.y);

  /* 5. 家具 */
  PetRoom.setPlaced([]);
  out.addOk = PetRoom.add('rug');
  out.addTwice = PetRoom.add('rug');           // 一樣的只能一件
  out.addUnknown = PetRoom.add('沒這件');
  out.count = PetRoom.placed.length;
  out.removeOk = PetRoom.remove('rug');
  out.afterRemove = PetRoom.placed.length;

  /* 6. 存起來的資料壞掉也要撐得住 */
  PetRoom.setPlaced([
    { id: 'rug', x: 1, y: 1 },
    { id: '已經刪掉的家具', x: 0, y: 0 },
    { id: 'bed', x: NaN, y: 999 }
  ]);
  out.loaded = PetRoom.placed.map(p => p.id);
  out.sanitised = PetRoom.placed.every(p =>
    Number.isFinite(p.x) && Number.isFinite(p.y) && Math.abs(p.y) <= 2.6
    && Math.hypot(p.x, p.y) >= 1.09);      // 也不會被塞到鏡頭上

  /* 擺上去之後要真的動起來 */
  let saved = null;
  PetRoom.onChange = list => { saved = list.length; };
  /* 前後順序現在是「離房間中心多遠」—— 相機就站在中心。
     守護獸站在 1.6 的地方,睡墊先放在它後面(2.6)。 */
  PetRoom.petSpot = { x: 0, y: 1.6 };
  PetRoom.setPlaced([{ id: 'bed', x: 0, y: 2.6 }]);
  host.innerHTML = PetRoom.html({ img: 'assets/pets/bear-adult.png', name: '小熊' });
  PetRoom.mount();

  const item = () => host.querySelector('.room-item');
  const pet = () => document.getElementById('roomPet');
  out.itemDrawn = !!item();
  /* 圖在容器裡的那一塊:要蓋得滿,上下看要真的會動,而且會停 */
  const b0 = PetRoom.box();
  out.covers = b0.w >= 800 - 0.5 && b0.h >= 500 - 0.5;
  PetRoom.pan = 1;
  const bUp = PetRoom.box();
  PetRoom.pan = -1;
  const bDown = PetRoom.box();
  PetRoom.pan = 0;
  out.panMoves = bUp.top - bDown.top;
  out.panClamped = (PetRoom.setPan(5), PetRoom.pan);
  PetRoom.setPan(0);

  /* 轉動會繞回來 */
  PetRoom.show(0);
  PetRoom.show(-1);
  out.wrapBack = PetRoom.frame;
  PetRoom.show(N);
  out.wrapFwd = PetRoom.frame;
  PetRoom.show(3);

  /* 背後的東西要收起來 */
  out.frontVisible = PetRoom.behind(f, -Math.sin(f.angle * Math.PI / 180) * 2,
                                    Math.cos(f.angle * Math.PI / 180) * 2);
  out.backHidden = PetRoom.behind(f, Math.sin(f.angle * Math.PI / 180) * 2,
                                  -Math.cos(f.angle * Math.PI / 180) * 2);

  const t0 = item().style.transform;
  const z0 = { item: item().style.zIndex, pet: pet().style.zIndex };

  PetRoom.show(4);
  out.movedOnTurn = item().style.transform !== t0;
  /* 家具只有**一張**圖 —— 相機在正中央,看出去永遠是同一側對著自己。
     一個角度存一張的話,九件家具要存一百多張,而且全都長一樣。 */
  out.itemImgCount = item().querySelectorAll('.room-item-img').length;
  out.petMovedOnTurn = pet().style.left !== '';

  // 地毯在原點、守護獸在前面 → 守護獸要畫在上面
  out.petInFront = Number(z0.pet) > Number(z0.item);

  // 把睡墊挪到守護獸前面(離中心比較近),順序要反過來
  PetRoom.show(0);
  PetRoom.placed[0].y = 1.2;
  PetRoom.place();
  out.flipped = Number(item().style.zIndex) > Number(pet().style.zIndex);

  /* 地毯是平的:不管擺多前面都要墊在最下面 ——
     照距離排的話,拖到守護獸前面就會蓋住牠的腳。 */
  PetRoom.setPlaced([{ id: 'rug', x: 0, y: 1.2 }]);
  host.innerHTML = PetRoom.html({ img: 'assets/pets/bear-adult.png', name: '小熊' });
  PetRoom.mount();
  out.flatUnderPet = Number(item().style.zIndex) < Number(pet().style.zIndex);

  PetRoom.add('bed');
  out.saveCalled = saved;

  /* 房間風格 */
  out.defaultStyle = PetRoom.style;
  out.freeStyle = PetRoom.freeStyle();
  out.switched = PetRoom.setStyle('night') && PetRoom.style === 'night';
  out.tintApplied = PetRoom.tint();
  out.unknownStyle = PetRoom.setStyle('沒這種');
  out.stillNight = PetRoom.style;
  out.shellPath = PetRoom.shellSrc('night', 3);
  PetRoom.setStyle('wood');

  /* 7. 沒放圖的時候 */
  PetRoom.meta = null;
  const keep = window.PET_ROOM;
  delete window.PET_ROOM;
  await PetRoom.load();
  out.degraded = PetRoom.available();
  out.htmlWhenMissing = PetRoom.html({ img: 'x', name: 'y' });
  window.PET_ROOM = keep;

  host.remove();
  return out;
});

ok('擺上去再算回來,回到同一點(矩陣與反矩陣要對得起來)',
   r.roundTrip < 1e-6, '最大誤差 ' + r.roundTrip.toExponential(1));
ok('靠近鏡頭的畫得比較大', r.nearScale > r.farScale,
   r.nearScale.toFixed(3) + ' > ' + r.farScale.toFixed(3));
ok('擺在參考位置時剛好是原尺寸(家具就是在那裡算的)',
   Math.abs(r.refScale - 1) < 1e-6, r.refScale.toFixed(6));
ok('近的畫在遠的上面(不然守護獸會站在睡墊後面卻蓋住它)',
   r.nearDepth > r.farDepth);
ok('拖不出房間', Math.abs(r.clamped[0]) <= 2.6 && Math.abs(r.clamped[1]) <= 2.6,
   r.clamped.map(v => v.toFixed(2)).join(', '));
ok('**也不能擺在房間正中央** —— 相機就站在那裡,擺上去會糊在鏡頭上',
   r.pushedOut >= 1.09 && r.deadCentre >= 1.09,
   r.pushedOut.toFixed(2) + ' / ' + r.deadCentre.toFixed(2));

ok('圖放大到蓋滿容器(留黑邊的話畫面只剩中間一條,沉浸感就沒了)',
   r.covers === true);
ok('上下看真的會動,而且會停在算得出來的範圍',
   r.panMoves > 1 && r.panClamped === 1, r.panMoves.toFixed(0) + 'px');
ok('**轉動會繞回來** —— 站在房間裡轉頭本來就轉得完一圈',
   r.wrapBack === 11 && r.wrapFwd === 0,
   r.wrapBack + ' / ' + r.wrapFwd);
ok('轉到背後的東西會收起來 —— 不收的話會有一件家具憑空黏在牆上',
   r.frontVisible === false && r.backHidden === true);

ok('擺一件家具進房間', r.addOk === true && r.count === 1);
ok('一樣的家具只能有一件', r.addTwice === false);
ok('型錄裡沒有的擺不進來', r.addUnknown === false);
ok('收得起來', r.removeOk === true && r.afterRemove === 0);

ok('存起來的資料裡有已刪除的家具時,跳過那一件就好',
   JSON.stringify(r.loaded) === JSON.stringify(['rug', 'bed']), r.loaded.join(','));
ok('座標是 NaN 或超出房間的會被拉回來,不會讓房間畫不出來',
   r.sanitised === true);

ok('家具畫出來了', r.itemDrawn === true);
ok('轉動時家具跟著走', r.movedOnTurn === true);
ok('一件家具只有一張圖(相機在正中央,看出去永遠是同一側)',
   r.itemImgCount === 1, String(r.itemImgCount));
ok('守護獸也跟著走', r.petMovedOnTurn === true);
ok('守護獸站在睡墊前面時蓋住睡墊', r.petInFront === true);
ok('睡墊挪到守護獸前面之後,換睡墊蓋住牠', r.flipped === true);
ok('地毯是平的,拖到守護獸前面也不會蓋住牠的腳', r.flatUnderPet === true);
ok('擺動之後會通知外面存起來', r.saveCalled === 2, String(r.saveCalled));

ok('一開始用的是免費那一種風格',
   r.defaultStyle === 'wood' && r.freeStyle === 'wood');
ok('換得了風格', r.switched === true);
ok('換到夜晚之後,家具與守護獸會套上同一個色調 —— '
   + '不然會變成暗房間裡擺著中午的飯碗',
   /brightness/.test(r.tintApplied), r.tintApplied);
ok('型錄裡沒有的風格換不了,也不會把現在這個弄壞',
   r.unknownStyle === false && r.stillNight === 'night');
ok('風格只是換一疊背景圖,相機完全沒動',
   r.shellPath === 'assets/room/shells/night/03.webp', r.shellPath);

ok('房間的圖沒放進來時安靜退掉,不影響其他功能', r.degraded === false);
ok('而且不畫一個壞掉的框', r.htmlWhenMissing === '');

/* ---------- CSS 的兩個要求 ---------- */
const css = readFileSync(new URL('../css/room.css', import.meta.url), 'utf8');
ok('呼吸動畫的縮放中心在腳底(不然腳會離地看起來像在飄)',
   /transform-origin:\s*bottom center/.test(css));
ok('系統設了「減少動態」就全部停下來',
   /prefers-reduced-motion[\s\S]*animation:\s*none/.test(css));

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
ok('老師改過的價錢不會被「再按一次上架」蓋掉', shop.keptPrice === 99,
   String(shop.keptPrice));
ok('認得出學生買了哪幾件', shop.ownsIt === true
   && JSON.stringify(shop.ownedList) === JSON.stringify(['rug']));

await close();
process.exit(report('守護獸的房間與家具', lines, errors) ? 0 : 1);
