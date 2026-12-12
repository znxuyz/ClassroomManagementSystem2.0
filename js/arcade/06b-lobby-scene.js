/* ============================================
   遊戲大廳 · 主畫面背後那一座地城(3D 環景,自己慢慢轉)
   ────────────────────────────────────────────
   一座圓形的地下大廳:中間是往下延伸的塔井(螺旋階梯一路往下,
   底下發光),守護神獸浮在井口上;四周八根柱子掛著火把,
   這個流派的符文在半空中繞圈。鏡頭繞著大廳一直轉。

   · 色調跟著塔的層數走(和遊戲裡同一組 ArcGame.BANDS),
     地上的符文陣與浮空的符文跟著左下角選的流派換。
   · renderer 和遊戲共用一個(ArcGame.ensureRenderer)。
     進遊戲前 stop(),回大廳時學生端重畫會再 mount()。
   · 容器被重畫換掉、或離開這一頁,迴圈就自己停(和房間同一招)。
   · 這台電腦量過很慢(PetRoom.savedLow)就少點燈、少點粒子。
============================================ */

const ArcLobbyScene = {
  R: 16,          // 大廳半徑
  PIT: 3.3,       // 塔井半徑
  el: null,
  _raf: 0,
  _key: '',

  available() {
    return typeof PetRoom !== 'undefined' && PetRoom.webgl && PetRoom.webgl();
  },

  /* o: { floor, school, guardSrc } */
  async mount(el, o) {
    if (!el || !this.available()) return;
    this.el = el;
    this.opt = o;
    if (!(await PetRoom.loadThree())) return;
    if (this.el !== el || !el.isConnected) return;   // 讀 three.js 的時候已經換頁了
    if (ArcGame.running) return;
    const T = THREE, r = ArcGame.ensureRenderer();
    this.low = !!(PetRoom.savedLow && PetRoom.savedLow());
    r.shadowMap.enabled = false;
    r.setPixelRatio(this.low ? 1 : Math.min(1.5, window.devicePixelRatio || 1));
    r.domElement.className = 'arc-home-canvas';
    el.insertBefore(r.domElement, el.firstChild);
    if (!this.scene) this.build();
    this.setLook(o);
    this.resize();
    if (!this._onResize) {
      this._onResize = () => this.resize();
      window.addEventListener('resize', this._onResize);
    }
    this.start();
  },

  stop() {
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    const r = ArcGame.renderer;
    if (r && this.el && r.domElement.parentNode === this.el) this.el.removeChild(r.domElement);
    this.el = null;
  },

  resize() {
    if (!this.el || !this.camera) return;
    const w = Math.max(1, this.el.clientWidth), h = Math.max(1, this.el.clientHeight);
    ArcGame.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    /* 直的畫面(手機)鏡頭拉遠一點,不然只看得到井口 */
    this.camera.fov = w / h < 1 ? 62 : 50;
    this.camera.updateProjectionMatrix();
  },

  start() {
    if (this._raf) return;
    const slow = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = 0;
    const tick = t => {
      if (!this.el || !this.el.isConnected || ArcGame.running) { this._raf = 0; return; }
      this._raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.1, (t - last) / 1000) : 1 / 60;
      last = t;
      this.step(dt * (slow ? 0.25 : 1), t / 1000);
      ArcGame.renderer.render(this.scene, this.camera);
    };
    this._raf = requestAnimationFrame(tick);
  },

  /* ---------- 蓋場景(只蓋一次) ---------- */
  build() {
    const T = THREE, R = this.R, P = this.PIT;
    const s = this.scene = new T.Scene();
    s.background = new T.Color(0x07060c);
    s.fog = new T.FogExp2(0x07060c, 0.045);
    this.camera = new T.PerspectiveCamera(50, 1, 0.1, 80);
    this.ang = 0.6;
    this.hemi = new T.HemisphereLight(0xc8d0ff, 0x2a2030, 0.8);
    s.add(this.hemi);

    /* 牆:一整圈石磚,八道拱門(畫在貼圖上) */
    const wall = new T.Mesh(new T.CylinderGeometry(R, R, 11, 64, 1, true),
      new T.MeshStandardMaterial({ map: this.wallTex(), side: T.BackSide, roughness: 0.95 }));
    wall.position.y = 5.5;
    s.add(wall);
    this.wallMat = wall.material;

    /* 地板(中間挖一個井) */
    this.floorMat = new T.MeshStandardMaterial({ roughness: 0.92 });
    const floor = new T.Mesh(new T.RingGeometry(P, R, 72, 4), this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    s.add(floor);

    /* 塔井:往下的筒壁 + 一圈一圈往下的螺旋階梯 + 底下的光 */
    const shaft = new T.Mesh(new T.CylinderGeometry(P, P, 22, 40, 1, true),
      new T.MeshStandardMaterial({ map: this.wallTex(true), side: T.BackSide, roughness: 1 }));
    shaft.position.y = -11;
    s.add(shaft);
    this.stepMat = new T.MeshStandardMaterial({ color: 0x4a4460, roughness: 0.9, flatShading: true });
    const stepGeo = new T.BoxGeometry(1.25, 0.18, 0.62);
    for (let i = 0; i < 64; i++) {
      const a = i * 0.42, y = -0.35 - i * 0.3;
      const m = new T.Mesh(stepGeo, this.stepMat);
      m.position.set(Math.sin(a) * (P - 0.62), y, Math.cos(a) * (P - 0.62));
      m.rotation.y = a;
      s.add(m);
    }
    this.pitGlow = new T.Mesh(new T.CircleGeometry(P, 40),
      new T.MeshBasicMaterial({ color: 0x9b8cff, transparent: true, opacity: 0.85 }));
    this.pitGlow.rotation.x = -Math.PI / 2;
    this.pitGlow.position.y = -19;
    s.add(this.pitGlow);
    this.rim = new T.Mesh(new T.TorusGeometry(P + 0.05, 0.09, 8, 64),
      new T.MeshBasicMaterial({ color: 0x9b8cff }));
    this.rim.rotation.x = Math.PI / 2;
    this.rim.position.y = 0.04;
    s.add(this.rim);
    this.pitLight = new T.PointLight(0x9b8cff, 2.2, 14, 1.6);
    this.pitLight.position.set(0, -1.2, 0);
    s.add(this.pitLight);

    /* 柱子與火把 */
    this.torches = [];
    const pillarMat = new T.MeshStandardMaterial({ color: 0x2b2740, roughness: 0.85, flatShading: true });
    this.pillarMat = pillarMat;
    const flameMat = ArcGame.glowMat(0xffa64a, 0.95);
    const nLights = this.low ? 2 : 4;
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) / 8 * Math.PI * 2, rr = R - 1.6;
      const x = Math.sin(a) * rr, z = Math.cos(a) * rr;
      const col = new T.Mesh(new T.CylinderGeometry(0.62, 0.8, 11, 8), pillarMat);
      col.position.set(x, 5.5, z);
      s.add(col);
      const base = new T.Mesh(new T.BoxGeometry(2, 0.5, 2), pillarMat);
      base.position.set(x, 0.25, z);
      base.rotation.y = a;
      s.add(base);
      /* 火把掛在柱子朝大廳中間那一面 */
      const tx = Math.sin(a) * (rr - 0.85), tz = Math.cos(a) * (rr - 0.85);
      const fl = new T.Sprite(flameMat);
      fl.position.set(tx, 3.3, tz);
      fl.scale.set(0.9, 1.3, 1);
      s.add(fl);
      const core = new T.Sprite(ArcGame.glowMat(0xfff0c0, 1));
      core.position.set(tx, 3.2, tz);
      core.scale.set(0.35, 0.5, 1);
      s.add(core);
      const t = { fl, core, seed: i * 1.7 };
      if (i % (8 / nLights) === 0) {
        t.light = new T.PointLight(0xff9a4a, 2.4, 14, 1.4);
        t.light.position.set(tx, 3.4, tz);
        s.add(t.light);
      }
      this.torches.push(t);
    }

    /* 井口上的守護神獸(一張一直面向鏡頭的圖)+ 腳下的光 */
    this.aura = new T.Sprite(ArcGame.glowMat(0x9b8cff, 0.55));
    this.aura.scale.set(5.5, 5.5, 1);
    this.aura.position.set(0, 2.1, 0);
    s.add(this.aura);
    this.pet = new T.Sprite(new T.SpriteMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    this.pet.position.set(0, 2.2, 0);
    s.add(this.pet);

    /* 浮空的符文(跟著流派換字) */
    this.glyphs = [];
    for (let i = 0; i < 12; i++) {
      const g = new T.Sprite(new T.SpriteMaterial({ color: 0x9b8cff, transparent: true, opacity: 0.85,
        depthWrite: false, blending: T.AdditiveBlending }));
      g.scale.set(0.7, 0.7, 1);
      /* 繞著守護神獸轉,不要飛到鏡頭前面變成一大片 */
      g.userData = { a: i / 12 * Math.PI * 2, r: 4.2 + (i % 3) * 0.6, y: 1.2 + (i % 4) * 0.8, sp: 0.12 + (i % 5) * 0.03 };
      s.add(g);
      this.glyphs.push(g);
    }

    /* 灰塵與從井裡往上飄的光點 */
    const n = this.low ? 70 : 220;
    const arr = new Float32Array(n * 3);
    this._motes = [];
    for (let i = 0; i < n; i++) {
      const up = i % 3 === 0;
      const a = Math.random() * Math.PI * 2;
      const rr = up ? Math.random() * P * 0.9 : P + Math.random() * (R - P - 1);
      const m = { a, r: rr, y: up ? -6 + Math.random() * 12 : Math.random() * 8, up, sp: 0.3 + Math.random() * 0.8 };
      this._motes.push(m);
    }
    this.moteGeo = new T.BufferGeometry();
    this.moteGeo.setAttribute('position', new T.BufferAttribute(arr, 3));
    this.motes = new T.Points(this.moteGeo, new T.PointsMaterial({ color: 0x9b8cff, size: 0.22,
      map: ArcGame.shared().glowTex,
      transparent: true, opacity: 0.75, depthWrite: false, blending: T.AdditiveBlending }));
    s.add(this.motes);
  },

  /* 石磚牆的貼圖。shaft = 井裡那一圈(更暗,沒有拱門) */
  wallTex(shaft) {
    const T = THREE, c = document.createElement('canvas');
    c.width = 1024; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = shaft ? '#1c1828' : '#2e2840';
    g.fillRect(0, 0, c.width, c.height);
    const bw = 64, bh = 28;
    for (let y = 0, row = 0; y < c.height; y += bh, row++) {
      for (let x = row % 2 ? -bw / 2 : 0; x < c.width; x += bw) {
        const v = ((x * 7 + y * 13) % 23) / 23;
        g.fillStyle = `rgba(255,255,255,${0.04 + v * 0.08})`;
        g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
      }
    }
    if (!shaft) {
      /* 八道拱門:黑的門洞 + 一圈淡淡的門框 */
      for (let i = 0; i < 8; i++) {
        const cx = (i + 0.5) / 8 * c.width + c.width / 16, w = 70, top = 70;
        g.fillStyle = '#05040a';
        g.beginPath();
        g.moveTo(cx - w / 2, c.height);
        g.lineTo(cx - w / 2, top + w / 2);
        g.arc(cx, top + w / 2, w / 2, Math.PI, 0);
        g.lineTo(cx + w / 2, c.height);
        g.fill();
        g.strokeStyle = 'rgba(255,255,255,.12)';
        g.lineWidth = 6;
        g.stroke();
      }
    }
    const t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    t.wrapS = T.RepeatWrapping;
    if (shaft) { t.wrapT = T.RepeatWrapping; t.repeat.set(1, 4); }
    return t;
  },

  /* 地上的符文陣:石板 + 兩圈光 + 這個流派的字 */
  floorTex(band, school) {
    const T = THREE, c = document.createElement('canvas');
    c.width = c.height = 1024;
    const g = c.getContext('2d'), hex = n => '#' + n.toString(16).padStart(6, '0');
    const cx = 512, cy = 512, px = 512 / this.R;      // 一公尺幾個像素
    g.fillStyle = hex(band.floor);
    g.fillRect(0, 0, c.width, c.height);
    /* 一圈一圈的石板 */
    for (let ring = 0; ring < 9; ring++) {
      const r0 = (this.PIT + ring * 1.45) * px, r1 = r0 + 1.45 * px;
      const n = 10 + ring * 5;
      for (let k = 0; k < n; k++) {
        const a0 = (k + (ring % 2) * 0.5) / n * Math.PI * 2, a1 = a0 + Math.PI * 2 / n;
        g.beginPath();
        g.arc(cx, cy, r1 - 3, a0 + 0.01, a1 - 0.01);
        g.arc(cx, cy, r0 + 3, a1 - 0.01, a0 + 0.01, true);
        g.closePath();
        g.fillStyle = `rgba(0,0,0,${0.12 + ((k * 7 + ring * 3) % 9) / 40})`;
        g.fill();
      }
    }
    g.strokeStyle = hex(band.glow);
    g.lineWidth = 5;
    g.globalAlpha = 0.55;
    [this.PIT + 0.5, this.PIT + 2.6].forEach(r => { g.beginPath(); g.arc(cx, cy, r * px, 0, Math.PI * 2); g.stroke(); });
    g.globalAlpha = 0.8;
    g.fillStyle = hex(band.glow);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const cards = arcDeck(school).cards;
    cards.forEach((card, i) => {
      const a = i / cards.length * Math.PI * 2, r = (this.PIT + 1.55) * px;
      const ch = card.glyph.replace('︎', '');
      g.font = (ch.length > 1 ? 26 : 40) + 'px serif';
      g.save();
      g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      g.rotate(a + Math.PI / 2);
      g.fillText(ch, 0, 0);
      g.restore();
    });
    g.globalAlpha = 1;
    const t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  },

  /* 換層數色調、換流派、換守護獸圖。同一組就什麼都不做 */
  setLook(o) {
    const T = THREE;
    const band = ArcGame.BANDS[Math.floor(((o.floor || 1) - 1) / 10) % ArcGame.BANDS.length];
    const key = band.glow + '/' + o.school;
    if (key !== this._key) {
      this._key = key;
      if (this.floorMat.map) this.floorMat.map.dispose();
      this.floorMat.map = this.floorTex(band, o.school);
      this.floorMat.needsUpdate = true;
      const glow = new T.Color(band.glow);
      [this.pitGlow.material, this.rim.material, this.motes.material, this.aura.material].forEach(m => m.color.copy(glow));
      this.pitLight.color.copy(glow);
      this.pillarMat.color.set(band.wall);
      this.stepMat.color.set(band.wall).offsetHSL(0, 0, 0.08);
      const cards = arcDeck(o.school).cards;
      this.glyphs.forEach((g, i) => {
        g.material.map = ArcGame.glyphTex(cards[i % cards.length].glyph.replace('︎', ''));
        g.material.color.copy(glow);
        g.material.needsUpdate = true;
      });
    }
    if (o.guardSrc && o.guardSrc !== this._petSrc) {
      this._petSrc = o.guardSrc;
      new T.TextureLoader().load(o.guardSrc, tex => {
        if (this._petSrc !== o.guardSrc) { tex.dispose(); return; }
        tex.encoding = T.sRGBEncoding;
        const old = this.pet.material.map;
        this.pet.material.map = tex;
        this.pet.material.opacity = 1;
        this.pet.material.needsUpdate = true;
        if (old) old.dispose();
        const img = tex.image, h = 3.4;
        this.pet.scale.set(h * (img.width / img.height || 1), h, 1);
      }, undefined, () => {});
    }
  },

  /* ---------- 每一幀 ---------- */
  step(dt, t) {
    /* 鏡頭繞著大廳轉一圈約 100 秒,高度輕輕上下 */
    this.ang += dt * 0.062;
    const rr = 10.2, y = 5 + Math.sin(t * 0.21) * 0.6;
    this.camera.position.set(Math.sin(this.ang) * rr, y, Math.cos(this.ang) * rr);
    this.camera.lookAt(0, 2.6, 0);
    /* 火把閃爍 */
    this.torches.forEach(o => {
      const f = 0.85 + Math.sin(t * 9 + o.seed) * 0.08 + Math.sin(t * 23 + o.seed * 3) * 0.06;
      o.fl.scale.set(0.9 * f, 1.3 * f, 1);
      o.core.scale.set(0.35 * f, 0.5 * f, 1);
      if (o.light) o.light.intensity = 2.4 * f;
    });
    /* 守護神獸在井口上浮著 */
    this.pet.position.y = 2.25 + Math.sin(t * 1.4) * 0.18;
    this.aura.material.opacity = 0.45 + Math.sin(t * 1.4) * 0.1;
    this.pitLight.intensity = 2 + Math.sin(t * 0.9) * 0.4;
    /* 符文繞圈 */
    this.glyphs.forEach(g => {
      const u = g.userData;
      u.a += dt * u.sp;
      g.position.set(Math.sin(u.a) * u.r, u.y + Math.sin(t * 0.8 + u.a * 3) * 0.3, Math.cos(u.a) * u.r);
      g.material.opacity = 0.5 + Math.sin(t * 1.3 + u.a * 5) * 0.25;
    });
    /* 灰塵慢慢飄,井裡的光點往上升,升出井口就回到底下 */
    const pos = this.moteGeo.attributes.position.array;
    this._motes.forEach((m, i) => {
      if (m.up) { m.y += dt * m.sp * 1.6; if (m.y > 7) m.y = -8; }
      else { m.a += dt * 0.02 * m.sp; m.y += Math.sin(t * 0.5 + i) * dt * 0.08; }
      pos[i * 3] = Math.sin(m.a) * m.r;
      pos[i * 3 + 1] = m.y;
      pos[i * 3 + 2] = Math.cos(m.a) * m.r;
    });
    this.moteGeo.attributes.position.needsUpdate = true;
  }
};
