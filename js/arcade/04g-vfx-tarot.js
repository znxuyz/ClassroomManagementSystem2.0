/* ============================================
   秘儀地城 · 大阿爾克納(塔羅)的特效
   ────────────────────────────────────────────
   調性:優雅的占卜 —— 紫、金、粉。每一招出手,頭上都會有一張牌
   「翻開」;打中時飄出牌的碎片與星光;招式本身是牌從空中落下、
   旋轉成圈、化成星塵。
============================================ */

(() => {
  const V = ArcVfx;
  const rand = (a, b) => a + Math.random() * (b - a);
  const PURPLE = 0xa98cff, GOLD = 0xf2c85a, PINK = 0xff8ac0, SKY = 0x7fd8ff, RED = 0xff5a6a;

  /* 牌面:深紫底、金框、中間是羅馬數字 */
  const cardTex = glyph => V.paint('tarot:' + glyph, 128, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#2a1d52'); gr.addColorStop(1, '#120c2a');
    const r = 12;
    const path = (x, y, ww, hh, rr) => { g.beginPath(); g.moveTo(x + rr, y); g.arcTo(x + ww, y, x + ww, y + hh, rr); g.arcTo(x + ww, y + hh, x, y + hh, rr); g.arcTo(x, y + hh, x, y, rr); g.arcTo(x, y, x + ww, y, rr); g.closePath(); };
    path(3, 3, w - 6, h - 6, r); g.fillStyle = gr; g.fill();
    g.lineWidth = 5; g.strokeStyle = '#f2c85a'; g.stroke();
    path(12, 12, w - 24, h - 24, 6); g.lineWidth = 1.5; g.stroke();
    g.fillStyle = '#f2c85a';
    [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]].forEach(([x, y]) => {
      g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? 2 : 6; g.lineTo(x + Math.sin(a) * rr, y - Math.cos(a) * rr); } g.fill();
    });
    g.beginPath(); g.arc(w / 2, h / 2 - 8, 30, 0, Math.PI * 2); g.strokeStyle = 'rgba(242,200,90,.5)'; g.lineWidth = 2; g.stroke();
    g.font = `bold ${glyph.length > 3 ? 26 : 38}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#f2c85a'; g.shadowBlur = 10;
    g.fillText(glyph, w / 2, h / 2 - 8);
    g.shadowBlur = 0;
    g.font = '14px serif'; g.fillText('✦', w / 2, h - 34);
  });

  /* 一張牌:翻開 → 浮著 → 化成星塵。o: y size life color rise tx tz(飛向哪) spin */
  const card = (x, z, glyph, o) => {
    o = o || {};
    const size = o.size || 1, life = o.life || 0.9, y0 = o.y == null ? 2.4 : o.y;
    const color = o.color || GOLD;
    V.flash(x, y0, z, color, 2.6 * size, 0.35);
    return V.sprite(cardTex(glyph || '✶'), x, y0, z, { w: 0.8 * size, h: 1.2 * size, life, update: (k, dt, s, it) => {
      const flip = Math.min(1, k / 0.22);
      s.scale.x = 0.8 * size * Math.max(0.05, Math.abs(Math.cos((1 - flip) * Math.PI / 2 + (o.spin ? k * o.spin : 0))));
      s.position.y = y0 + (o.rise == null ? 0.5 : o.rise) * k;
      if (o.tx != null) { s.position.x = x + (o.tx - x) * Math.pow(k, 2); s.position.z = z + (o.tz - z) * Math.pow(k, 2); s.position.y = y0 * (1 - k) + 0.6 * k; }
      it.mat.opacity = k < 0.75 ? 1 : (1 - k) / 0.25;
      if (!it._b && k > 0.75) {
        it._b = true;
        V.burst(s.position.x, s.position.y, s.position.z, { n: 14 * size, cell: 'star', color: 0xffffff, color1: color, speed: 2.5, size: 0.3, life: 0.6, drag: 2 });
      }
    } });
  };

  /* 繞著某一點轉的一圈牌(命運之輪、大招) */
  const cardRing = (x, z, n, r, o) => {
    o = o || {};
    const life = o.life || 1.2;
    const glyphs = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
    for (let i = 0; i < n; i++) {
      const a0 = i / n * Math.PI * 2;
      V.sprite(cardTex(glyphs[(i * 3) % 22]), x, 1.2, z, { w: 0.6, h: 0.9, life, update: (k, dt, s, it) => {
        const a = a0 + k * (o.turns || 2) * Math.PI;
        const rr = r * Math.min(1, k / 0.2) * (o.close ? 1 - Math.max(0, (k - 0.7) / 0.3) : 1);
        const p = o.track ? o.track() : { x, z };
        s.position.set(p.x + Math.sin(a) * rr, (o.y || 1.2) + Math.sin(k * 6 + i) * 0.15, p.z + Math.cos(a) * rr);
        s.scale.x = 0.6 * Math.abs(Math.cos(a * 0.5));
        it.mat.opacity = Math.min(1, k / 0.1) * (k > 0.85 ? (1 - k) / 0.15 : 1);
      } });
    }
  };

  /* 從天上掉下來的流星(t 秒後到 (x,z)) */
  const meteor = (x, z, t, color, size) => {
    const H = 9, ox = x - 3, vx = 3 / t, vy = -H / t;
    V.emit({ x: ox, y: H + 0.6, z, vx, vy, cell: 'flare', color: 0xffffff, size: 2.2 * size, life: t });
    V.emit({ x: ox, y: H + 0.6, z, vx, vy, cell: 'glow', color, size: 3.4 * size, life: t, alpha: 0.8 });
    for (let i = 1; i <= 10; i++) {
      const d = i * 0.12;
      V.emit({ x: ox - vx * d, y: H + 0.6 - vy * d, z, vx, vy, cell: 'star', color: 0xffffff, color1: color, size: (1.4 - i * 0.1) * size, life: t + d, alpha: 0.9 - i * 0.07 });
    }
  };
  const impact = (x, z, r, color) => {
    V.flash(x, 1, z, 0xffffff, 4 + r * 2, 0.3, 'flare');
    V.burst(x, 0.6, z, { n: 22 + r * 6, cell: 'star', color: 0xffffff, color1: color, speed: 4 + r * 2, up: 1.5, size: 0.45, life: 0.8, grav: -4, drag: 1 });
    V.burst(x, 0.5, z, { n: 10, cell: 'card', color: 0xffffff, color1: color, speed: 3 + r, up: 2, size: 0.45, life: 0.9, spin: 9, grav: -6, blend: 1 });
    V.decal(x, z, { tex: 'crack', r: r * 1.2, r0: r, color, life: 1.6, hold: true });
    V.light(x, z, color, 5, 0.6);
  };

  /* ═════════ 流派風格 ═════════ */
  V.THEMES.tarot = {
    cast(G, ctx, color) {
      const def = ctx.def || {};
      const deck = arcDeck('tarot');
      if (ctx.kind === 'combo') {
        (ctx.cards || []).forEach((id, i, a) => {
          const cd = deck.cards.find(c => c.id === id) || {};
          const off = (i - (a.length - 1) / 2) * 0.9;
          card(G.p.x + off, G.p.z, cd.glyph, { color, y: 2.4 + Math.abs(off) * -0.15, life: def.ult ? 1.2 : 0.9 });
        });
      } else card(G.p.x, G.p.z, def.glyph, { color });
    },
    hit(x, y, z, info) {
      if (Math.random() < 0.5) V.emit({ x, y, z, vx: rand(-2, 2), vy: rand(1.5, 3), vz: rand(-2, 2), cell: 'card', color: 0xffffff, color1: PURPLE, size: 0.35, life: 0.6, spin: 10, grav: -6, blend: 1 });
      V.emit({ x, y, z, cell: 'star', color: 0xffffff, color1: GOLD, size: 0.6, size1: 0.1, life: 0.35 });
    },
    trail(b) {
      V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-0.5, 0.5), vy: rand(0, 0.8), vz: rand(-0.5, 0.5), cell: 'star', color: 0xffffff, color1: PURPLE, size: 0.32, size1: 0.05, life: 0.5, spin: 3 });
    },
    zone(z) {
      const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
      V.emit({ x: z.x + Math.sin(a) * d, y: 0.1, z: z.z + Math.cos(a) * d, vy: 1, cell: Math.random() < 0.5 ? 'star' : 'petal', color: 0xffffff, color1: z.color, size: 0.3, life: 1, spin: 2, fadeIn: 0.2 });
    }
  };

  /* ═════════ 每一招 ═════════ */
  Object.assign(ArcVfxSkill, {
    /* 愚者:羽毛和星星在腳邊飛散,像一陣說不準的風 */
    tFool(G) {
      V.burst(G.p.x, 0.5, G.p.z, { n: 12, cell: 'feather', color: 0xffffff, color1: GOLD, speed: 3, up: 2, size: 0.45, life: 1, grav: -1.5, spin: 4, blend: 1, drag: 1 });
      V.burst(G.p.x, 0.5, G.p.z, { n: 14, cell: 'star', color: 0xffffff, color1: PURPLE, speed: 4, size: 0.3, life: 0.6 });
    },
    /* 魔術師:四元素在身邊轉一圈,射出的魔法球拖著自己元素的尾巴 */
    tMagician(G, c, m) {
      [0xff6a20, 0x7fd4ff, 0x9ab8ff, GOLD].forEach((col, i) => {
        const a = i / 4 * Math.PI * 2;
        V.emit({ x: G.p.x + Math.sin(a) * 1.2, y: 1, z: G.p.z + Math.cos(a) * 1.2, vx: Math.cos(a) * 3, vz: -Math.sin(a) * 3, cell: 'flare', color: 0xffffff, color1: col, size: 1, life: 0.4 });
      });
      m.bullets.forEach(b => {
        b.vfxEnd = b => { V.elemBurst(b.x, 0.8, b.z, b.elem, 1.6); V.burst(b.x, 0.8, b.z, { n: 6, cell: 'card', color: 0xffffff, color1: b.color, speed: 3, up: 1.5, size: 0.4, life: 0.7, spin: 9, grav: -6, blend: 1 }); V.light(b.x, b.z, b.color, 3, 0.3); };
      });
    },
    /* 女祭司:頭上浮出一彎月亮,藍色的薄紗從天上垂下 */
    tPriestess(G) {
      V.sprite(V.tex('glow'), G.p.x, 3, G.p.z, { add: true, color: 0x9ab8ff, w: 2.4, h: 2.4, life: 1.4, update: (k, dt, s, it) => { s.position.set(G.p.x, 3, G.p.z); it.mat.opacity = (1 - k) * 0.7; } });
      V.emit({ x: G.p.x, y: 3, z: G.p.z, cell: 'moon', color: 0xe8f0ff, color1: 0x9ab8ff, size: 1.6, life: 1.4, rot: -0.4 });
      V.aura({ life: 1.2, every: 0.03, fn: (x, z) => {
        const a = rand(0, 6.28), d = rand(0.6, 1.4);
        V.emit({ x: x + Math.sin(a) * d, y: 3, z: z + Math.cos(a) * d, vy: -2.6, cell: 'spark', stretch: true, color: 0xffffff, color1: 0x9ab8ff, size: 0.5, life: 0.9 });
      } });
    },
    /* 皇后:一株向日葵在面前綻放,金色花瓣往上捲 */
    tEmpress(G, c) {
      const p = { x: G.p.x + Math.sin(c.aim) * 1.6, z: G.p.z + Math.cos(c.aim) * 1.6 };
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        V.emit({ x: p.x, y: 0.9, z: p.z, vx: Math.sin(a) * 2.2, vy: 0.3, vz: Math.cos(a) * 2.2, cell: 'petal', color: 0xfff0a0, color1: 0xffb020, size: 0.55, life: 0.9, rot: -a, drag: 3, blend: 1 });
      }
      V.emit({ x: p.x, y: 0.9, z: p.z, cell: 'rose', color: 0x8a5a20, size: 0.7, life: 0.9, blend: 1 });
      V.pillar(p.x, p.z, { r: 0.6, h: 3, color: 0xb0f080, life: 0.8 });
    },
    /* 皇帝:權杖往地上一敲,方正的金色震波 */
    tEmperor(G, c) {
      const p = { x: G.p.x + Math.sin(c.aim) * 1.4, z: G.p.z + Math.cos(c.aim) * 1.4 };
      V.circle(p.x, p.z, { r: 2.2, color: GOLD, life: 0.8, reveal: 0.08, spin: 0 });
      V.decal(p.x, p.z, { tex: 'crack', r: 2.4, r0: 2, color: GOLD, life: 1.2, hold: true });
      V.burst(p.x, 0.2, p.z, { n: 10, cell: 'smoke', color: 0x6a5a48, speed: 3, flat: true, size: 1, size1: 2, life: 0.7, alpha: 0.5, blend: 1, drag: 2 });
      V.glyph(p.x, 1.8, p.z, 'IV', GOLD, { size: 1.2, life: 0.7 });
    },
    /* 教皇:目標腳下蓋上金色的定身印,四道光鍊把牠鎖住 */
    tHierophant(G, c) {
      const t = G.enemies.find(e => e.st.stun && e.st.stun.t > 1.4);
      if (!t) return;
      V.circle(t.x, t.z, { r: 1.2, color: 0xfff2a0, life: 1.5, spin: 1.5, track: () => t.hp > 0 ? t : null });
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * Math.PI * 2 + 0.785;
        V.zap(t.x + Math.sin(a) * 1.8, 2, t.z + Math.cos(a) * 1.8, t.x, 0.8, t.z, 0xfff2a0, { straight: true, w: 0.08, life: 1.2, quiet: true });
      }
      V.glyph(t.x, 2.2, t.z, 'V', 0xfff2a0, { size: 1, life: 1.5, rise: 0, track: () => t.hp > 0 ? t : null });
    },
    /* 戀人:射出一顆愛心,一路掉粉紅的小愛心 */
    tLovers(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-0.5, 0.5), vy: rand(0.5, 1.2), vz: rand(-0.5, 0.5), cell: 'heart', color: 0xffd0e8, color1: PINK, size: 0.35, life: 0.6, rot: 0 });
        b.vfxEnd = b => { V.burst(b.x, 0.9, b.z, { n: 12, cell: 'heart', color: 0xffd0e8, color1: PINK, speed: 3, up: 1.5, size: 0.45, life: 0.8, rot: 0 }); V.flash(b.x, 1, b.z, PINK, 3, 0.3); };
      });
    },
    /* 戰車:化成一道金色的衝鋒,車輪的火花往後噴 */
    tChariot(G, c, m) {
      V.streak(m.from.x, m.from.z, c.aim, 5, GOLD, { w: 1.4, life: 0.6 });
      V.aura({ life: 0.32, every: 0.016, fn: (x, z) => {
        for (const s of [-1, 1]) {
          const sx = x + Math.cos(c.aim) * 0.5 * s, sz = z - Math.sin(c.aim) * 0.5 * s;
          V.emit({ x: sx, y: 0.2, z: sz, vx: -Math.sin(c.aim) * 6 + rand(-1, 1), vy: rand(1, 3), vz: -Math.cos(c.aim) * 6 + rand(-1, 1), cell: 'spark', stretch: true, color: 0xffffff, color1: GOLD, size: 0.5, life: 0.3, grav: -8 });
        }
      } });
      V.soon({ t: 0.32, fn: () => V.shock(G.p.x, G.p.z, 1.8, GOLD) });
    },
    /* 正義:天秤的一劍,從天上直直刺在目標身上 */
    tJustice(G, c) {
      const t = G.inCone(c.aim, 10, 0.7) || G.nearest(G.p.x, G.p.z, 9);
      if (!t) return;
      V.pillar(t.x, t.z, { r: 0.45, h: 8, color: 0xfff2a0, life: 0.5 });
      V.glyph(t.x, 2.4, t.z, '⚖︎', 0xfff2a0, { size: 1.2, life: 0.8 });
      V.burst(t.x, 0.6, t.z, { n: 16, cell: 'star', color: 0xffffff, color1: 0xfff2a0, speed: 5, size: 0.35, life: 0.5 });
    },
    /* 隱士:一盞提燈的光,人化進紫色的霧裡 */
    tHermit(G) {
      V.burst(G.p.x, 0.6, G.p.z, { n: 14, cell: 'smoke', color: 0x6a5aa0, color1: 0x1a1030, speed: 1.5, size: 1.2, size1: 2.4, life: 1.2, alpha: 0.6 });
      V.aura({ life: 2, every: 0.05, fn: (x, z) => {
        V.emit({ x: x + 0.4, y: 1.3, z, cell: 'glow', color: 0xffc860, size: 0.9, life: 0.12, alpha: 0.8 });
        if (Math.random() < 0.3) V.emit({ x: x + rand(-0.5, 0.5), y: 0.3, z: z + rand(-0.5, 0.5), vy: 0.6, cell: 'smoke', color: 0x6a5aa0, size: 0.8, size1: 1.4, life: 0.8, alpha: 0.35 });
      } });
    },
    /* 命運之輪:一圈牌繞著身體飛快轉一圈,洗成新的一手 */
    tWheel(G) {
      cardRing(G.p.x, G.p.z, 8, 1.6, { life: 0.9, turns: 2.5, close: true, track: () => G.p });
      V.soon({ t: 0.85, fn: () => V.burst(G.p.x, 1.2, G.p.z, { n: 20, cell: 'star', color: 0xffffff, color1: GOLD, speed: 4, size: 0.35, life: 0.6 }) });
    },
    /* 力量:獅子的鬃毛 —— 紅金色的焰在身上燃 4 秒 */
    tStrength(G) {
      V.aura({ life: 4, every: 0.05, fn: (x, z) => {
        const a = rand(0, 6.28);
        V.emit({ x: x + Math.sin(a) * 0.5, y: rand(0.4, 1.2), z: z + Math.cos(a) * 0.5, vx: Math.sin(a) * 0.6, vy: rand(1.2, 2), vz: Math.cos(a) * 0.6, cell: 'flame', rot: 0, color: 0xffe0a0, color1: 0xff5030, size: 0.5, size1: 0.05, life: 0.5 });
      } });
    },
    /* 倒吊人:星星倒著往上掉,身上罩一層淡藍的殼 */
    tHanged(G) {
      V.dome(G.p.x, G.p.z, { r: 1.1, color: PURPLE, life: 1.5, follow: true });
      V.aura({ life: 1.5, every: 0.04, fn: (x, z) => {
        V.emit({ x: x + rand(-0.8, 0.8), y: 0.1, z: z + rand(-0.8, 0.8), vy: rand(2, 3.5), cell: 'star', color: 0xffffff, color1: PURPLE, size: 0.3, life: 0.8, spin: 3 });
      } });
    },
    /* 死神:黑紫的鐮刀一揮,掉下黑色的羽毛 */
    tDeath(G, c) {
      V.burst(G.p.x + Math.sin(c.aim) * 2, 1, G.p.z + Math.cos(c.aim) * 2, { n: 14, cell: 'feather', color: 0x1a1024, speed: 3, up: 1, size: 0.5, life: 1.2, grav: -1.5, spin: 3, blend: 1, spread: 2 });
      V.burst(G.p.x + Math.sin(c.aim) * 2, 0.6, G.p.z + Math.cos(c.aim) * 2, { n: 10, cell: 'wisp', color: 0xe0c8ff, color1: 0x6040a0, speed: 2, up: 2, size: 0.7, life: 0.8, spread: 2 });
    },
    /* 節制:護盾的藍光倒進身體,變成綠色的生命 */
    tTemperance(G) {
      for (let i = 0; i < 20; i++) {
        const a = i / 20 * Math.PI * 2, d = 1.6;
        V.emit({ x: G.p.x + Math.sin(a) * d, y: 1.8, z: G.p.z + Math.cos(a) * d, vx: -Math.sin(a) * d * 2.5, vy: -1.5, vz: -Math.cos(a) * d * 2.5, cell: 'drop', color: 0x8fdcff, color1: 0x7ad860, size: 0.35, life: 0.4, rot: 0 });
      }
      V.soon({ t: 0.4, fn: () => { V.pillar(G.p.x, G.p.z, { r: 0.8, h: 3, color: 0x9fe07a, life: 0.6 }); } });
    },
    /* 惡魔:紅色的鍊子勾住目標,血一路流回自己身上 */
    tDevil(G, c) {
      const t = G.inCone(c.aim, 7, 0.7) || G.nearest(G.p.x, G.p.z, 6);
      if (t) {
        V.zap(t.x, 0.8, t.z, G.p.x, 0.8, G.p.z, 0xc02040, { straight: true, w: 0.12, life: 0.5, quiet: true });
        for (let i = 0; i < 12; i++) {
          const k = i / 12;
          V.emit({ x: t.x + (G.p.x - t.x) * k, y: 0.8, z: t.z + (G.p.z - t.z) * k, vx: (G.p.x - t.x) * 1.6, vz: (G.p.z - t.z) * 1.6, cell: 'dot', color: 0xff6080, color1: 0x800020, size: 0.3, life: 0.5 * (1 - k) + 0.05 });
        }
      }
      V.aura({ life: 3, every: 0.1, fn: (x, z) => V.emit({ x: x + rand(-0.5, 0.5), y: 0.2, z: z + rand(-0.5, 0.5), vy: 1, cell: 'smoke', color: 0x601020, size: 0.7, size1: 1.2, life: 0.7, alpha: 0.4 }) });
    },
    /* 塔:每道雷劈下來,高塔的碎石跟著崩落 */
    tTower(G) {
      V.flash(G.p.x, 6, G.p.z, 0xc8d8ff, 14, 0.25);
      G.enemies.forEach(e => {
        V.soon({ t: rand(0.05, 0.3), fn: () => V.burst(e.x, 2.5, e.z, { n: 5, cell: 'hex', color: 0xd8d0ff, color1: 0x6050a0, speed: 2, up: 0, size: 0.35, life: 0.7, grav: -14, spin: 6, blend: 1 }) });
      });
    },
    /* 星星:一顆流星從天上斜斜砸下來 */
    tStar(G, c, m) {
      m.fx.forEach(f => {
        const p = f.mesh.position, t = f.life;
        meteor(p.x, p.z, t, SKY, 1);
        V.soon({ t, fn: () => impact(p.x, p.z, 1.6, SKY) });
      });
    },
    /* 月亮:大大的月亮升起來,藍色的迷霧鋪滿整個場地 */
    tMoon(G) {
      V.emit({ x: G.p.x, y: 4.5, z: G.p.z - 1, cell: 'moon', color: 0xe8f0ff, color1: 0x8090d0, size: 4, life: 2, rot: -0.4, fadeIn: 0.2 });
      for (let i = 0; i < 40; i++) {
        const a = rand(0, 6.28), d = rand(0, 9);
        V.emit({ x: G.p.x + Math.sin(a) * d, y: 0.3, z: G.p.z + Math.cos(a) * d, vx: rand(-0.4, 0.4), vz: rand(-0.4, 0.4), cell: 'smoke', color: 0x8090d0, size: 2, size1: 3.5, life: 3.5, alpha: 0.25, fadeIn: 0.3 });
      }
    },
    /* 太陽:身前一輪太陽,射出的光束一路燒,光裡飄著火星 */
    tSun(G, c) {
      const x = G.p.x, z = G.p.z;
      V.streak(x, z, c.aim, 9, 0xffb040, { w: 1.4, life: 2.5, alpha: 0.7 });
      V.zap(x, 0.9, z, x + Math.sin(c.aim) * 9, 0.9, z + Math.cos(c.aim) * 9, 0xffc060, { straight: true, w: 0.5, life: 2.5, quiet: true });
      V.decal(x, z, { tex: 'flare', r: 1.6, r0: 1.6, color: 0xffb040, life: 2.5, hold: true, spin: 2, y: 0.9 });
      V.aura({ life: 2.5, every: 0.03, follow: false, x, z, fn: () => {
        const d = rand(0.5, 9);
        V.emit({ x: x + Math.sin(c.aim) * d + rand(-0.4, 0.4), y: 0.9, z: z + Math.cos(c.aim) * d + rand(-0.4, 0.4), vy: rand(0.5, 1.5), cell: 'flame', rot: 0, color: 0xfff0b0, color1: 0xff7a20, size: 0.5, life: 0.5 });
      } });
      V.light(x + Math.sin(c.aim) * 4, z + Math.cos(c.aim) * 4, 0xffa040, 3, 2.5);
    },
    /* 審判:天使的號角 —— 金色光柱落在血最多的怪身上,羽毛飄下來 */
    tJudgement(G) {
      const t = G.enemies.filter(e => e.spawn <= 0).sort((a, b) => b.hp - a.hp)[0];
      if (!t) return;
      V.pillar(t.x, t.z, { r: 1, h: 10, color: 0xfff2a0, life: 0.9 });
      V.burst(t.x, 3, t.z, { n: 12, cell: 'feather', color: 0xffffff, speed: 1.5, size: 0.5, life: 1.4, grav: -1, spin: 3, blend: 1, spread: 1.5 });
      V.glyph(t.x, 3, t.z, 'XX', 0xfff2a0, { size: 1.2, life: 1 });
    },
    /* 世界:整個場地畫出世界之環,時間停下來 */
    tWorld(G) {
      V.circle(G.p.x, G.p.z, { r: 8, color: 0xe8e0ff, life: 1.6, reveal: 0.3, spin: 0.2, school: 'tarot' });
      cardRing(G.p.x, G.p.z, 12, 3.2, { life: 1.5, turns: 0.4, y: 1.6 });
      V.flash(G.p.x, 2, G.p.z, 0xffffff, 16, 0.3);
    },

    /* ═══ 組合 ═══ */
    tcScepter(G, c) {
      const p = { x: G.p.x + Math.sin(c.aim) * 1.4, z: G.p.z + Math.cos(c.aim) * 1.4 };
      V.pillar(p.x, p.z, { r: 0.5, h: 6, color: GOLD, life: 0.6 });
      V.decal(p.x, p.z, { tex: 'crack', r: 3.4, r0: 2.8, color: GOLD, life: 1.5, hold: true });
      card(p.x, p.z, 'IV', { color: GOLD, y: 3, life: 0.8 });
    },
    /* 皇家溫室:身邊一圈花一起開,冒出愛心 */
    tcGarden(G) {
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2, d = rand(1.5, 3.4);
        V.soon({ t: i * 0.025, fn: () => V.emit({ x: G.p.x + Math.sin(a) * d, y: 0.3, z: G.p.z + Math.cos(a) * d, vy: 0.5, cell: 'rose', color: i % 2 ? 0xffb0d0 : 0xfff0a0, size: 0.1, size1: 0.8, life: 1.6, blend: 1 }) });
      }
      V.burst(G.p.x, 0.5, G.p.z, { n: 16, cell: 'leaf', color: 0xd8ffb0, color1: 0x5aa040, speed: 4, flat: true, size: 0.4, life: 1, spin: 4, blend: 1 });
    },
    /* 愚者創世物語(大招):6 秒內金色的牌一直在身邊打轉 */
    tcGenesis(G) {
      cardRing(G.p.x, G.p.z, 6, 1.5, { life: 6, turns: 8, track: () => G.p, y: 1.3 });
      V.aura({ life: 6, every: 0.06, fn: (x, z) => V.emit({ x: x + rand(-0.6, 0.6), y: 0.2, z: z + rand(-0.6, 0.6), vy: 2, cell: 'star', color: 0xffffff, color1: GOLD, size: 0.3, life: 0.7 }) });
    },
    /* 鋼鐵戰車:銀色的鐵甲衝鋒,火花不停 */
    tcIron(G, c, m) {
      V.dome(G.p.x, G.p.z, { r: 1.1, color: 0xd0d8f0, life: 0.7, follow: true });
      V.streak(m.from.x, m.from.z, c.aim, 7, 0xd0d8f0, { w: 1.8, life: 0.7 });
      V.aura({ life: 0.28, every: 0.012, fn: (x, z) => V.emit({ x, y: 0.4, z, vx: -Math.sin(c.aim) * 10 + rand(-2, 2), vy: rand(1, 3), vz: -Math.cos(c.aim) * 10 + rand(-2, 2), cell: 'spark', stretch: true, color: 0xffffff, color1: 0xa0b0ff, size: 0.6, life: 0.3, grav: -8 }) });
      V.soon({ t: 0.27, fn: () => V.shock(G.p.x, G.p.z, 2.5, 0xd0d8f0) });
    },
    /* 隱密之輪:化進霧裡,出來時一把牌洗開 */
    tcHidden(G) {
      ArcVfxSkill.tHermit(G);
      V.soon({ t: 2, fn: () => cardRing(G.p.x, G.p.z, 8, 1.6, { life: 0.8, turns: 2, close: true, track: () => G.p }) });
    },
    /* 審判日的因果報應(大招):一圈牌升起來,因果的紅光纏著自己 5 秒 */
    tcKarma(G) {
      V.circle(G.p.x, G.p.z, { r: 6, color: 0xff8a7a, life: 1.6, reveal: 0.3, spin: 0.6 });
      cardRing(G.p.x, G.p.z, 10, 4, { life: 1.4, turns: 0.6, y: 1.6 });
      V.shock(G.p.x, G.p.z, 6, 0xff8a7a, { k: 1.5 });
      V.aura({ life: 5, every: 0.05, fn: (x, z) => { const a = G.time * 4; V.emit({ x: x + Math.sin(a) * 1, y: 0.8, z: z + Math.cos(a) * 1, cell: 'glow', color: RED, size: 0.6, life: 0.4, alpha: 0.7 }); } });
    },
    /* 靈魂死神:更大的鐮刀,被砍倒的怪化成魂火飄回自己身上 */
    tcReaper(G, c) {
      ArcVfxSkill.tDeath(G, c);
      V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 3.6, wide: 2.6, color: 0x8030a0, hot: 0xffc0e0, thick: 0.3, flip: true, life: 0.5 });
      V.soon({ t: 0.1, fn: () => G.enemies.length >= 0 && V.burst(G.p.x + Math.sin(c.aim) * 2.5, 1, G.p.z + Math.cos(c.aim) * 2.5, { n: 8, cell: 'wisp', color: 0xffc0e0, color1: 0xc04080, speed: 2, up: 3, size: 0.8, life: 1, spread: 2 }) });
    },
    /* 節制天平之塔:護盾罩住,六道雷從身上劈出去 */
    tcBalance(G) {
      V.dome(G.p.x, G.p.z, { r: 1.3, color: 0x9ab8ff, life: 1.4, follow: true });
      V.circle(G.p.x, G.p.z, { r: 3.2, color: 0x9ab8ff, life: 0.9, spin: 2 });
    },
    /* 巴別塔之大崩壞(大招):地獄火從全場地底噴出,塔的碎石落下 */
    tcBabel(G) {
      V.pillar(G.p.x, G.p.z, { r: 1.6, h: 12, color: 0x8030ff, life: 1.4 });
      for (let i = 0; i < 26; i++) {
        const x = G.p.x + rand(-11, 11), z = G.p.z + rand(-7, 7), t = rand(0, 0.6);
        V.soon({ t, fn: () => {
          V.burst(x, 0.2, z, { n: 6, cell: 'flame', rot: 0, color: 0xe0a0ff, color1: 0x6010c0, speed: 1.5, up: 3, size: 1.2, size1: 0.2, life: 0.8, grav: 3 });
          V.burst(x, 5, z, { n: 2, cell: 'hex', color: 0xd0c0ff, color1: 0x402080, speed: 1, size: 0.5, life: 0.9, grav: -12, spin: 6, blend: 1 });
        } });
      }
      V.light(G.p.x, G.p.z, 0x9040ff, 6, 1.2);
    },
    /* 日月交輝:頭上一輪日蝕(黑日 + 金色日冕),火霧繞身 */
    tcEclipse(G) {
      V.sprite(V.tex('flare'), G.p.x, 3.4, G.p.z, { add: true, color: 0xffa040, w: 3.6, h: 3.6, life: 4, update: (k, dt, s, it) => { s.position.set(G.p.x, 3.4, G.p.z); it.mat.rotation += dt; it.mat.opacity = Math.min(1, k * 8) * (k > 0.9 ? (1 - k) * 10 : 1); } });
      V.sprite(V.tex('disc'), G.p.x, 3.4, G.p.z, { color: 0x05030a, w: 1.6, h: 1.6, life: 4, update: (k, dt, s, it) => { s.position.set(G.p.x, 3.41, G.p.z + 0.01); it.mat.opacity = Math.min(1, k * 8) * (k > 0.9 ? (1 - k) * 10 : 1); } });
    },
    /* 星光審判:一顆巨大的流星 */
    tcStarJudge(G, c, m) {
      m.fx.forEach(f => {
        const p = f.mesh.position, t = f.life;
        meteor(p.x, p.z, t, SKY, 1.8);
        V.soon({ t, fn: () => { impact(p.x, p.z, 2.8, SKY); V.pillar(p.x, p.z, { r: 2, h: 8, color: SKY, life: 0.6 }); } });
      });
    },
    /* 宇宙超新星大爆炸(大招):時間停住時光往身上收,結束時整片炸開 */
    tcSupernova(G) {
      V.aura({ life: 1.5, every: 0.02, fn: (x, z) => {
        const a = rand(0, 6.28), d = rand(4, 8);
        V.emit({ x: x + Math.sin(a) * d, y: rand(0.5, 3), z: z + Math.cos(a) * d, vx: -Math.sin(a) * d / 0.5, vz: -Math.cos(a) * d / 0.5, cell: 'spark', stretch: true, color: 0xffffff, color1: 0xfff0b0, size: 0.6, life: 0.5 });
      } });
      V.soon({ t: 1.5, fn: () => {
        V.flash(G.p.x, 1.5, G.p.z, 0xfff0c0, 14, 0.45, 'flare');
        V.decal(G.p.x, G.p.z, { tex: 'ring', r: 14, r0: 1, color: 0xfff0b0, life: 0.8 });
        V.decal(G.p.x, G.p.z, { tex: 'ring', r: 9, r0: 0.5, color: 0xa98cff, life: 1 });
        V.burst(G.p.x, 1, G.p.z, { n: 45, cell: 'star', color: 0xfff0c0, color1: GOLD, speed: 14, size: 0.6, life: 1.2, drag: 1.5 });
        V.burst(G.p.x, 1, G.p.z, { n: 20, cell: 'card', color: 0xffffff, color1: PURPLE, speed: 9, up: 1, size: 0.6, life: 1.2, spin: 10, blend: 1, drag: 1 });
        V.light(G.p.x, G.p.z, 0xffe0b0, 4, 1);
      } });
    },
    /* 天真的啟示:愚者與女祭司兩張牌一前一後翻開,人化成星光往前一閃 */
    tcRevelation(G, c, m) {
      card(m.from.x - 0.5, m.from.z, '0', { color: GOLD, size: 0.9 });
      card(G.p.x + 0.5, G.p.z, 'II', { color: 0xc8d8ff, size: 0.9 });
      V.streak(m.from.x, m.from.z, c.aim, Math.hypot(G.p.x - m.from.x, G.p.z - m.from.z) + 0.5, 0xc8d8ff, { w: 0.7, life: 0.45 });
      V.burst(G.p.x, 0.8, G.p.z, { n: 16, cell: 'star', color: 0xffffff, color1: 0xc8d8ff, speed: 4, up: 1, size: 0.35, life: 0.6, drag: 2 });
    },
    /* 三位一體‧聖王加冕(大招):皇后、皇帝、教皇三張牌圍成三角,頭上落下金冠光柱 */
    tcCrown(G) {
      ['III', 'IV', 'V'].forEach((g, i) => {
        const a = i / 3 * Math.PI * 2;
        card(G.p.x + Math.sin(a) * 1.6, G.p.z + Math.cos(a) * 1.6, g, { color: GOLD, size: 1.1, life: 1.1 });
      });
      V.pillar(G.p.x, G.p.z, { r: 1.4, h: 11, color: 0xffe070, life: 1 });
      V.circle(G.p.x, G.p.z, { r: 5, color: GOLD, life: 1.4, reveal: 0.3, spin: 0.6 });
      V.flash(G.p.x, 2, G.p.z, 0xfff0c0, 10, 0.4, 'flare');
      V.burst(G.p.x, 3, G.p.z, { n: 30, cell: 'star', color: 0xffffff, color1: GOLD, speed: 8, size: 0.5, life: 1, drag: 1.5 });
      V.light(G.p.x, G.p.z, 0xffe0a0, 5, 1);
    },
    /* 愛的誓約:粉色心形扇面,誓約之秤在頭上一晃 */
    tcVow(G, c) {
      card(G.p.x, G.p.z, 'VI', { color: PINK, size: 0.9 });
      V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 4.2, wide: 2, color: PINK, hot: 0xffffff, thick: 0.45, dur: 0.16, life: 0.6, y: 0.6 });
      const p = { x: G.p.x + Math.sin(c.aim) * 2.4, z: G.p.z + Math.cos(c.aim) * 2.4 };
      V.burst(p.x, 0.8, p.z, { n: 18, cell: 'heart', color: 0xffe0f0, color1: PINK, speed: 4, up: 2, size: 0.4, life: 0.9, grav: -3, blend: 1 });
    },
    /* 命運逆轉‧王者之輪(大招):一圈牌倒著轉,主角化成影子,紅色獅焰往外一爆 */
    tcReverse(G) {
      cardRing(G.p.x, G.p.z, 10, 2.4, { life: 1.2, turns: -2, close: true, track: () => G.p });
      V.burst(G.p.x, 1, G.p.z, { n: 16, cell: 'smoke', color: 0x5040a0, speed: 1.5, up: 1, size: 0.9, size1: 1.8, life: 1, alpha: 0.4, blend: 1 });
      V.decal(G.p.x, G.p.z, { tex: 'ring', r: 3.4, r0: 0.5, color: GOLD, life: 0.5 });
      V.aura({ life: 6, every: 0.05, fn: (x, z) => {
        const a = rand(0, 6.28);
        V.emit({ x: x + Math.sin(a) * 0.5, y: rand(0.1, 0.6), z: z + Math.cos(a) * 0.5, vy: rand(1.5, 2.5), cell: 'flame', rot: 0, color: 0xffd0a0, color1: RED, size: 0.6, size1: 0.05, life: 0.45 });
      } });
    },
    /* 倒懸之鐮:倒吊的牌在頭上,1 秒後一圈紫色鐮刀環掃 */
    tcGallows(G) {
      card(G.p.x, G.p.z, 'XII', { color: PURPLE, size: 1, life: 1, rise: -0.3 });
      V.circle(G.p.x, G.p.z, { r: 1.2, color: PURPLE, life: 1, follow: true, spin: -2 });
      V.soon({ t: 1, fn: () => {
        card(G.p.x, G.p.z, 'XIII', { color: 0xb0a0ff, size: 1, life: 0.7 });
        V.slash({ x: G.p.x, z: G.p.z, ang: 0, r: 3.5, wide: Math.PI * 2, color: 0xb0a0ff, hot: 0xffffff, thick: 0.6, dur: 0.22, life: 0.7, y: 0.6 });
        V.burst(G.p.x, 0.8, G.p.z, { n: 24, cell: 'wisp', color: 0xe0d8ff, color1: 0x6040a0, speed: 6, size: 0.6, life: 0.7, drag: 2 });
      } });
    },
    /* 末日審判‧月蝕(大招):月亮蓋住天空、時間凍結,號角一響每隻怪頭上落下審判之光 */
    tcDoom(G) {
      V.sprite(V.tex('disc'), G.p.x, 5, G.p.z, { color: 0x101020, w: 3, h: 3, life: 1.6, update: (k, dt, s, it) => { s.position.set(G.p.x, 5, G.p.z); it.mat.opacity = Math.min(1, k * 6) * (k > 0.9 ? (1 - k) * 10 : 1); } });
      V.sprite(V.tex('flare'), G.p.x, 5, G.p.z, { add: true, color: 0x8090d0, w: 5, h: 5, life: 1.6, update: (k, dt, s, it) => { s.position.set(G.p.x, 4.99, G.p.z - 0.01); it.mat.rotation -= dt; it.mat.opacity = Math.min(1, k * 6) * (k > 0.9 ? (1 - k) * 10 : 1); } });
      ['XVIII', 'XX', 'XXI'].forEach((g, i) => card(G.p.x + (i - 1) * 1.1, G.p.z, g, { color: i === 1 ? GOLD : 0x8090d0, size: 0.9, life: 1.5, rise: 0.2 }));
      V.soon({ t: 1.5, fn: () => {
        V.flash(G.p.x, 2, G.p.z, 0xfff2a0, 12, 0.4, 'flare');
        G.enemies.forEach(e => {
          V.pillar(e.x, e.z, { r: 0.7, h: 9, color: 0xfff2a0, life: 0.7 });
          V.burst(e.x, 0.8, e.z, { n: 8, cell: 'card', color: 0xffffff, color1: GOLD, speed: 3, up: 2, size: 0.4, life: 0.8, spin: 8, blend: 1, grav: -6 });
        });
        V.light(G.p.x, G.p.z, 0xfff0c0, 5, 0.8);
      } });
    }
  });
})();
