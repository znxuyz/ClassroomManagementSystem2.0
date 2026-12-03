/* ============================================
   守護獸的房間:即時 3D,可以自由走動
   ────────────────────────────────────────────
   ── 為什麼從「預先算好的照片」改成即時 3D ──
   上一版是 Blender 算好的照片:相機站在幾個固定的點,每轉 20 度拍一張。
   畫質好(全域光),但**只能站在那幾個點、只能一格一格地轉**,
   而且房間每大一點、每多一個站點,就要多算幾個小時的圖。
   老師要的是「真的能在房間裡走」—— 那只有即時 3D 做得到。

   現在用 three.js 在瀏覽器裡即時畫:
     · 走到哪裡都可以,轉頭是連續的
     · 房間多大只是改一個數字,不必重算任何圖
     · 光影改用即時的:太陽從窗戶照進來(有影子)、天花板的燈、
       半球光補暗部。比 Cycles 平一點,但窗戶的光斑還在

   ── 為什麼不是 ES module、不是載入一個模型檔 ──
   這個專案沒有 build step,而且 file:// 下 module 與 fetch 都會被擋。
   所以 three.js 用傳統 <script> 版(vendor/three/three.min.js,r147),
   而且**進到房間才載**(老師端不必多載 600KB);
   房間本身直接用程式蓋 —— 都是方塊、圓柱、圓錐,不需要模型檔,
   顏色換風格就是改材質的顏色。

   ── 座標 ──
   地板座標 (x, y) 和上一版一樣:x 往右、y 往後牆(窗戶那一面),
   原點在房間正中央。存起來的家具位置因此不必搬。
   three.js 是 y 朝上、z 朝自己,所以 地板 (x, y) = three (x, 0, -y)。
   轉頭角度 yaw:0 = 面向後牆,往左轉是正的。

   ── 守護獸是那 32 張插畫,不是 3D 模型 ──
   放成一張永遠面向鏡頭的 Sprite,腳踩在地板上、有一圈影子。
   在 3D 場景裡,所以家具擋得住牠、牠也擋得住家具 —— 不必自己排前後。
============================================ */

