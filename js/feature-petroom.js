/* ============================================
   守護獸的房間:站在房間裡環顧四周 + 家具
   ────────────────────────────────────────────
   房間是 Blender 預先算好的一圈圖,拖曳就換圖 —— 看起來像在轉頭,
   其實只是在翻圖片。為什麼不用 three.js:畫質是 Cycles 的全域光
   (地板的反光、窗戶的光斑、家具的落影,即時渲染做不出來),
   而且載入的只是幾張圖,教室的筆電和學生的手機都跑得動。

   ── 從「繞著房間看」改成「站在房間裡看」 ──
   第一版的相機在房間外面繞圈,像在看一個娃娃屋:畫面邊緣一定會露出
   外牆和背景,而且只能左右各轉幾十度。現在相機站在房間正中央,
   原地轉一整圈,四面牆和天花板都算進去了 —— 畫面百分之百是房間裡面。

   跟著變的三件事:
     · 轉動會**繞回來**。最後一格的右邊是第一格,可以一直轉下去。
     · 可以上下看。算圖時畫面算得比要顯示的高,拖上下就是滑動那一段
       (meta.view 是顯示的比例)。上下的範圍因此是有限的 ——
       那不是偷懶,是這個做法本來的邊界,而且抬頭看天花板也沒什麼好看。
     · 家具只要一張圖。相機在正中央,看任何一件東西都是從房間中心
       往外看,永遠同一側對著自己;搬到哪裡、轉到哪一格都還是對的。

   ── 圖和容器不一樣大,所以座標要先換算 ──
   算出來的圖是固定比例,螢幕什麼形狀都有。圖會先放大到至少蓋滿容器
   (cover),再加上上下看的位移。**所以不能直接把 0~1 當成容器的百分比**
   —— 要先算出圖在容器裡實際佔的那一塊(rect()),家具才會站在地板上
   而不是飄在半空中。

   守護獸本身是**那 32 張插畫**,不是 3D 模型 ——
   那些圖的品質比任何 image-to-3D 出來的都好,而且一毛錢都不用再花。

   ── 讓 2D 的東西真的站在地板上 ──
   地板是一個平面,所以「地板座標 ↔ 畫面座標」是一個 3×3 的單應矩陣。
   Blender 算圖時把每一個角度的矩陣一起導出來(room-data.js 裡的 H)。

     · 地板 → 畫面:H @ (x, y, 1),用來擺東西
     · 畫面 → 地板:H 的反矩陣,用來知道「學生把家具拖到哪裡」

   大小用 unit:地面上一個單位高投影出來佔畫面高的幾成,
   站得越後面這個數字越小 —— 拿它當縮放,透視就是對的,不是猜的係數。

   ── 可以走動(兩種) ──
   · **學生自己走**:房間裡有幾個站點(meta.stations),每一個站點都是
     「站在那裡原地轉一圈」的一疊圖。地上那幾圈腳印就是其他站點,
     點下去走過去 —— 圖換成那個站點的同一個方向,中間用一段往前
     推進的淡出接起來,看起來是走過去而不是瞬間移動。
     為什麼不能隨便走:圖是預先算的,相機在哪裡就只能從哪裡看。
   · **守護獸走動**:點地板,牠就走過去;WASD 也可以(以畫面為準:
     W 往前、S 往回、A 左、D 右)。牠只是一張 2D 圖,所以「走」就是
     每一幀把地板座標挪一點再投影一次 —— 和擺家具是同一套數學。
     走到畫面邊緣時鏡頭會跟著轉,不然一下子就走出畫面找不到了。

   ── 誰擋住誰 ──
   離相機近的畫在上面。每一件東西都有地板座標,算一下到相機的距離排序就好。
   不排的話,守護獸會站在睡墊「後面」卻畫在睡墊上面。
============================================ */