const PetRoom = {
  THREE_SRC: 'vendor/three/three.min.js',

  meta: null,         // 載入之後:{ room, wallH }。false = 這台用不了(沒有 WebGL)
  items: null,        // 型錄:買得到哪些家具
  styles: null,       // 型錄:買得到哪些房間風格
  style: 'wood',
  placed: [],         // 這位學生擺了哪些、擺在哪 [{id, x, y, r}]
  editing: false,
  onChange: null,     // 擺好之後要存起來(學生端接雲端)
  onFrame: null,      // 鏡頭動了就通知外面(房間裡那台電腦的熱區要跟著走)
  el: null,

  /* 房間的大小(公尺)。即時 3D 的好處:這裡改一個數字就好 */
  ROOM: 12,
  WALL_H: 3.2,
  EYE: 1.45,          // 小學生的視線高度

  /* 學生站哪裡、看哪裡 */
  view: { x: 0, y: -2.6, yaw: 0, pitch: -0.2 },
  /* 守護獸站哪裡。一進來就在正前方 */
  petSpot: { x: 0.8, y: 0.6 },

  /* ---------- 載入 ----------
     家具與風格的型錄從 assets/room/*-data.js 進來(<script> 載的)。
     three.js 用到的時候才載。沒有 WebGL(很舊的電腦、被關掉)
     就安靜退回原本的守護獸畫面 —— 一個裝飾功能不該把整個分頁弄壞。 */
  async load() {
    if (this.meta !== null) return this.meta;
    const w = (typeof window !== 'undefined') ? window : {};
    this.items = w.PET_ROOM_ITEMS || [];
    this.styles = w.PET_ROOM_STYLES || [];
    if (!this.styles.length || !this.webgl() || !(await this.loadThree())) {
      this.meta = false;
      return false;
    }
    if (!this.styleById(this.style)) this.style = this.freeStyle();
    this.meta = { room: this.ROOM, wallH: this.WALL_H };
    return this.meta;
  },

  available() { return !!this.meta; },

  webgl() {
    try {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch (e) { return false; }
  },

  loadThree() {
    if (typeof THREE !== 'undefined') return Promise.resolve(true);
    if (this._threeP) return this._threeP;
    this._threeP = new Promise(res => {
      const s = document.createElement('script');
      const v = (document.querySelector('script[src*="feature-petroom.js"]') || {}).src || '';
      const q = v.indexOf('?') >= 0 ? v.slice(v.indexOf('?')) : '';
      s.src = this.THREE_SRC + q;
      s.onload = () => res(typeof THREE !== 'undefined');
      s.onerror = () => res(false);
      document.head.appendChild(s);
    });
    return this._threeP;
  },

  itemById(id) { return (this.items || []).find(i => i.id === id) || null; },

  styleById(id) { return (this.styles || []).find(s => s.id === id) || null; },

  /* 預設那一種不用買 —— 不然學生一開始連房間都沒有 */
  freeStyle() {
    const f = (this.styles || []).find(s => s.free);
    return f ? f.id : ((this.styles || [])[0] || {}).id;
  },

  setStyle(id) {
    if (!this.styleById(id)) return false;
    this.style = id;
    if (this.scene) this.paint();
    return true;
  },

  /* ---------- 房間風格:顏色與光 ----------
     數值是線性色彩(和 Blender 那一版同一組),輸出時才轉成 sRGB。
     夜晚是唯一把光整個調暗、天花板的燈調亮的。 */
  LOOKS: {
    wood:   { floor: [0.50, 0.32, 0.17], wall: [0.93, 0.88, 0.77], trim: [0.52, 0.36, 0.22],
              sun: [1.0, 0.90, 0.72], sky: [0.80, 0.90, 1.0], sunK: 1, ambK: 1, lampK: 1 },
    forest: { floor: [0.30, 0.19, 0.09], wall: [0.30, 0.46, 0.26], trim: [0.20, 0.15, 0.08],
              sun: [0.88, 1.0, 0.60], sky: [0.46, 0.86, 0.38], sunK: 1, ambK: 1, lampK: 1 },
    sakura: { floor: [0.62, 0.60, 0.26], wall: [0.96, 0.84, 0.80], trim: [0.30, 0.16, 0.12],
              sun: [1.0, 0.80, 0.78], sky: [1.0, 0.62, 0.74], sunK: 1, ambK: 1, lampK: 1 },
    ocean:  { floor: [0.82, 0.78, 0.66], wall: [0.38, 0.72, 0.86], trim: [0.92, 0.92, 0.90],
              sun: [0.92, 0.98, 1.0], sky: [0.26, 0.70, 1.0], sunK: 1, ambK: 1, lampK: 1 },
    night:  { floor: [0.22, 0.15, 0.09], wall: [0.16, 0.19, 0.34], trim: [0.12, 0.10, 0.14],
              sun: [0.44, 0.58, 1.0], sky: [0.04, 0.09, 0.30], sunK: 0.2, ambK: 0.22, lampK: 2.0 }
  },

  look() { return this.LOOKS[this.style] || this.LOOKS.wood; },

  /* 舊版的濾鏡。即時 3D 的光本身就跟著風格變,不必再套一層 */
  tint() { return ''; },

  /* ---------- 地板座標的限制 ---------- */
  inRoom(p, pad) {
    const half = this.ROOM / 2 - (pad === undefined ? 0.45 : pad);
    return { x: Math.max(-half, Math.min(half, Number(p.x) || 0)),
             y: Math.max(-half, Math.min(half, Number(p.y) || 0)) };
  },

  /* 書桌靠著後牆,誰都不能走進去 */
  DESK: { x: -3.6, y: 12 / 2 - 0.45, w: 1.7, d: 0.9 },   // 靠後牆(ROOM / 2 - 0.45)

  outOfDesk(p, pad) {
    const d = this.DESK;
    const hx = d.w / 2 + pad, hy = d.d / 2 + pad;
    const dx = p.x - d.x, dy = p.y - d.y;
    if (Math.abs(dx) >= hx || Math.abs(dy) >= hy) return p;
    // 從最近的那一邊推出去
    const ex = hx - Math.abs(dx), ey = hy - Math.abs(dy);
    return ex < ey ? { x: d.x + Math.sign(dx || 1) * hx, y: p.y }
                   : { x: p.x, y: d.y + Math.sign(dy || -1) * hy };
  },

  keepOff(p, c, r) {
    const dx = p.x - c.x, dy = p.y - c.y;
    const d = Math.hypot(dx, dy);
    if (d >= r) return p;
    const a = d < 1e-4 ? -Math.PI / 2 : Math.atan2(dy, dx);
    return { x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r };
  },

  /* 家具:在房間裡、不壓在書桌上 */
  clampFloor(p) {
    return this.inRoom(this.outOfDesk(this.inRoom(p), 0.4));
  },

  /* 家具擋路的半徑(地毯是平的,可以走上去) */
  RADIUS: { bed: 0.85, toybox: 0.7, shelf: 0.6, lamp: 0.35, plant: 0.4,
            bowl: 0.35, water: 0.35, ball: 0.3 },

  solid(p, pad, skipId) {
    let q = this.outOfDesk(p, pad);
    for (const it of this.placed) {
      const r = this.RADIUS[it.id];
      if (!r || it.id === skipId) continue;
      q = this.keepOff(q, it, r + pad);
    }
    return this.inRoom(q, pad + 0.1);
  },

  /* 守護獸:不穿過家具、不貼在鏡頭上(太近會蓋滿整個畫面) */
  PET_R: 1.3,
  clampPet(p) {
    let q = this.solid(this.inRoom(p), 0.3);
    q = this.keepOff(q, this.view, this.PET_R);
    return this.solid(q, 0.3);
  },

  /* 學生:不穿牆、不穿家具、不穿過守護獸 */
  clampView(p) {
    let q = this.solid(this.inRoom(p, 0.35), 0.3);
    q = this.keepOff(q, this.petSpot, 0.6);
    return this.solid(q, 0.3);
  },

  /* ---------- 畫 ---------- */
  html(pet) {
    if (!this.meta) return '';
    this._pet = pet;
    return `
      <div class="room ${this.editing ? 'is-editing' : ''}" id="petRoom" tabindex="0"
           aria-label="${escapeHtml(pet.name)}的房間">
        <div class="room-hint">${this.hint()}</div>
      </div>`;
  },

  hint() {
    if (this.editing) return '拖曳家具換位置 · 點一下家具轉方向';
    /* 手機、平板沒有鍵盤:不要叫孩子按 WASD */
    const touch = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
    return touch
      ? '拖曳看四周 · 點地板讓牠走過去 · 點兩下自己走過去'
      : '拖曳看四周 · WASD 或方向鍵走路 · 點地板讓牠走過去 · 點兩下自己走過去';
  },

  /* 學生端每次重畫都會換掉這一塊 HTML。WebGL 的 context 一個瀏覽器分頁
     只能開十幾個,所以 renderer 與場景**只建一次**,每次掛回新的容器。 */
  mount() {
    if (!this.meta) return;
    this.el = document.getElementById('petRoom');
    if (!this.el) return;
    if (!this.renderer) this.build();
    this.el.insertBefore(this.renderer.domElement, this.el.firstChild);
    this.setPetImage(this._pet && this._pet.img);
    this.mountPetDom();
    this.syncItems();
    this.resize();
    this.wire();
    this.start();
  },

  /* ---------- 建場景 ---------- */
  build() {
    const T = THREE;
    const r = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
    r.outputEncoding = T.sRGBEncoding;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    /* 教室的筆電很舊:像素比壓在 1.5,畫面還是清楚,GPU 少畫一半 */
    r.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    r.domElement.className = 'room-canvas';
    this.renderer = r;

    const scene = new T.Scene();
    this.scene = scene;
    this.camera = new T.PerspectiveCamera(60, 1, 0.05, 60);
    this.ray = new T.Raycaster();

    this.mats = {};
    const M = (name, c, rough, extra) => {
      const m = new T.MeshStandardMaterial(Object.assign(
        { color: new T.Color(c[0], c[1], c[2]), roughness: rough === undefined ? 0.7 : rough,
          metalness: 0 }, extra || {}));
      this.mats[name] = m;
      return m;
    };
    const L = this.look();
    M('floor', L.floor, 0.55, { map: this.plankTexture() });
    M('wall', L.wall, 0.95, { map: this.noiseTexture() });
    M('trim', L.trim, 0.55);
    M('ceiling', [0.95, 0.94, 0.92], 0.95);
    this.mats.sky = new T.MeshBasicMaterial({ color: new T.Color(...L.sky) });
    M('desk', [0.46, 0.30, 0.17], 0.5);
    M('dark', [0.10, 0.10, 0.12], 0.4);
    M('screen', [0.6, 0.8, 1.0], 0.2, { emissive: new T.Color(0.45, 0.72, 1.0), emissiveIntensity: 1.2 });
    M('keys', [0.80, 0.80, 0.83], 0.5);
    M('door', [0.58, 0.40, 0.24], 0.5);
    M('knob', [0.78, 0.68, 0.36], 0.3, { metalness: 0.8 });
    M('picA', [0.42, 0.62, 0.78], 0.8);
    M('picB', [0.86, 0.66, 0.42], 0.8);
    M('picC', [0.56, 0.72, 0.52], 0.8);
    M('cork', [0.66, 0.48, 0.30], 0.9);
    M('clock', [0.96, 0.95, 0.92], 0.6);
    M('hand', [0.18, 0.18, 0.20], 0.5);
    M('metal', [0.70, 0.70, 0.74], 0.35, { metalness: 0.7 });
    M('lampsh', [0.96, 0.90, 0.75], 0.6, { emissive: new T.Color(1.0, 0.88, 0.62), emissiveIntensity: 0.9 });
    // 家具
    M('cush', [0.78, 0.45, 0.38], 0.9);
    M('cush2', [0.92, 0.82, 0.70], 0.92);
    M('bowl', [0.86, 0.86, 0.88], 0.35);
    M('bowlin', [0.55, 0.38, 0.24], 0.7);
    M('water', [0.45, 0.72, 0.88], 0.15);
    M('leaf', [0.25, 0.48, 0.26], 0.7);
    M('pot', [0.68, 0.42, 0.32], 0.65);
    M('ballA', [0.86, 0.32, 0.30], 0.35);
    M('ballB', [0.96, 0.93, 0.86], 0.35);
    M('rug', [0.35, 0.55, 0.42], 0.95);
    M('rug2', [0.78, 0.74, 0.60], 0.95);
    M('bookA', [0.70, 0.30, 0.28], 0.8);
    M('bookB', [0.28, 0.45, 0.62], 0.8);
    M('bookC', [0.85, 0.70, 0.35], 0.8);
    M('woodD', [0.40, 0.25, 0.13], 0.6);

    this.buildRoom();
    this.buildLights();
    this.buildPet();
    this.itemMeshes = {};
    this.paint();
  },

  /* 幾個小工具:Blender 那一版的尺寸是 z 朝上,這裡照抄、換軸 */
  box(parent, sx, sy, sz, x, y, z, mat, opt) {
    const T = THREE;
    const m = new T.Mesh(new T.BoxGeometry(sx, sz, sy), mat);
    m.position.set(x, z, -y);
    m.castShadow = !(opt && opt.noCast);
    m.receiveShadow = true;
    parent.add(m);
    return m;
  },
  cyl(parent, rTop, rBot, h, x, y, z, mat, seg) {
    const T = THREE;
    const m = new T.Mesh(new T.CylinderGeometry(rTop, rBot, h, seg || 32), mat);
    m.position.set(x, z, -y);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  },
  ball(parent, r, x, y, z, mat, sx, sy, sz) {
    const T = THREE;
    const m = new T.Mesh(new T.SphereGeometry(r, 24, 16), mat);
    m.position.set(x, z, -y);
    m.scale.set(sx || 1, sz || 1, sy || 1);
    m.castShadow = true;
    parent.add(m);
    return m;
  },

  /* 木地板的紋路:畫在一張 canvas 上當貼圖。一條一條長短不一的木條,
     每條深淺差一點 —— 純色的地板一走動就看不出自己在動。
     貼圖是灰階的,顏色由材質給(換風格只換顏色)。 */
  plankTexture() {
    const T = THREE;
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    const rows = 10, rh = 512 / rows;
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    /* 每一排從一個隨機的位置開始鋪,鋪滿一整圈(512)。
       每一塊畫兩次(x 與 x-512):貼圖左右接起來的時候木條是連續的,
       不然每 3 公尺會有一條從頭到尾的直線(踩過)。 */
    for (let i = 0; i < rows; i++) {
      const start = rnd() * 512;
      let x = start;
      while (x < start + 512) {
        const len = Math.min(140 + rnd() * 200, start + 512 - x);
        const v = 200 + Math.floor(rnd() * 55);
        const grain = Array.from({ length: 5 }, () => [rnd() > 0.5, rnd() * rh, 1 + rnd() * 2]);
        for (const ox of [x, x - 512]) {
          g.fillStyle = `rgb(${v},${v},${v})`;
          g.fillRect(ox, i * rh, len, rh);
          g.globalAlpha = 0.08;                     // 木紋:幾條很淡的橫線
          for (const [dark, y, hgt] of grain) {
            g.fillStyle = dark ? '#000' : '#fff';
            g.fillRect(ox, i * rh + y, len, hgt);
          }
          g.globalAlpha = 1;
          g.fillStyle = 'rgba(0,0,0,.45)';
          g.fillRect(ox, i * rh, 2, rh);            // 接縫
        }
        x += len;
      }
      g.fillStyle = 'rgba(0,0,0,.5)';
      g.fillRect(0, i * rh, 512, 2);
    }
    const t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(this.ROOM / 3, this.ROOM / 3);    // 一張 = 3 公尺見方,一條 30 公分寬
    t.encoding = T.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  },

  /* 牆面:很淡的雜點。完全平的顏色在即時光下像塑膠 */
  noiseTexture() {
    const T = THREE;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const img = g.createImageData(128, 128);
    let seed = 3;
    for (let i = 0; i < img.data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const v = 242 + (seed % 14);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(8, 2);
    t.encoding = T.sRGBEncoding;
    return t;
  },

  /* 後牆的窗戶(x 中心)。窗台高 1.2、窗高 1.5 */
  WINDOWS: [-0.6, 2.2, 4.6],
  WIN: { w: 1.9, h: 1.5, z: 1.95 },

  buildRoom() {
    const T = THREE;
    const S = this.scene, m = this.mats;
    const R = this.ROOM, H = this.WALL_H, half = R / 2, th = 0.2;
    const room = new T.Group();
    S.add(room);
    this.roomGroup = room;

    // 地板
    const floor = new T.Mesh(new T.PlaneGeometry(R, R), m.floor);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    floor.name = 'floor';
    room.add(floor);
    this.floor = floor;
    // 天花板
    const ceil = new T.Mesh(new T.PlaneGeometry(R, R), m.ceiling);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.y = H;
    room.add(ceil);

    // 三面完整的牆
    this.box(room, R + th * 2, th, H, 0, -half - th / 2, H / 2, m.wall);          // 前
    this.box(room, th, R, H, -half - th / 2, 0, H / 2, m.wall);                   // 左
    this.box(room, th, R, H, half + th / 2, 0, H / 2, m.wall);                    // 右

    /* 後牆有窗:拆成「窗台下一整條 + 窗上一整條 + 窗與窗之間的幾塊」。
       窗口是空的(沒有玻璃),外面一塊天空色的板子 —— 太陽才照得進來。 */
    const W = this.WIN, by = half + th / 2;
    const bot = W.z - W.h / 2, top = W.z + W.h / 2;
    this.box(room, R + th * 2, th, bot, 0, by, bot / 2, m.wall);
    this.box(room, R + th * 2, th, H - top, 0, by, (top + H) / 2, m.wall);
    let x0 = -half - th;
    for (const wx of this.WINDOWS.concat([half + th + W.w / 2])) {
      const x1 = wx - W.w / 2;
      if (x1 > x0) this.box(room, x1 - x0, th, W.h, (x0 + x1) / 2, by, W.z, m.wall);
      x0 = wx + W.w / 2;
    }
    for (const wx of this.WINDOWS) {
      const sky = new T.Mesh(new T.PlaneGeometry(W.w + 1.4, W.h + 1.0), m.sky);
      sky.position.set(wx, W.z, -(half + 0.9));
      room.add(sky);
      // 窗框:上下通到底、左右縮短塞中間(四根都通到底的話角會重疊)
      const fy = half - 0.02;
      this.box(room, W.w + 0.2, 0.14, 0.12, wx, fy, top, m.trim);
      this.box(room, W.w + 0.2, 0.22, 0.10, wx, fy - 0.04, bot, m.trim);          // 窗台
      this.box(room, 0.12, 0.14, W.h - 0.12, wx - W.w / 2, fy, W.z, m.trim);
      this.box(room, 0.12, 0.14, W.h - 0.12, wx + W.w / 2, fy, W.z, m.trim);
      this.box(room, 0.07, 0.10, W.h - 0.12, wx, fy, W.z, m.trim);
    }

    // 踢腳板
    const k = 0.18;
    this.box(room, R, 0.04, k, 0, half - 0.02, k / 2, m.trim, { noCast: true });
    this.box(room, R, 0.04, k, 0, -half + 0.02, k / 2, m.trim, { noCast: true });
    this.box(room, 0.04, R, k, -half + 0.02, 0, k / 2, m.trim, { noCast: true });
    this.box(room, 0.04, R, k, half - 0.02, 0, k / 2, m.trim, { noCast: true });

    /* 牆上的東西。四面牆各有焦點 —— 走動、轉頭的時候才知道自己在哪 */
    const wy = half - 0.01;
    // 前牆:門 + 布告欄
    this.box(room, 1.05, 0.08, 2.12, 2.0, -wy + 0.04, 1.06, m.door);
    this.box(room, 1.25, 0.05, 0.12, 2.0, -wy + 0.025, 2.18, m.trim);
    this.box(room, 0.09, 0.05, 2.12, 1.4, -wy + 0.025, 1.06, m.trim);
    this.box(room, 0.09, 0.05, 2.12, 2.6, -wy + 0.025, 1.06, m.trim);
    this.ball(room, 0.055, 2.42, -wy + 0.12, 1.02, m.knob);
    this.box(room, 1.8, 0.04, 1.1, -2.6, -wy + 0.02, 1.6, m.trim);
    this.box(room, 1.66, 0.03, 0.96, -2.6, -wy + 0.045, 1.6, m.cork);
    [[-3.1, 1.75, 'picA'], [-2.5, 1.5, 'picB'], [-2.0, 1.78, 'picC']].forEach(([x, z, c]) =>
      this.box(room, 0.36, 0.02, 0.28, x, -wy + 0.065, z, m[c], { noCast: true }));
    // 右牆:三幅畫
    [[-2.2, 1.95, 0.62, 0.78, 'picA'], [0.2, 1.8, 0.9, 0.64, 'picB'],
     [2.6, 2.0, 0.6, 0.6, 'picC']].forEach(([y, z, w, h, c]) => {
      this.box(room, 0.05, w + 0.1, h + 0.1, wy - 0.025, y, z, m.trim, { noCast: true });
      this.box(room, 0.03, w, h, wy - 0.05, y, z, m[c], { noCast: true });
    });
    // 左牆:時鐘 + 海報 + 一排矮櫃
    const clock = new T.Group();
    const rim = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.05, 40), m.trim);
    const face = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.06, 40), m.clock);
    rim.rotation.z = face.rotation.z = Math.PI / 2;
    clock.add(rim, face);
    const hh = new T.Mesh(new T.BoxGeometry(0.02, 0.14, 0.02), m.hand);
    hh.position.set(0.035, 0.06, 0);
    const mh = new T.Mesh(new T.BoxGeometry(0.02, 0.02, 0.18), m.hand);
    mh.position.set(0.035, 0, 0.07);
    clock.add(hh, mh);
    clock.position.set(-wy + 0.03, 2.15, 1.0);
    room.add(clock);
    this.box(room, 0.04, 0.9, 1.2, -wy + 0.02, 1.4, 1.65, m.trim, { noCast: true });
    this.box(room, 0.03, 0.8, 1.1, -wy + 0.045, 1.4, 1.65, m.picC, { noCast: true });
    this.box(room, 0.02, 0.5, 0.3, -wy + 0.065, 1.4, 1.9, m.picB, { noCast: true });
    this.box(room, 0.45, 2.4, 0.8, -half + 0.23, -2.6, 0.4, m.trim);
    this.box(room, 0.47, 2.44, 0.05, -half + 0.23, -2.6, 0.82, m.woodD);

    // 天花板的燈
    this.lampSpots = [[0, 0], [-3, -3], [3, -3], [-3, 3], [3, 3]];
    for (const [lx, ly] of this.lampSpots) {
      this.cyl(room, 0.02, 0.02, 0.3, lx, ly, H - 0.15, m.metal, 8);
      const sh = this.cyl(room, 0.2, 0.42, 0.34, lx, ly, H - 0.45, m.lampsh);
      sh.castShadow = false;
    }

    /* 書桌與電腦。房間裡固定有的東西,學生拿不掉也搬不動。
       點螢幕會打開那台「電腦」(學生端的資料視窗)。 */
    const d = this.DESK;
    const dx = d.x, dy = d.y;
    this.box(room, 1.5, 0.66, 0.07, dx, dy, 0.74, m.desk);
    this.box(room, 0.08, 0.6, 0.74, dx - 0.68, dy, 0.37, m.desk);
    this.box(room, 0.08, 0.6, 0.74, dx + 0.68, dy, 0.37, m.desk);
    this.box(room, 0.46, 0.22, 0.04, dx, dy + 0.02, 0.80, m.dark);
    this.box(room, 0.08, 0.08, 0.26, dx, dy + 0.06, 0.93, m.dark);
    this.box(room, 0.92, 0.07, 0.58, dx, dy + 0.11, 1.34, m.dark);
    this.box(room, 0.42, 0.12, 0.02, dx, dy - 0.2, 0.79, m.keys);
    this.screen = this.box(room, 0.84, 0.02, 0.5, dx, dy + 0.07, 1.34, m.screen, { noCast: true });
    this.screen.name = 'screen';
  },

  buildLights() {
    const T = THREE;
    const S = this.scene;
    const half = this.ROOM / 2;
    this.hemi = new T.HemisphereLight(0xfff6ea, 0x8a6a4a, 0.55);
    S.add(this.hemi);
    this.amb = new T.AmbientLight(0xffffff, 0.18);
    S.add(this.amb);

    /* 太陽從後牆的窗戶斜斜照進來。牆會擋光,所以地板上只有
       窗戶形狀的那幾塊亮 —— 有這幾塊光斑,房間才有方向感。 */
    const sun = new T.DirectionalLight(0xffffff, 1.5);
    sun.position.set(-4, 7, -(half + 7));
    sun.target.position.set(1.5, 0, 0.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -11; sc.right = 11; sc.top = 11; sc.bottom = -11; sc.near = 1; sc.far = 40;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    S.add(sun, sun.target);
    this.sun = sun;

    // 天花板的燈:不投影子(五盞都投的話舊筆電跑不動),只是把房間照亮
    this.lamps = this.lampSpots.map(([x, y]) => {
      const l = new T.PointLight(0xffe2b8, 0.35, 9, 1.6);
      l.position.set(x, this.WALL_H - 0.7, -y);
      S.add(l);
      return l;
    });
  },

  /* 換風格:改材質顏色與光,不必重建任何東西 */
  paint() {
    const T = THREE, L = this.look(), m = this.mats;
    m.floor.color.setRGB(...L.floor).multiplyScalar(1.35);
    m.wall.color.setRGB(...L.wall);
    m.trim.color.setRGB(...L.trim);
    m.sky.color.setRGB(...L.sky).multiplyScalar(1.6);
    this.sun.color.setRGB(...L.sun);
    this.sun.intensity = 1.5 * L.sunK;
    this.hemi.intensity = 0.55 * L.ambK;
    this.amb.intensity = 0.18 * L.ambK;
    this.lamps.forEach(l => { l.intensity = 0.35 * L.lampK; });
    m.lampsh.emissiveIntensity = 0.9 * Math.max(1, L.lampK * 0.8);
    this.scene.background = new T.Color(...L.sky);
    this.dirty = true;
  },

  /* ---------- 守護獸 ---------- */
  PET_H: 1.1,

  buildPet() {
    const T = THREE;
    const sm = new T.SpriteMaterial({ transparent: true, depthWrite: false });
    const sp = new T.Sprite(sm);
    sp.center.set(0.5, 0);           // 錨點在腳底
    sp.name = 'pet';
    sp.visible = false;              // 貼圖載進來才出現(沒貼圖的 Sprite 是一塊白板)
    sp.scale.set(this.PET_H, this.PET_H, 1);
    this.pet = sp;
    // 影子:一圈從中間往外淡掉的圓,平貼在地上
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(0,0,0,.45)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    const sh = new T.Mesh(new T.PlaneGeometry(1, 1),
      new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2;
    this.petShadow = sh;
    this.scene.add(sp, sh);
  },

  setPetImage(src) {
    if (!src || src === this._petSrc) return;
    this._petSrc = src;
    this.petDom = false;
    const fallback = () => {
      /* 雙擊 index.html 打開(file://)的時候,瀏覽器不准把本機的圖片
         放進 WebGL。退一步:用一張蓋在畫面上的 <img>,位置每一幀投影出來。
         代價是家具擋不住牠(牠永遠畫在最上面),但至少看得到牠。 */
      this.petDom = true;
      this.pet.visible = false;
      this.mountPetDom();
    };
    /* file:// 一定會被擋,不必先試(試了會在 console 留一行紅字) */
    if (location.protocol === 'file:') { fallback(); return; }
    new THREE.TextureLoader().load(src, t => {
      t.encoding = THREE.sRGBEncoding;
      this.pet.material.map = t;
      this.pet.material.needsUpdate = true;
      this._petAspect = (t.image && t.image.width / t.image.height) || 1;
      this.pet.visible = true;
    }, undefined, fallback);
  },

  mountPetDom() {
    if (!this.petDom || !this.el) return;
    const had = this.el.querySelector('.room-pet-dom');
    if (had) { if (had.getAttribute('src') !== this._petSrc) had.src = this._petSrc; return; }
    const img = document.createElement('img');
    img.className = 'room-pet-dom';
    img.alt = (this._pet && this._pet.name) || '';
    img.draggable = false;
    img.src = this._petSrc;
    this.el.appendChild(img);
  },

  /* <img> 那一條路:腳底與頭頂各投影一次,得到位置和高度 */
  placePetDom(lift) {
    const img = this.el && this.el.querySelector('.room-pet-dom');
    if (!img) return;
    const T = THREE, p = this.petSpot;
    const feet = new T.Vector3(p.x, lift, -p.y).project(this.camera);
    const head = new T.Vector3(p.x, lift + this.PET_H, -p.y).project(this.camera);
    if (feet.z > 1 || head.z > 1) { img.style.display = 'none'; return; }
    const w = this.el.clientWidth, h = this.el.clientHeight;
    const fy = (1 - feet.y) / 2 * h, hy = (1 - head.y) / 2 * h;
    img.style.display = '';
    img.style.left = ((feet.x + 1) / 2 * w) + 'px';
    img.style.top = fy + 'px';
    img.style.height = Math.max(1, fy - hy) + 'px';
  },

  /* ---------- 家具 ----------
     每一件都蓋在原點,面向 +y(後牆);擺的時候搬過去、轉 r 度。 */
  buildItem(id) {
    const T = THREE, m = this.mats;
    const g = new T.Group();
    const b = (...a) => this.box(g, ...a);
    const c = (...a) => this.cyl(g, ...a);
    const s = (...a) => this.ball(g, ...a);
    switch (id) {
      case 'bed': b(1.5, 1.0, 0.22, 0, 0, 0.11, m.cush); b(1.3, 0.8, 0.14, 0, 0, 0.26, m.cush2); break;
      case 'bowl': c(0.34, 0.30, 0.16, 0, 0, 0.08, m.bowl); c(0.27, 0.27, 0.02, 0, 0, 0.16, m.bowlin); break;
      case 'water': c(0.30, 0.26, 0.18, 0, 0, 0.09, m.bowl); c(0.24, 0.24, 0.02, 0, 0, 0.175, m.water); break;
      case 'plant':
        c(0.26, 0.33, 0.44, 0, 0, 0.22, m.pot);
        s(0.36, 0, 0, 0.72, m.leaf); s(0.26, 0.22, 0.1, 0.52, m.leaf); s(0.24, -0.2, -0.12, 0.58, m.leaf);
        break;
      case 'toybox': b(1.1, 0.8, 0.62, 0, 0, 0.31, m.trim); b(1.16, 0.86, 0.08, 0, 0, 0.66, m.woodD); break;
      case 'rug': {
        const r1 = c(1.35, 1.35, 0.02, 0, 0, 0.01, m.rug, 64);
        const r2 = c(1.05, 1.05, 0.022, 0, 0, 0.012, m.rug2, 64);
        r1.castShadow = r2.castShadow = false;
        break;
      }
      case 'ball': {
        s(0.28, 0, 0, 0.28, m.ballA);
        for (let i = 0; i < 3; i++) {
          const t = new T.Mesh(new T.TorusGeometry(0.281, 0.03, 8, 40), m.ballB);
          t.position.y = 0.28;
          t.rotation.y = i * Math.PI / 3;
          g.add(t);
        }
        break;
      }
      case 'lamp': {
        c(0.26, 0.26, 0.05, 0, 0, 0.025, m.metal);
        c(0.035, 0.035, 1.3, 0, 0, 0.65, m.metal, 12);
        const sh = c(0.18, 0.30, 0.40, 0, 0, 1.45, m.lampsh);
        sh.castShadow = false;
        break;
      }
      case 'shelf': {
        [0.03, 0.52, 1.01].forEach(z => b(1.0, 0.32, 0.06, 0, 0, z, m.trim));
        b(0.06, 0.32, 1.04, -0.47, 0, 0.52, m.trim);
        b(0.06, 0.32, 1.04, 0.47, 0, 0.52, m.trim);
        const books = [m.bookA, m.bookB, m.bookC];
        [[0, 0.26], [1, 0.75]].forEach(([row, z]) => {
          for (let i = 0; i < 5; i++) {
            const h = 0.36 + 0.04 * ((i + row) % 3);
            b(0.11, 0.24, h, -0.34 + i * 0.17, 0, z + 0.02 + (h - 0.36) / 2 - 0.02,
              books[(i + row) % 3]);
          }
        });
        break;
      }
      default: b(0.5, 0.5, 0.5, 0, 0, 0.25, m.trim);
    }
    g.userData.id = id;
    g.traverse(o => { o.userData.item = id; });
    return g;
  },

  /* 場景裡的家具跟著 placed 走:多的建、少的拿掉、全部擺到位置上 */
  syncItems() {
    if (!this.scene) return;
    const want = new Set(this.placed.map(p => p.id));
    Object.keys(this.itemMeshes).forEach(id => {
      if (!want.has(id)) { this.scene.remove(this.itemMeshes[id]); delete this.itemMeshes[id]; }
    });
    this.placed.forEach(p => {
      let g = this.itemMeshes[p.id];
      if (!g) { g = this.itemMeshes[p.id] = this.buildItem(p.id); this.scene.add(g); }
      g.position.set(p.x, 0, -p.y);
      g.rotation.y = (p.r || 0) * Math.PI / 180;
    });
    this.dirty = true;
  },

  /* ---------- 每一幀 ---------- */
  start() {
    if (this._raf) return;
    let last = 0;
    const tick = t => {
      if (!this.el || !this.el.isConnected) { this._raf = 0; this.keys = {}; return; }
      /* 上限放寬到 0.12 秒:舊筆電一秒可能只畫十幾幀,上限太緊的話
         走路會變成慢動作。再大就會一步跨進牆裡,所以分兩半走。 */
      const dt = last ? Math.min(0.12, (t - last) / 1000) : 1 / 60;
      last = t;
      this.step(dt / 2);
      this.step(dt / 2);
      this.draw(t / 1000);
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  },

  resize() {
    if (!this.el || !this.renderer) return;
    const w = this.el.clientWidth || 1, h = this.el.clientHeight || 1;
    if (w === this._w && h === this._h) return;
    this._w = w; this._h = h;
    this.renderer.setSize(w, h, false);
    const cam = this.camera;
    cam.aspect = w / h;
    /* 寬螢幕維持水平約 75 度;直的手機螢幕改用垂直視野,不然左右只剩一條縫 */
    const hfov = 75 * Math.PI / 180;
    const vfov = 2 * Math.atan(Math.tan(hfov / 2) / cam.aspect) * 180 / Math.PI;
    cam.fov = Math.max(48, Math.min(78, vfov));
    cam.updateProjectionMatrix();
    this.dirty = true;
  },

  draw(sec) {
    this.resize();
    const v = this.view, cam = this.camera;
    cam.position.set(v.x, this.EYE, -v.y);
    cam.rotation.order = 'YXZ';
    cam.rotation.set(v.pitch, v.yaw, 0);

    // 守護獸:呼吸、走路時顛一下、被點時跳起來
    const p = this.petSpot;
    let lift = 0, sy = 1 + Math.sin(sec * 1.85) * 0.009;
    if (this._walking) lift = Math.abs(Math.sin(sec * 10)) * 0.05;
    if (this._hop) {
      const k = (sec * 1000 - this._hop) / 900;
      if (k >= 1) this._hop = 0;
      else lift = Math.sin(k * Math.PI) * 0.28;
    }
    const a = this._petAspect || 1;
    this.pet.scale.set(this.PET_H * a, this.PET_H * sy, 1);
    this.pet.position.set(p.x, lift, -p.y);
    this.petShadow.position.set(p.x, 0.012, -p.y);
    const ss = 0.75 - lift * 0.8;
    this.petShadow.scale.set(ss, ss * 0.8, 1);
    if (this.petDom) this.placePetDom(lift);

    this.renderer.render(this.scene, cam);
    if (this.onFrame) this.onFrame();
  },

  /* 電腦螢幕在容器裡的位置(像素)。轉到看不到的時候是 null ——
     學生端用它擺「點擊查看個人資料」那一塊熱區。 */
  deskRect() {
    if (!this.screen || !this.camera || !this.el) return null;
    const T = THREE;
    const g = this.screen.geometry;
    if (!g.boundingBox) g.computeBoundingBox();
    const bb = g.boundingBox;
    const w = this.el.clientWidth, h = this.el.clientHeight;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const cx of [bb.min.x, bb.max.x]) for (const cy of [bb.min.y, bb.max.y]) {
      const v = new T.Vector3(cx, cy, bb.max.z).applyMatrix4(this.screen.matrixWorld);
      v.project(this.camera);
      if (v.z > 1 || v.z < -1) return null;     // 在鏡頭後面
      const sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    if (x1 < 0 || x0 > w || y1 < 0 || y0 > h) return null;
    // 從螢幕到鏡頭之間被家具或守護獸擋住了也不算 —— 點下去會是點到那一件
    return { left: x0, top: y0, width: x1 - x0, height: y1 - y0 };
  },

  /* ---------- 走路 ---------- */
  SPEED: 2.2,           // 學生走路(公尺/秒)
  TURN: 1.8,            // 方向鍵轉頭(弧度/秒)
  PET_SPEED: 1.6,
  keys: {},
  petTo: null,
  walkTo: null,

  /* 前進一小步。拆出來是為了測試可以不靠時間直接推。回傳有沒有動 */
  step(dt) {
    const k = this.keys, v = this.view;
    let moved = false;
    if (k.tl) { v.yaw += this.TURN * dt; moved = true; }
    if (k.tr) { v.yaw -= this.TURN * dt; moved = true; }
    const fb = (k.f ? 1 : 0) - (k.b ? 1 : 0);
    const lr = (k.r ? 1 : 0) - (k.l ? 1 : 0);
    let vx = 0, vy = 0;
    if (fb || lr) {
      this.walkTo = null;
      // 前 = 鏡頭看出去的方向(只看水平),右 = 畫面的右邊
      const a = v.yaw;
      vx = -Math.sin(a) * fb + Math.cos(a) * lr;
      vy = Math.cos(a) * fb + Math.sin(a) * lr;
    } else if (this.walkTo) {
      vx = this.walkTo.x - v.x;
      vy = this.walkTo.y - v.y;
      if (Math.hypot(vx, vy) < 0.03) { this.walkTo = null; vx = vy = 0; }
    }
    const len = Math.hypot(vx, vy);
    if (len > 0) {
      const go = Math.min(len, this.SPEED * dt);
      const n = this.clampView({ x: v.x + vx / len * go, y: v.y + vy / len * go });
      if (Math.hypot(n.x - v.x, n.y - v.y) < 1e-4) this.walkTo = null;   // 撞到東西就停
      else { v.x = n.x; v.y = n.y; moved = true; }
    }

    /* 守護獸 */
    const p = this.petSpot;
    /* 學生走遠了,牠就跟上來(走到學生前面一點)。
       不跟的話走到房間另一頭,回頭找不到牠。 */
    if (!this.petTo && !this.editing && Math.hypot(p.x - v.x, p.y - v.y) > 5.5) {
      const a = v.yaw + 0.5;
      this.petTo = this.clampPet({ x: v.x - Math.sin(a) * 2.4, y: v.y + Math.cos(a) * 2.4 });
    }
    let petMoved = false;
    if (this.petTo) {
      const dx = this.petTo.x - p.x, dy = this.petTo.y - p.y;
      const d = Math.hypot(dx, dy);
      if (d < 0.03) this.petTo = null;
      else {
        const go = Math.min(d, this.PET_SPEED * dt);
        const n = this.clampPet({ x: p.x + dx / d * go, y: p.y + dy / d * go });
        if (Math.hypot(n.x - p.x, n.y - p.y) < 1e-4) this.petTo = null;
        else { this.petSpot = n; petMoved = true; }
      }
    }
    // 學生走過來太近:牠讓一讓
    if (moved && Math.hypot(p.x - v.x, p.y - v.y) < this.PET_R) {
      this.petSpot = this.clampPet(this.petSpot);
    }
    this._walking = petMoved;
    return moved || petMoved;
  },

  petGo(x, y) {
    this.petTo = this.clampPet({ x, y });
    return this.petTo;
  },

  goTo(x, y) {
    this.walkTo = this.clampView({ x, y });
    return this.walkTo;
  },

  poke() {
    this._hop = performance.now();
  },

  /* ---------- 操作 ---------- */

  /* 螢幕上的一點打到什麼:守護獸、電腦、家具、或地板上的哪裡 */
  pick(clientX, clientY) {
    const T = THREE;
    const r = this.el.getBoundingClientRect();
    const ndc = new T.Vector2(((clientX - r.left) / r.width) * 2 - 1,
                              -((clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(ndc, this.camera);
    const objs = [this.pet, this.screen, this.floor].concat(Object.values(this.itemMeshes));
    const hits = this.ray.intersectObjects(objs, true);
    for (const h of hits) {
      const o = h.object;
      if (o === this.pet) {
        if (!this.pet.visible || !this.pet.material.map) continue;
        return { kind: 'pet' };
      }
      if (o === this.screen) return { kind: 'pc' };
      if (o.userData.item) return { kind: 'item', id: o.userData.item, x: h.point.x, y: -h.point.z };
      if (o === this.floor) return { kind: 'floor', x: h.point.x, y: -h.point.z };
    }
    return null;
  },

  /* 只打地板(拖家具的時候用 —— 不能被家具自己擋住) */
  floorAt(clientX, clientY) {
    const T = THREE;
    const r = this.el.getBoundingClientRect();
    const ndc = new T.Vector2(((clientX - r.left) / r.width) * 2 - 1,
                              -((clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(ndc, this.camera);
    const h = this.ray.intersectObject(this.floor, false)[0];
    return h ? { x: h.point.x, y: -h.point.z } : null;
  },

  onPc: null,         // 點到電腦螢幕(學生端接上去開視窗)
  _lastTap: -1e9,     // 上一次點地板的時間(判斷是不是點兩下)

  wire() {
    const el = this.el;
    if (el._wired) return;
    el._wired = true;
    let drag = null;

    el.addEventListener('pointerdown', e => {
      el.focus({ preventScroll: true });
      const hit = this.editing ? this.pick(e.clientX, e.clientY) : null;
      if (hit && hit.kind === 'item') {
        const p = this.placed.find(q => q.id === hit.id);
        drag = { kind: 'item', p, x: e.clientX, y: e.clientY, moved: false };
      } else {
        drag = { kind: 'look', x: e.clientX, y: e.clientY, yaw: this.view.yaw,
                 pitch: this.view.pitch, moved: false };
      }
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-drag');
    });

    el.addEventListener('pointermove', e => {
      if (!drag) return;
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
      if (!drag.moved) return;
      if (drag.kind === 'look') {
        /* 拖過整個寬度 = 轉半圈。畫面跟著手指走,和看地圖一樣 */
        const w = el.clientWidth || 1, h = el.clientHeight || 1;
        this.view.yaw = drag.yaw + (e.clientX - drag.x) / w * Math.PI;
        this.view.pitch = Math.max(-1.0, Math.min(0.6,
          drag.pitch + (e.clientY - drag.y) / h * 1.4));
        return;
      }
      const f = this.floorAt(e.clientX, e.clientY);
      if (f && drag.p) {
        const q = this.clampFloor(f);
        drag.p.x = q.x; drag.p.y = q.y;
        this.syncItems();
      }
    });

    const up = e => {
      if (!drag) return;
      const d = drag;
      drag = null;
      el.classList.remove('is-drag');
      try { el.releasePointerCapture(e.pointerId); } catch (err) { /* 已經放開了 */ }
      if (d.kind === 'item') {
        if (!d.moved && d.p) d.p.r = ((d.p.r || 0) + 45) % 360;   // 點一下 = 轉方向
        this.syncItems();
        if (this.onChange) this.onChange(this.placed);
        return;
      }
      if (d.moved || e.type === 'pointercancel') return;
      /* 原地點一下(沒有拖):看點到什麼 */
      if (e.target.closest && e.target.closest('.room-pet-dom')) { this.poke(); return; }
      const hit = this.pick(e.clientX, e.clientY);
      if (!hit || this.editing) return;
      if (hit.kind === 'pet') { this.poke(); return; }
      if (hit.kind === 'pc') { if (this.onPc) this.onPc(); return; }
      if (hit.kind === 'floor' || hit.kind === 'item') {
        /* 用事件自己的時間(手指按下去的那一刻),不是處理到這裡的時間 ——
           舊筆電畫一幀要好幾百毫秒,兩下之間會被拖長,永遠點不成兩下 */
        const now = e.timeStamp;
        if (now - this._lastTap < 350) {
          /* 點兩下 = 自己走過去。第一下已經叫守護獸往那裡走了,收回來 */
          this.petTo = this._petBefore || null;
          this.goTo(hit.x, hit.y);
          this._lastTap = -1e9;
        } else {
          this._petBefore = this.petTo;
          this.petGo(hit.x, hit.y);
          this._lastTap = now;
        }
      }
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    /* 鍵盤:WASD 與方向鍵。掛在 window 上(只掛一次),孩子不必先點房間。
       打字的地方、電腦視窗開著的時候不攔。 */
    if (!this._onKey) {
      const map = { w: 'f', s: 'b', a: 'l', d: 'r', arrowup: 'f', arrowdown: 'b',
                    arrowleft: 'tl', arrowright: 'tr' };
      const typing = t => t && t.closest
        && t.closest('input, textarea, select, [contenteditable="true"], .pc-back');
      this._onKey = e => {
        const k = map[(e.key || '').toLowerCase()];
        if (!k || !this.el || !this.el.isConnected || this.editing) return;
        if (e.ctrlKey || e.metaKey || e.altKey || typing(e.target)
            || document.querySelector('.pc-back')) return;
        this.keys[k] = e.type === 'keydown';
        e.preventDefault();
      };
      window.addEventListener('keydown', this._onKey);
      window.addEventListener('keyup', this._onKey);
      // 視窗失去焦點時 keyup 收不到,不清掉的話會一直走下去
      window.addEventListener('blur', () => { this.keys = {}; });
    }
  },

  /* ---------- 家具的增減 ---------- */

  /* 擺一件新的:放在**眼前**兩公尺,學生再自己拖。
     固定放在同一個地方的話,學生在房間另一頭買的會出現在背後。 */
  add(id) {
    if (!this.itemById(id)) return false;
    if (this.placed.some(p => p.id === id)) return false;   // 一樣的只有一件
    const v = this.view;
    const at = this.clampFloor({ x: v.x - Math.sin(v.yaw) * 2, y: v.y + Math.cos(v.yaw) * 2 });
    this.placed.push({ id, x: at.x, y: at.y, r: 0 });
    this.syncItems();
    if (this.onChange) this.onChange(this.placed);
    return true;
  },

  remove(id) {
    const i = this.placed.findIndex(p => p.id === id);
    if (i < 0) return false;
    this.placed.splice(i, 1);
    this.syncItems();
    if (this.onChange) this.onChange(this.placed);
    return true;
  },

  /* 從存起來的資料還原。擋掉不存在的家具與壞掉的座標 ——
     型錄改過、或資料被改過的時候,不要讓房間整個畫不出來。 */
  setPlaced(list) {
    this.placed = (list || [])
      .filter(p => p && this.itemById(p.id))
      .filter((p, i, a) => a.findIndex(q => q.id === p.id) === i)
      .map(p => Object.assign({ id: p.id, r: ((Number(p.r) || 0) % 360 + 360) % 360 },
        this.clampFloor({ x: Number(p.x) || 0, y: Number(p.y) || 0 })))
      .slice(0, 12);
    this.syncItems();
    return this.placed;
  },

  setEditing(on) {
    this.editing = !!on;
    this.keys = {};
    if (this.el) this.el.classList.toggle('is-editing', this.editing);
    const hint = this.el && this.el.querySelector('.room-hint');
    if (hint) hint.textContent = this.hint();
  }
};