const PetRoom = {
  BASE: 'assets/room/',

  meta: null,
  items: null,        // 型錄:買得到哪些家具
  styles: null,       // 型錄:買得到哪些房間風格
  style: 'wood',      // 現在用哪一種風格
  placed: [],         // 這位學生擺了哪些、擺在哪 [{id, x, y}]
  station: 0,         // 站在哪一個站點(第 0 個是正中央)
  frame: 0,
  pan: 0,             // 上下看:-1 是看到最低(地板),+1 是看到最高(天花板)
  /* 守護獸站哪裡。相機在正中央,所以**不能是 (0,0)** ——
     那是鏡頭所在的位置,牠會糊在臉上。放在面向書桌那一側的中距離,
     一進房間就看得到牠,而且不會擋住桌上那台電腦。 */
  petSpot: { x: 0.9, y: 2.7 },
  el: null,
  editing: false,
  _drag: null,
  onChange: null,     // 擺好之後要存起來(學生端接雲端)
  onFrame: null,      // 轉到別的角度時通知外面(房間裡的熱區要跟著走)

  /* ---------- 載入 ----------
     資料從 assets/room/*-data.js 進來(index.html 用 <script> 載),
     **不是 fetch 一份 JSON** —— 老師是雙擊 index.html 打開這個系統的,
     而 file:// 下 fetch 讀本機檔案會被瀏覽器擋掉,房間就永遠不會出現。

     房間的圖是額外的資產,老師可能根本沒放(或還沒 git pull)。
     沒有就安靜退回原本的守護獸畫面 —— 不要讓一個裝飾功能把整個分頁弄壞。 */
  async load() {
    if (this.meta !== null) return this.meta;
    const data = (typeof window !== 'undefined') ? window.PET_ROOM : null;
    /* data.ref 是「家具是在哪裡算的」。沒有這一欄就是**舊的那一疊圖**
       (相機在房間外面繞圈那一版)—— 那些圖和現在的畫法對不起來,
       硬畫出來家具會飄在半空中。當成沒有房間,退回原本的守護獸畫面,
       等老師把新的圖 git pull 下來。 */
    /* 只有一個站點的舊格式(frames 放在最外層)也收:包成一個站點。
       flat 記著它的圖是放在 shells/<風格>/NN.webp,不是多一層站點資料夾。 */
    if (data && !data.stations && data.frames && data.frames.length) {
      data.stations = [{ x: 0, y: 0, frames: data.frames }];
      data.flat = true;
    }
    if (data && data.stations && data.stations.length
        && data.stations[0].frames.length && data.ref) {
      this.meta = data;
      this.station = 0;
      /* 一進來面向書桌那一面(第 0 格:窗戶、書桌、電腦都在這裡),
         守護獸就站在前面。以前從第 8 格開始,而守護獸站在背後 ——
         牠會走、會被收起來之後,一進房間就看不到牠了。 */
      this.frame = 0;
      this.items = (typeof window !== 'undefined' && window.PET_ROOM_ITEMS) || [];
      this.styles = (typeof window !== 'undefined' && window.PET_ROOM_STYLES) || [];
      if (!this.styleById(this.style) && this.styles.length) {
        this.style = this.styles[0].id;
      }
    } else {
      this.meta = false;
      this.items = [];
      this.styles = [];
    }
    return this.meta;
  },

  available() { return !!this.meta; },

  itemById(id) { return (this.items || []).find(i => i.id === id) || null; },

  styleById(id) { return (this.styles || []).find(s => s.id === id) || null; },

  /* 預設那一種不用買 —— 不然學生一開始連房間都沒有 */
  freeStyle() {
    const f = (this.styles || []).find(s => s.free);
    return f ? f.id : ((this.styles || [])[0] || {}).id;
  },

  /* 房間背景那一格的圖。風格只是換一疊圖,相機完全沒動 ——
     所以投影矩陣、家具的位置、守護獸站的地方都不必跟著變。 */
  shellSrc(styleId, i, k) {
    const n = String(i).padStart(2, '0');
    if (this.meta && this.meta.flat) return `${this.BASE}shells/${styleId}/${n}.webp`;
    return `${this.BASE}shells/${styleId}/${k === undefined ? this.station : k}/${n}.webp`;
  },

  /* 現在這個站點的那一圈,與現在看著的那一格 */
  frames() { return this.meta.stations[this.station].frames; },
  cur() { return this.meta ? this.frames()[this.frame] : null; },

  /* 家具和守護獸要套上這一種風格的色調。
     家具的圖只算過白天那一套(算五套要兩個小時),所以夜晚的房間裡
     要是不壓暗,會變成「暗房間裡擺著一件中午的飯碗」。 */
  tint() {
    const st = this.styleById(this.style);
    return (st && st.tint) || '';
  },

  setStyle(id) {
    if (!this.styleById(id)) return false;
    this.style = id;
    return true;
  },

  /* ---------- 幾何 ---------- */

  /* 圖在容器裡實際佔的那一塊(像素)。

     圖會先放大到**至少蓋滿**容器(cover,寬和高取比較需要的那一個倍率),
     然後加上「上下看」的位移。留黑邊的話畫面會剩中間一條,沉浸感就沒了。

     上下能看多少不是隨便定的:圖算得比要顯示的高(meta.view 是顯示的
     比例),多出來的那一段就是可以滑動的範圍。容器越扁,多出來的越多,
     可以看的上下範圍就越大 —— 這是自然的結果,不必另外設限。 */
  rect(cw, ch) {
    const m = this.meta;
    const view = m.view || 1;
    /* 高度的基準是「顯示的那一段要剛好等於容器高」,
       所以整張圖要放大到 ch / view 那麼高。 */
    const s = Math.max(cw / m.width, (ch / view) / m.height);
    const w = m.width * s, h = m.height * s;
    const slack = Math.max(0, (h - ch) / 2);
    return { w, h, slack,
             left: (cw - w) / 2,
             top: (ch - h) / 2 + this.pan * slack };
  },

  /* 現在這一格的 rect。元素都掛在 .room 裡面,所以用它的大小。 */
  box() {
    const el = this.el;
    if (!el) return null;
    return this.rect(el.clientWidth || 1, el.clientHeight || 1);
  },

  /* 地板 (x, y) → 畫面上的比例座標 (0~1) */
  toScreen(f, x, y) {
    const H = f.H;
    const w = H[2][0] * x + H[2][1] * y + H[2][2];
    const cx = (H[0][0] * x + H[0][1] * y + H[0][2]) / w;
    const cy = (H[1][0] * x + H[1][1] * y + H[1][2]) / w;
    return { x: cx * 0.5 + 0.5, y: 1 - (cy * 0.5 + 0.5) };
  },

  /* 畫面上的比例座標 → 地板 (x, y)。
     3×3 反矩陣,自己寫比拉一個矩陣函式庫進來划算。 */
  toFloor(f, sx, sy) {
    const H = f.H;
    const cx = (sx - 0.5) * 2, cy = ((1 - sy) - 0.5) * 2;
    /* H @ (x,y,1) = w·(cx, cy, 1) 整理成兩條二元一次方程式:
         (H00 - cx·H20)x + (H01 - cx·H21)y = cx·H22 - H02
         (H10 - cy·H20)x + (H11 - cy·H21)y = cy·H22 - H12 */
    const a = H[0][0] - cx * H[2][0], b = H[0][1] - cx * H[2][1];
    const c = H[1][0] - cy * H[2][0], d = H[1][1] - cy * H[2][1];
    const e = cx * H[2][2] - H[0][2], g = cy * H[2][2] - H[1][2];
    const det = a * d - b * c;
    if (!det) return { x: 0, y: 0 };
    return { x: (e * d - b * g) / det, y: (a * g - e * c) / det };
  },

  /* 這一點該縮多大。家具的圖是在「參考位置」算的,所以縮放是
     **和參考位置比**:站得比參考位置遠就縮小,近就放大。
     透視是 1/距離,所以直接拿距離比,不是猜一個係數。 */
  scaleAt(f, x, y) {
    const c = f.cam;
    const d = Math.hypot(c[0] - x, c[1] - y, c[2]);
    const ref = this.meta.ref;
    /* 參考距離是「**正中央**的相機到參考位置」—— 家具是在那裡算的。
       用現在這個站點的相機去算的話,走到別的站點之後
       所有東西都會被放大一倍(站點 3 到參考位置有 4.6 公尺)。 */
    const d0 = Math.hypot(ref.x, c[2]);
    return d0 / Math.max(0.35, d);     // 太靠近鏡頭的話會爆掉,夾一下
  },

  depthAt(f, x, y) {
    const c = f.cam;
    return -Math.hypot(c[0] - x, c[1] - y, c[2]);   // 近的大 → 畫在上面
  },

  /* 平貼在地上的東西(地毯)永遠墊在最下面。
     照距離排的話,學生把地毯拖到守護獸前面,地毯就會蓋住牠的腳 ——
     看起來像牠陷進地毯裡。地板上的東西沒有「擋住」這回事。 */
  zOf(f, p) {
    const it = this.itemById(p.id);
    if (it && it.flat) return 10;
    return Math.round(1000 + this.depthAt(f, p.x, p.y) * 10);
  },

  /* 不要讓東西被拖到牆外面去。

     而且**不能放在房間正中央** —— 相機就站在那裡,擺在那裡的家具會
     整個糊在鏡頭上。所以中間留一個圈,太靠近就往外推。 */
  MIN_R: 1.1,

  clampFloor(p) {
    /* 每一個站點都是鏡頭會站的地方,所以家具一個都不能壓 ——
       擺在別的站點上,走過去的時候它就糊在臉上。 */
    let q = this.inRoom(p);
    for (const st of this.meta.stations) q = this.keepOff(q, st, this.MIN_R);
    return this.inRoom(q);
  },

  inRoom(p) {
    const half = (this.meta.room || 6) / 2 - 0.45;
    return { x: Math.max(-half, Math.min(half, Number(p.x) || 0)),
             y: Math.max(-half, Math.min(half, Number(p.y) || 0)) };
  },

  /* 離 c 太近就沿著原本的方向推到 r 那麼遠 */
  keepOff(p, c, r) {
    const dx = p.x - c.x, dy = p.y - c.y;
    const d = Math.hypot(dx, dy);
    if (d >= r) return p;
    /* 剛好在正中心的話沒有方向可以推,預設往書桌的反方向(前面) */
    const a = d < 1e-4 ? -Math.PI / 2 : Math.atan2(dy, dx);
    return { x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r };
  },

  /* 守護獸只要離**現在的鏡頭**夠遠:牠會走,而站點是空地,
     走過別的站點沒有關係。

     為什麼是 1.9 公尺:鏡頭只往下壓 10 度,寬螢幕上畫面的下緣大約是
     往下 30 度 —— 站得比 2.5 公尺近,腳就跑到畫面外面,看起來是一隻
     大到蓋滿畫面、又被切掉一半的獸(老師的截圖就是這樣)。
     再近一點的部分交給 keepPetInView() 自動往下看。 */
  PET_R: 1.9,
  PET_H: 1.1,

  clampPet(p) {
    const st = this.meta.stations[this.station];
    return this.inRoom(this.keepOff(this.inRoom(p), st, this.PET_R));
  },

  /* ---------- 畫 ---------- */
  html(pet) {
    if (!this.meta) return '';
    const m = this.meta;
    return `
      <div class="room ${this.editing ? 'is-editing' : ''}" id="petRoom"
           style="aspect-ratio:${m.width}/${m.height}">
        ${/* 繞一圈,所以第 0 格的鄰居是最後一格 —— 用餘數算,
             不然轉過頭的那一瞬間會是空白的。 */''}
        ${this.frames().map((fr, i) => {
          const n = this.frames().length;
          const d = Math.abs(i - this.frame);
          const near = Math.min(d, n - d) <= 1;
          return `
          <img class="room-bg ${i === this.frame ? 'on' : ''}"
               data-i="${i}" alt=""
               ${near ? `src="${this.shellSrc(this.style, i)}"`
                      : `data-src="${this.shellSrc(this.style, i)}"`}
               loading="${i === this.frame ? 'eager' : 'lazy'}" />`;
        }).join('')}

        ${/* filter 一定要有值:空字串會變成無效的 `filter:`,
             那一層就**不會**自己形成一個堆疊脈絡,
             裡面家具與守護獸的 z-index(一千起跳)會跑出去和
             電腦視窗比大小 —— 結果是守護獸畫在視窗上面(踩過)。 */''}
        <div class="room-stage" id="roomStage" style="filter:${this.tint() || 'none'}">
          ${this.placed.map((p, i) => this.itemHtml(p, i)).join('')}
          ${/* 其他站點:地上的一圈腳印,點了就走過去 */''}
          ${m.stations.map((st, k) => `
            <button class="room-spot" type="button" data-k="${k}"
                    aria-label="走到這裡" title="走到這裡"></button>`).join('')}
          <div class="room-pet" id="roomPet">
            <div class="room-shadow"></div>
            <img class="room-pet-img" src="${escapeHtml(pet.img)}"
                 alt="${escapeHtml(pet.name)}" draggable="false" />
          </div>
        </div>

        <div class="room-hint">${this.hint()}</div>
      </div>`;
  },

  hint() {
    if (this.editing) return '拖曳家具擺到喜歡的位置';
    return this.meta.stations.length > 1
      ? '拖曳環顧四周 · 點地板讓牠走過去 · 點腳印自己走過去'
      : '拖曳環顧四周 · 點地板讓牠走過去';
  },

  /* 家具的圖是**裁過**的(整張畫面幾乎都是透明的,留著只是浪費)。
     box 記著那一塊原本在畫面的哪個位置,照著擺回去就和沒裁一樣。
     外層那一格仍然是整個畫面大小 —— 縮放中心要用畫面座標算。 */
  itemHtml(p, i) {
    const it = this.itemById(p.id);
    if (!it) return '';
    /* 一件家具**一張圖**。相機站在房間正中央,看出去永遠是同一側
       對著自己,所以同一張搬到哪一格、哪個位置都還是對的。
       (相機在外面繞圈的那一版做不到,那時一件家具要存一整圈。)

       圖是**裁過**的(整張畫面幾乎都是透明的,留著只是浪費)。
       box 記著那一塊原本在畫面的哪個位置,照著擺回去就和沒裁一樣 ——
       不照著擺的話會被拉滿整格,家具又變形又站錯地方。 */
    const b = it.box || [0, 0, 1, 1];
    return `
      <div class="room-item" data-idx="${i}" title="${escapeHtml(it.name)}">
        <img class="room-item-img on" alt="${escapeHtml(it.name)}"
             draggable="false"
             style="left:${b[0] * 100}%;top:${b[1] * 100}%;
                    width:${b[2] * 100}%;height:${b[3] * 100}%"
             src="${this.BASE}items/${escapeHtml(p.id)}/00.webp" />
      </div>`;
  },

  mount() {
    if (!this.meta) return;
    this.el = document.getElementById('petRoom');
    if (!this.el) return;
    this.place();
    this.keepPetInView();
    this.wire();
  },

  /* 把守護獸和每一件家具擺到這一格該在的位置、該有的大小、該有的前後順序。
     家具的圖是在**原點**算的,所以擺法是「把原點那一點搬到目標那一點」——
     縮放中心也設在原點的畫面位置,縮起來才不會飄。 */
  place() {
    if (!this.el) return;
    const f = this.cur();
    const b = this.box();
    if (!b) return;

    /* 背景圖:放大到蓋滿容器,再加上「上下看」的位移。
       用算出來的像素去擺,不交給 object-fit —— 家具要和地板對齊,
       就必須知道圖到底被放到哪裡、放多大。 */
    this.el.querySelectorAll('.room-bg').forEach(img => {
      img.style.left = b.left + 'px';
      img.style.top = b.top + 'px';
      img.style.width = b.w + 'px';
      img.style.height = b.h + 'px';
    });

    /* 圖上的比例座標 → 容器裡的像素 */
    const px = (s) => ({ x: b.left + s.x * b.w, y: b.top + s.y * b.h });

    const pet = document.getElementById('roomPet');
    if (pet) {
      const s = px(this.toScreen(f, this.petSpot.x, this.petSpot.y));
      const k = this.scaleAt(f, this.petSpot.x, this.petSpot.y);
      pet.style.left = s.x + 'px';
      pet.style.top = s.y + 'px';
      /* 守護獸的圖大約 1.1 個單位高(公尺)。這是唯一一個靠眼睛調的數字。
         以前是 1.55 —— 和學生的視線一樣高,一走近就把整個畫面擋住。 */
      pet.style.setProperty('--h', (this.meta.ref.unit * this.PET_H * k * b.h) + 'px');
      pet.style.zIndex = String(Math.round(1000 + this.depthAt(f, this.petSpot.x, this.petSpot.y) * 10));
      /* 牠現在會走了,所以也會走到背後去 —— 和家具一樣要收起來 */
      pet.style.visibility = this.behind(f, this.petSpot.x, this.petSpot.y) ? 'hidden' : '';
    }

    /* 其他站點的腳印。現在站的這一個、背後的、擺設模式下都不畫 ——
       擺設的時候點地板是在搬家具,不是要走過去。 */
    const unit = this.meta.ref.unit * b.h;
    this.el.querySelectorAll('.room-spot').forEach(el => {
      const k = Number(el.dataset.k);
      const st = this.meta.stations[k];
      const hide = k === this.station || this.editing || this.behind(f, st.x, st.y);
      el.style.display = hide ? 'none' : '';
      if (hide) return;
      const s = px(this.toScreen(f, st.x, st.y));
      const d = unit * 0.9 * this.scaleAt(f, st.x, st.y);
      el.style.left = s.x + 'px';
      el.style.top = s.y + 'px';
      el.style.width = d + 'px';
      el.style.height = (d * 0.42) + 'px';
    });

    /* 家具那張圖是在「第 0 格、參考位置」算的。
       所以擺法是:把**圖上參考位置那一點**搬到目標那一點,再按距離縮放
       —— 縮放的中心也設在同一點,縮起來才不會飄。 */
    const ref = this.meta.ref;
    const o = px({ x: ref.screen[0], y: ref.screen[1] });
    this.el.querySelectorAll('.room-item').forEach(el => {
      const p = this.placed[Number(el.dataset.idx)];
      if (!p) return;
      el.style.left = b.left + 'px';
      el.style.top = b.top + 'px';
      el.style.width = b.w + 'px';
      el.style.height = b.h + 'px';
      const s = px(this.toScreen(f, p.x, p.y));
      const k = this.scaleAt(f, p.x, p.y);
      el.style.transformOrigin = (o.x - b.left) + 'px ' + (o.y - b.top) + 'px';
      el.style.transform = `translate(${s.x - o.x}px, ${s.y - o.y}px) scale(${k})`;
      el.style.zIndex = String(this.zOf(f, p));
      /* 轉到背後去的東西要收起來。單應矩陣對「在相機後面」的點
         照樣算得出一個座標 —— 那個座標是鏡像的,畫出來是一件
         憑空出現在牆上的家具。 */
      el.style.visibility = this.tooClose(f, p.x, p.y) || this.behind(f, p.x, p.y)
        ? 'hidden' : '';
    });
  },

  /* 站點換了之後,家具可能就在鏡頭腳邊。
     那個距離縮放會爆掉,畫出來是一大片糊在畫面上的東西。 */
  tooClose(f, x, y) {
    return Math.hypot(f.cam[0] - x, f.cam[1] - y) < 0.7;
  },

  /* 這一點是不是在相機後面(或視野外太多)。
     相機站在原點附近往 angle 的方向看,所以用夾角判斷就夠。 */
  behind(f, x, y) {
    const a = (f.angle || 0) * Math.PI / 180;
    /* 看出去的方向:第 0 格面向 +Y,角度往 -X 轉(和 Blender 一致) */
    const dx = -Math.sin(a), dy = Math.cos(a);
    const c = f.cam;
    const vx = x - c[0], vy = y - c[1];
    const len = Math.hypot(vx, vy) || 1;
    // 視野 70 度,留一點邊 —— 剛好在邊緣的東西還是要畫出一半
    return (vx * dx + vy * dy) / len < Math.cos(Math.PI / 180 * 62);
  },

  /* 轉到第 i 格。**會繞回來** —— 站在房間裡轉頭本來就轉得完一圈,
     轉到最後一格卻停住的話,學生會以為卡住了。 */
  show(i) {
    const n = this.frames().length;
    i = ((i % n) + n) % n;
    if (i === this.frame) return;
    this.frame = i;
    this.syncBg();
    this.place();
    this.preload();
    if (this.onFrame) this.onFrame(i);
  },

  /* 哪幾張要顯示、哪幾張要先載進來。
     繞一圈的鄰居是用餘數算的,不是 i±1 —— 不然轉過第 0 格的時候
     會有一瞬間是空白的。 */
  syncBg() {
    if (!this.el) return;
    const n = this.frames().length;
    const near = k => {
      const d = Math.abs(k - this.frame);
      return Math.min(d, n - d) <= 1;
    };
    this.el.querySelectorAll('.room-bg').forEach(img => {
      const k = Number(img.dataset.i);
      if (near(k) && !img.getAttribute('src') && img.dataset.src) {
        img.src = img.dataset.src;
      }
      img.classList.toggle('on', k === this.frame);
    });
  },

  /* 上下看。範圍是 -1 ~ +1,超過就停住 ——
     圖只算了那麼高,再往上就是圖的外面了。 */
  setPan(v) {
    const p = Math.max(-1, Math.min(1, v));
    if (p === this.pan) return;
    this.pan = p;
    this.place();
    if (this.onFrame) this.onFrame(this.frame);
  },

  /* ---------- 操作 ---------- */
  wire() {
    const el = this.el;

    /* 用 pointer 事件,滑鼠和觸控同一套 ——
       教室裡有觸控筆電,分兩套寫一定會有一邊忘記測。 */
    const down = e => {
      if (e.target.closest('.room-spot')) return;      // 腳印自己會處理
      const item = this.editing && e.target.closest('.room-item');
      if (item) {
        // 搬家具
        this._drag = { kind: 'item', el: item, idx: Number(item.dataset.idx) };
        item.classList.add('is-moving');
      } else if (e.target.closest('.room-pet') && !this.editing) {
        return;                                   // 點守護獸是逗牠
      } else {
        this._drag = { kind: 'turn', x: e.clientX, y: e.clientY,
                       from: this.frame, pan: this.pan };
      }
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-drag');
    };

    const move = e => {
      if (!this._drag) return;
      if (this._drag.kind === 'turn') {
        /* 原地環顧:左右轉一圈,上下在算得出來的範圍內滑動。
           拖過整個寬度 = 轉半圈(180 度)。拖一次就轉完一整圈太敏感,
           小朋友會整個轉過頭找不到自己的守護獸。 */
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        const d = (e.clientX - this._drag.x) / w;
        if (Math.hypot(e.clientX - this._drag.x, e.clientY - this._drag.y) > 6) {
          this._drag.moved = true;
        }
        this.show(Math.round(this._drag.from - d * (this.frames().length / 2)));
        /* 上下:畫面跟著手指走(往下拖 = 看上面),和看地圖一樣。
           拖過整個高度 = 從最低看到最高。 */
        this.setPan(this._drag.pan + (e.clientY - this._drag.y) / h * 2);
        return;
      }
      // 把滑鼠的位置換回地板座標 —— 這就是單應矩陣的反矩陣在做的事。
      // 位置要先扣掉圖在容器裡的位移,不然拖起來會整個偏掉。
      const p = this.floorAt(e);
      if (!p) return;
      const cur = this.placed[this._drag.idx];
      if (cur) { cur.x = p.x; cur.y = p.y; this.place(); }
    };

    const up = e => {
      if (!this._drag) return;
      if (this._drag.kind === 'item') {
        this._drag.el.classList.remove('is-moving');
        if (this.onChange) this.onChange(this.placed);
      } else if (!this._drag.moved && !this.editing) {
        /* 點一下(沒有拖)= 叫守護獸走過去。
           拖曳是環顧,所以要先確定手指幾乎沒動才算是「點」。 */
        const p = this.floorAt(e, true);
        if (p) this.petGo(p.x, p.y);
      }
      this._drag = null;
      el.classList.remove('is-drag');
      try { el.releasePointerCapture(e.pointerId); } catch (err) { /* 已經放開了 */ }
    };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    // 左右鍵也能轉。有些孩子用鍵盤比較順,而且這是無障礙的基本。
    el.tabIndex = 0;
    el.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { this.show(this.frame - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { this.show(this.frame + 1); e.preventDefault(); }
      if (e.key === 'ArrowUp') { this.setPan(this.pan + 0.25); e.preventDefault(); }
      if (e.key === 'ArrowDown') { this.setPan(this.pan - 0.25); e.preventDefault(); }
    });

    el.querySelectorAll('.room-spot').forEach(b => {
      b.addEventListener('click', e => {
        e.stopPropagation();
        this.go(Number(b.dataset.k));
      });
    });

    /* WASD 走守護獸。掛在 window 上(只掛一次):孩子按下去之前
       不會先去點房間讓它拿到焦點。打字的地方不攔。 */
    if (!this._onKey) {
      const map = { w: 'f', s: 'b', a: 'l', d: 'r' };
      const typing = t => t && t.closest
        && t.closest('input, textarea, select, [contenteditable="true"], .pc-back');
      this._onKey = e => {
        const k = map[(e.key || '').toLowerCase()];
        if (!k || !this.el || !this.el.isConnected || this.editing) return;
        if (e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
        this.keys[k] = e.type === 'keydown';
        e.preventDefault();
        if (e.type === 'keydown') { this.petTo = null; this.loop(); }
      };
      window.addEventListener('keydown', this._onKey);
      window.addEventListener('keyup', this._onKey);
      // 視窗失去焦點時 keyup 收不到,不清掉的話牠會一直走下去
      window.addEventListener('blur', () => { this.keys = {}; });
    }

    /* 視窗大小一變,圖蓋滿容器的倍率就變了 —— 家具不跟著重算的話
       會整排偏掉,看起來像浮在地板上面。 */
    if (!this._onResize) {
      this._onResize = () => { if (this.el && this.el.isConnected) this.place(); };
      window.addEventListener('resize', this._onResize);
    }

    const pet = document.getElementById('roomPet');
    if (pet) {
      pet.addEventListener('pointerdown', e => {
        if (this.editing) return;
        e.stopPropagation();
        this.poke();
      });
    }
  },

  /* 滑鼠/手指的位置 → 地板座標。
     位置要先扣掉圖在容器裡的位移,不然拖起來會整個偏掉。
     forPet:點在地平線上面(牆、天花板)的話不算 —— 反矩陣對那些點
     照樣算得出座標,但那是鏡頭後面的鏡像點,守護獸會往背後跑。 */
  floorAt(e, forPet) {
    const r = this.el.getBoundingClientRect();
    const b = this.box();
    const f = this.cur();
    const sx = (e.clientX - r.left - b.left) / b.w;
    const sy = (e.clientY - r.top - b.top) / b.h;
    const raw = this.toFloor(f, sx, sy);
    if (!forPet) return this.clampFloor(raw);
    const H = f.H;
    if (H[2][0] * raw.x + H[2][1] * raw.y + H[2][2] <= 0) return null;
    if (this.behind(f, raw.x, raw.y)) return null;
    return this.clampPet(raw);
  },

  /* ---------- 守護獸走動 ---------- */
  SPEED: 1.6,          // 公尺/秒。小朋友的守護獸,跑太快會像在滑
  keys: {},
  petTo: null,
  _raf: 0,

  petGo(x, y) {
    this.petTo = this.clampPet({ x, y });
    this.loop();
  },

  loop() {
    if (this._raf || typeof requestAnimationFrame === 'undefined') return;
    let last = 0;
    const tick = t => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60;
      last = t;
      const going = this.step(dt);
      const pet = document.getElementById('roomPet');
      if (pet) pet.classList.toggle('is-walking', going);
      this._raf = going ? requestAnimationFrame(tick) : 0;
    };
    this._raf = requestAnimationFrame(tick);
  },

  /* 走一小步。回傳還要不要繼續走。拆出來是為了測試可以不靠時間直接推 */
  step(dt) {
    if (!this.meta || !this.el || !this.el.isConnected) { this.keys = {}; this.petTo = null; return false; }
    const k = this.keys;
    const p = this.petSpot;
    let vx = 0, vy = 0;
    const fb = (k.f ? 1 : 0) - (k.b ? 1 : 0);
    const lr = (k.r ? 1 : 0) - (k.l ? 1 : 0);
    if (fb || lr) {
      /* 以畫面為準:往前 = 鏡頭看出去的方向,右 = 畫面的右邊 */
      const a = (this.cur().angle || 0) * Math.PI / 180;
      vx = -Math.sin(a) * fb + Math.cos(a) * lr;
      vy = Math.cos(a) * fb + Math.sin(a) * lr;
    } else if (this.petTo) {
      vx = this.petTo.x - p.x;
      vy = this.petTo.y - p.y;
      if (Math.hypot(vx, vy) < 0.02) { this.petTo = null; return false; }
    } else {
      return false;
    }
    const len = Math.hypot(vx, vy);
    const go = Math.min(len, this.SPEED * dt);
    const next = this.clampPet({ x: p.x + vx / len * go, y: p.y + vy / len * go });
    /* 撞到牆或鏡頭邊上就停 —— 不然按著 W 會一直原地踏步 */
    if (Math.hypot(next.x - p.x, next.y - p.y) < 1e-4) { this.petTo = null; return !!(fb || lr); }
    this.petSpot = next;
    this.place();
    if (fb || lr) this.follow();
    this.keepPetInView();
    return true;
  },

  /* 守護獸的腳要在畫面裡。走近的時候鏡頭自動往下看(只往下,不往上拉 ——
     學生自己抬頭看天花板的時候不要被拉回來)。 */
  keepPetInView() {
    const b = this.box();
    const f = this.cur();
    if (!b || !b.slack || !this.el) return;
    if (this.behind(f, this.petSpot.x, this.petSpot.y)) return;
    const ch = this.el.clientHeight || 1;
    const s = this.toScreen(f, this.petSpot.x, this.petSpot.y);
    const want = (ch * 0.94 - (ch - b.h) / 2 - s.y * b.h) / b.slack;
    if (want < this.pan) this.setPan(Math.max(-1, want));
  },

  /* 守護獸走到畫面邊緣時鏡頭跟著轉一格。
     點地板的那一種不必:點得到的地方本來就在畫面裡。 */
  follow() {
    const f = this.cur();
    const b = this.box();
    if (!b || !this.el) return;
    const w = this.el.clientWidth || 1;
    const x = b.left + this.toScreen(f, this.petSpot.x, this.petSpot.y).x * b.w;
    if (this.behind(f, this.petSpot.x, this.petSpot.y)) return;
    if (x < w * 0.15) this.show(this.frame - 1);
    else if (x > w * 0.85) this.show(this.frame + 1);
  },

  /* ---------- 學生走到另一個站點 ----------
     方向不變(同一格角度),只換站點。所有站點用同一組角度算,
     所以「轉到第 i 格」在每一個站點都是同一個方向。 */
  go(k) {
    const st = this.meta && this.meta.stations[k];
    if (!st || k === this.station) return false;
    const el = this.el;
    const f = this.cur();
    /* 舊的那張圖往腳印的方向放大、淡掉 —— 看起來是走進去,
       不是瞬間換一張圖。新的那張在底下已經換好了。 */
    const old = el && el.querySelector('.room-bg.on');
    if (old && !(window.matchMedia
                 && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      const b = this.box();
      const s = this.toScreen(f, st.x, st.y);
      const ghost = old.cloneNode();
      ghost.classList.add('room-bg-leave');
      ghost.removeAttribute('data-i');
      ghost.style.transformOrigin = (s.x * b.w) + 'px ' + (s.y * b.h) + 'px';
      el.insertBefore(ghost, el.querySelector('.room-stage'));
      ghost.addEventListener('animationend', () => ghost.remove());
      setTimeout(() => ghost.remove(), 900);      // 保險:動畫沒跑的時候
    }
    this.station = k;
    if (el) {
      el.querySelectorAll('.room-bg').forEach(img => {
        const i = Number(img.dataset.i);
        img.removeAttribute('src');
        img.dataset.src = this.shellSrc(this.style, i);
      });
    }
    this.syncBg();
    /* 守護獸剛好站在新的站點上的話,牠要讓開 ——
       往前走到看得到的地方,而不是大到蓋滿整個畫面。 */
    const pet = this.petSpot;
    if (Math.hypot(pet.x - st.x, pet.y - st.y) < this.PET_R + 0.05) {
      this.petSpot = this.clampPet(pet);
      const a = (this.cur().angle || 0) * Math.PI / 180;
      this.petGo(st.x - Math.sin(a) * 2.6, st.y + Math.cos(a) * 2.6);
    }
    this.place();
    this.keepPetInView();
    this.preload();
    if (this.onFrame) this.onFrame(this.frame);
    return true;
  },

  /* 其他站點同一個方向的那一張先載起來,點腳印的時候才不會先空白一下 */
  preload() {
    if (!this.meta || this.meta.flat || typeof Image === 'undefined') return;
    this.meta.stations.forEach((st, k) => {
      if (k === this.station) return;
      const im = new Image();
      im.src = this.shellSrc(this.style, this.frame, k);
    });
  },

  /* 逗牠。動畫跑完要把 class 拿掉,不然第二次點不會再播。 */
  poke() {
    const pet = document.getElementById('roomPet');
    if (!pet || pet.classList.contains('is-happy')) return;
    pet.classList.add('is-happy');
    setTimeout(() => pet.classList.remove('is-happy'), 900);
  },

  /* ---------- 家具 ---------- */

  /* 擺一件新的。放在**現在看著的那個方向**,學生再自己拖 ——
     固定放在同一個地方的話,轉到別面牆再買一件,它會出現在背後,
     學生會以為沒買到。 */
  add(id) {
    if (!this.itemById(id)) return false;
    if (this.placed.some(p => p.id === id)) return false;   // 一樣的只有一件
    const f = this.cur();
    const a = (f.angle || 0) * Math.PI / 180;
    const r = 1.9;
    this.placed.push(Object.assign({ id },
      this.clampFloor({ x: f.cam[0] - Math.sin(a) * r, y: f.cam[1] + Math.cos(a) * r })));
    if (this.onChange) this.onChange(this.placed);
    return true;
  },

  remove(id) {
    const i = this.placed.findIndex(p => p.id === id);
    if (i < 0) return false;
    this.placed.splice(i, 1);
    if (this.onChange) this.onChange(this.placed);
    return true;
  },

  /* 從存起來的資料還原。擋掉不存在的家具與壞掉的座標 ——
     型錄改過、或資料被改過的時候,不要讓房間整個畫不出來。 */
  setPlaced(list) {
    this.placed = (list || [])
      .filter(p => p && this.itemById(p.id))
      .map(p => Object.assign({ id: p.id },
        this.clampFloor({ x: Number(p.x) || 0, y: Number(p.y) || 0 })))
      .slice(0, 12);
    return this.placed;
  },

  setEditing(on) {
    this.editing = !!on;
    if (this.el) this.el.classList.toggle('is-editing', this.editing);
    const hint = this.el && this.el.querySelector('.room-hint');
    if (hint) hint.textContent = this.hint();
    if (this.el) this.place();      // 腳印在擺設模式下要收起來
  }
};
