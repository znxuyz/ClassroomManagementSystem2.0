/* ============================================
   秘儀地城 · 盧恩符文的專屬特效
   ────────────────────────────────────────────
   ArcVfxSkill[fx](G, ctx, made):牌的效果(ArcFx)做完之後才叫,
   made = 這一招新生的 { bullets, zones, fx, decoys, from }。
   這裡只加「長相」:子彈的拖尾與爆炸(b.vfxTrail / b.vfxEnd)、
   地形的環境粒子(z.vfxTick)、法陣、光柱…… 不碰傷害與判定。

   盧恩的調性:北境的金與石 —— 金色刻文、石屑、冰霜、火炬、風。
============================================ */

const ArcVfxSkill = {};

(() => {
  const V = ArcVfx;
  const E = ARC_VFX_ELEM;
  const ahead = (G, a, d) => ({ x: G.p.x + Math.sin(a) * d, z: G.p.z + Math.cos(a) * d });
  const rand = (a, b) => a + Math.random() * (b - a);
  const GOLD = 0xffc23a, ICE = 0x8fdcff, FIRE = 0xff6a20, HOLY = 0xffe9a0, DARK = 0x9a5cff, WIND = 0x9ff0c0;

  /* 從天上掉下來的東西(冰雹、金幣):落點 (x,z),t 秒後落地 */
  const drop = (x, z, t, o) => {
    const h = o.h || 7, vy = -h / t;
    V.emit({ x, y: 0.6 + h, z, vy, cell: o.cell, color: o.color, color1: o.color1, size: o.size, life: t, rot: o.rot, spin: o.spin || 0, blend: o.blend ? 1 : 0 });
    if (o.trail) for (let i = 1; i <= 6; i++) {
      V.emit({ x, y: 0.6 + h + i * 0.35, z, vy, cell: 'glow', color: o.trail, size: o.size * (1 - i * 0.12), life: t + i * 0.35 / -vy * 0.98, alpha: 0.5 - i * 0.06 });
    }
  };

  /* 原地往上捲的螺旋(治療、淨化) */
  const spiral = (G, color, o) => {
    o = o || {};
    let a = 0;
    V.aura({ life: o.life || 0.8, every: 0.016, fn: (x, z) => {
      a += 0.5;
      for (let k = 0; k < 2; k++) {
        const aa = a + k * Math.PI, r = o.r || 1;
        V.emit({ x: x + Math.sin(aa) * r, y: 0.1, z: z + Math.cos(aa) * r, vx: Math.cos(aa) * 0.8, vy: o.up || 3.2, vz: -Math.sin(aa) * 0.8,
          cell: o.cell || 'leaf', color: o.c0 || 0xffffff, color1: color, size: o.size || 0.38, size1: 0.1, life: 0.8, spin: 4, blend: o.blend ? 1 : 0, drag: 0.5 });
      }
    } });
  };

  Object.assign(ArcVfxSkill, {
    /* ═══ 物質豐盛 ═══ */
    /* 財富:旋轉的金幣彈,一路撒金粉;打中時金幣四散 */
    goldBolt(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = (b) => {
          V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-1, 1), vy: rand(0, 1.5), vz: rand(-1, 1), cell: 'twinkle', color: 0xffffff, color1: GOLD, size: 0.32, size1: 0.05, life: 0.45 });
        };
        b.vfxEnd = (b) => {
          V.elemBurst(b.x, 0.8, b.z, 'gold', 1.3);
          V.burst(b.x, 0.8, b.z, { n: 8, cell: 'coin', color: 0xffe080, speed: 4, up: 2, size: 0.4, life: 0.8, grav: -16, spin: 12, blend: 1 });
        };
      });
    },
    /* 收穫:綠色法陣裡荊棘一叢叢冒出,葉子往上飄 */
    thorns(G, c, m) {
      m.zones.forEach(z => {
        V.burst(z.x, 0.1, z.z, { n: 16, cell: 'leaf', color: 0xcfff9a, color1: 0x4a9a3a, speed: 3, up: 2.5, size: 0.4, life: 0.9, grav: -4, spin: 5, blend: 1 });
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 10) {
            const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
            V.emit({ x: z.x + Math.sin(a) * d, y: 0.1, z: z.z + Math.cos(a) * d, vy: rand(0.8, 1.6), cell: 'leaf', color: 0xd8ffa8, color1: 0x5aa040, size: 0.32, life: 1, spin: 3, blend: 1 });
          }
        };
      });
    },
    /* 領土:金色符文罩子罩住一塊地,罩頂一圈 ᛟ */
    ward(G, c, m) {
      m.zones.forEach(z => {
        V.dome(z.x, z.z, { r: z.r, color: GOLD, life: z.life, op: 0.8 });
        V.glyph(z.x, 2.6, z.z, 'ᛟ', GOLD, { size: 1.6, life: 1.2, rise: 0.6 });
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 6) {
            const a = rand(0, 6.28);
            V.emit({ x: z.x + Math.sin(a) * z.r, y: 0.1, z: z.z + Math.cos(a) * z.r, vy: 1.6, cell: 'twinkle', color: 0xffffff, color1: GOLD, size: 0.35, life: 1 });
          }
        };
      });
    },

    /* ═══ 環境挑戰 ═══ */
    /* 冰雹:三顆冰晶從天上砸下來,落地碎成冰片、地上留一片霜 */
    hail(G, c, m) {
      m.fx.forEach(f => {
        const p = f.mesh.position, t = f.life;
        drop(p.x, p.z, t, { cell: 'shard', color: 0xf0fcff, color1: ICE, size: 1.1, rot: Math.PI / 2, trail: ICE });
        V.soon({ t, fn: () => {
          V.elemBurst(p.x, 0.5, p.z, 'ice', 1.6);
          V.burst(p.x, 0.4, p.z, { n: 10, cell: 'shard', color: 0xffffff, color1: ICE, speed: 5, up: 1.5, size: 0.4, life: 0.7, grav: -14, spin: 10, blend: 1 });
          V.burst(p.x, 0.2, p.z, { n: 6, cell: 'smoke', color: 0xd8f4ff, speed: 1.6, size: 0.8, size1: 1.6, life: 0.7, alpha: 0.35, flat: true });
          V.decal(p.x, p.z, { tex: 'crack', r: 1.1, r0: 0.9, color: ICE, life: 1.4, alpha: 0.8, hold: true });
        } });
      });
    },
    /* 冰:一道寒冰射線,走過的地方留下一排冰晶、慢慢化掉 */
    iceRay(G, c, m) {
      V.streak(G.p.x, G.p.z, c.aim, 12, ICE, { w: 0.9, life: 0.7 });
      m.bullets.forEach(b => {
        b.vfxTrail = (b) => {
          V.emit({ x: b.x + rand(-0.2, 0.2), y: rand(0.2, 1), z: b.z + rand(-0.2, 0.2), cell: 'shard', color: 0xffffff, color1: ICE, size: rand(0.3, 0.6), size1: 0.1, life: 0.8, rot: rand(-0.5, 0.5) + Math.PI / 2 });
          V.emit({ x: b.x, y: 0.5, z: b.z, cell: 'smoke', color: 0xdff6ff, size: 0.7, size1: 1.3, life: 0.6, alpha: 0.25 });
        };
      });
    },
    /* 匱乏:黑紫的煙纏上目標,頭上浮著 ᚾ 直到詛咒結束 */
    curse(G, c) {
      const t = G.enemies.find(e => e._cursed && e.st.weaken && e.st.weaken.t > 4.8);
      if (!t) return;
      V.burst(t.x, 0.6, t.z, { n: 10, cell: 'smoke', color: 0x5a2a9a, color1: 0x14061e, speed: 1.4, up: 1, size: 0.9, size1: 1.8, life: 0.9, alpha: 0.6 });
      V.glyph(t.x, 2.0, t.z, 'ᚾ', DARK, { size: 1.1, life: 5, rise: 0, track: () => t.hp > 0 ? t : null });
      V.aura({ life: 5, every: 0.12, track: () => t.hp > 0 ? t : null, fn: (x, z) => {
        V.emit({ x: x + rand(-0.4, 0.4), y: 0.3, z: z + rand(-0.4, 0.4), vy: 1, cell: 'wisp', color: 0xc8a0ff, color1: DARK, size: 0.5, life: 0.7, spin: 3 });
      } });
    },
    /* 巨人:地上先亮出一道 ᚦ 刻痕,石刺沿線衝出 */
    spikes(G, c) {
      V.streak(G.p.x, G.p.z, c.aim, 6.6, 0xd8b890, { w: 0.7, life: 0.5, alpha: 0.6 });
    },
    /* 命運之杯:十二道符文的光在身邊捲成漩渦,選中的那一張亮起來 */
    random(G) {
      for (let i = 0; i < 24; i++) {
        const a = i / 24 * Math.PI * 2;
        V.emit({ x: G.p.x + Math.sin(a) * 2, y: 0.8, z: G.p.z + Math.cos(a) * 2, vx: Math.cos(a) * 4 - Math.sin(a) * 3, vy: 0.5, vz: -Math.sin(a) * 4 - Math.cos(a) * 3,
          cell: 'twinkle', color: 0xffffff, color1: 0xc9a2f0, size: 0.45, life: 0.5, drag: 3 });
      }
    },

    /* ═══ 行動力量 ═══ */
    /* 野牛:低頭猛衝,地上拖出一道塵土,撞到底再震一下 */
    charge(G, c, m) {
      const from = m.from;
      V.streak(from.x, from.z, c.aim, 5, 0xffd8a0, { w: 1.6, life: 0.5, alpha: 0.7 });
      V.aura({ life: 0.32, every: 0.02, fn: (x, z) => {
        V.emit({ x: x + rand(-0.4, 0.4), y: 0.25, z: z + rand(-0.4, 0.4), vx: -Math.sin(c.aim) * 3 + rand(-1, 1), vy: rand(0.5, 1.5), vz: -Math.cos(c.aim) * 3 + rand(-1, 1),
          cell: 'smoke', color: 0x8a7458, size: 0.7, size1: 1.5, life: 0.6, alpha: 0.5, blend: 1, drag: 2 });
        V.emit({ x, y: 0.6, z, vx: -Math.sin(c.aim) * 8, vz: -Math.cos(c.aim) * 8, cell: 'spark', stretch: true, color: 0xfff0d0, color1: 0xc8a070, size: 0.45, life: 0.18, alpha: 0.6 });
      } });
      V.soon({ t: 0.33, fn: () => V.shock(G.p.x, G.p.z, 2, 0xffd8a0) });
    },
    /* 火炬:一顆會燒的火球,噴著火舌飛;打中時炸開、留下餘燼與黑煙 */
    fireball(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = (b) => {
          for (let i = 0; i < 2; i++) {
            V.emit({ x: b.x + rand(-0.15, 0.15), y: 0.8 + rand(-0.15, 0.15), z: b.z + rand(-0.15, 0.15), vx: -b.vx * 0.1 + rand(-0.6, 0.6), vy: rand(0.8, 2), vz: -b.vz * 0.1 + rand(-0.6, 0.6),
              cell: 'flame', rot: 0, color: 0xfff0b0, color1: 0xff3a10, size: rand(0.8, 1.2), size1: 0.1, life: 0.4 });
          }
          V.emit({ x: b.x, y: 0.9, z: b.z, vy: 1.2, cell: 'smoke', color: 0x2a1a12, size: 0.5, size1: 1.2, life: 0.7, alpha: 0.35, blend: 1 });
        };
        b.vfxEnd = (b) => {
          V.flash(b.x, 0.9, b.z, 0xffa040, 5, 0.3);
          V.emit({ x: b.x, y: 0.9, z: b.z, cell: 'flare', color: 0xffffff, size: 3, size1: 1, life: 0.2 });
          V.burst(b.x, 0.7, b.z, { n: 14, cell: 'flame', rot: 0, color: 0xfff0b0, color1: FIRE, speed: 3.5, up: 1.6, size: 1, size1: 0.1, life: 0.55, grav: 2 });
          V.burst(b.x, 0.7, b.z, { n: 18, cell: 'spark', stretch: true, color: 0xffffff, color1: FIRE, speed: 9, size: 0.6, size1: 0.1, life: 0.45, grav: -9, drag: 2 });
          V.burst(b.x, 0.6, b.z, { n: 8, cell: 'smoke', color: 0x3a2418, speed: 1.4, up: 1.2, size: 1.2, size1: 2.4, life: 1.1, alpha: 0.5, blend: 1, grav: 0.8, drag: 1 });
          V.decal(b.x, b.z, { tex: 'ring', r: 2.2, r0: 0.3, color: FIRE, life: 0.4 });
          V.decal(b.x, b.z, { tex: 'disc', r: 1.2, r0: 1, color: 0x1a0a04, life: 2, alpha: 0.55, normal: true, hold: true });
          V.light(b.x, b.z, 0xff7a30, 4, 0.45);
        };
      });
    },
    /* 保護:一顆金色的護盾泡泡罩住自己 */
    aegis(G) {
      V.dome(G.p.x, G.p.z, { r: 1.25, color: 0xffe080, life: 4, follow: true });
      V.glyph(G.p.x, 2.3, G.p.z, 'ᛉ', 0xffe080, { size: 1.3, life: 0.9 });
    },
    /* 戰神:兩道交錯的重斬,第二刀更亮 */
    slash(G, c) {
      V.soon({ t: 0.07, fn: () => V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 2.5, wide: 1.9, color: 0xffb040, hot: 0xfff4d0, thick: 0.3, flip: true, tilt: 0.25 }) });
      V.light(G.p.x + Math.sin(c.aim) * 1.5, G.p.z + Math.cos(c.aim) * 1.5, 0xffe0b0, 3, 0.3);
    },
    /* 太陽:腳下一輪轉動的太陽,往外放光、往上冒火星 */
    sunAura(G, c, m) {
      m.zones.forEach(z => {
        V.decal(z.x, z.z, { tex: 'flare', r: z.r * 1.15, r0: z.r * 1.15, color: 0xffa040, life: z.life, alpha: 0.75, hold: true, spin: 1.5, follow: true });
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 30) {
            const a = rand(0, 6.28);
            V.emit({ x: z.x + Math.sin(a) * 0.5, y: 0.25, z: z.z + Math.cos(a) * 0.5, vx: Math.sin(a) * 6, vz: Math.cos(a) * 6, cell: 'spark', stretch: true, color: 0xfff0b0, color1: FIRE, size: 0.6, life: 0.32, drag: 2 });
          }
          if (Math.random() < dt * 14) {
            const a = rand(0, 6.28), d = rand(0, z.r);
            V.emit({ x: z.x + Math.sin(a) * d, y: 0.2, z: z.z + Math.cos(a) * d, vy: rand(1.2, 2.4), cell: 'flame', rot: 0, color: 0xfff0b0, color1: FIRE, size: 0.45, size1: 0.05, life: 0.6 });
          }
        };
      });
      V.light(G.p.x, G.p.z, 0xff9040, 2, 3);
    },

    /* ═══ 人際溝通 ═══ */
    /* 信使:一道月牙形的風刃推出去,捲著葉子 */
    gust(G, c, m) {
      V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 1.5, wide: 2.2, color: WIND, hot: 0xf0fff6, thick: 0.35, dur: 0.1, life: 0.3, y: 0.5 });
      m.bullets.forEach(b => {
        b.vfxTrail = (b) => {
          const sd = Math.atan2(b.vx, b.vz) + Math.PI / 2;
          for (const k of [-1, 1]) {
            V.emit({ x: b.x + Math.sin(sd) * k * 0.8, y: 0.6, z: b.z + Math.cos(sd) * k * 0.8, vx: b.vx * 0.3, vz: b.vz * 0.3, cell: 'wisp', color: 0xffffff, color1: WIND, size: 1.1, life: 0.3, rot: Math.atan2(b.vz, b.vx) });
          }
          if (Math.random() < 0.4) V.emit({ x: b.x, y: 0.7, z: b.z, vx: b.vx * 0.6 + rand(-2, 2), vy: rand(-0.5, 1), vz: b.vz * 0.6 + rand(-2, 2), cell: 'leaf', color: 0xd8ffb0, color1: 0x6ab050, size: 0.32, life: 0.7, spin: 8, blend: 1 });
        };
      });
    },
    /* 旅行:腳下颳起旋風,跑起來拖著風痕 */
    haste(G) {
      V.burst(G.p.x, 0.2, G.p.z, { n: 12, cell: 'wisp', color: 0xffffff, color1: WIND, speed: 3, flat: true, size: 0.9, life: 0.5, spin: 6 });
      V.aura({ life: 3, every: 0.05, fn: (x, z) => {
        if (!G.p.moving) return;
        V.emit({ x: x + rand(-0.3, 0.3), y: rand(0.2, 1), z: z + rand(-0.3, 0.3), vx: -Math.sin(G.p.face) * 3, vz: -Math.cos(G.p.face) * 3, cell: 'spark', stretch: true, color: 0xffffff, color1: WIND, size: 0.7, life: 0.25 });
      } });
    },
    /* 禮物:一條金色的符文鍊勾住目標 */
    hook(G, c, m) {
      const t = G.inCone(c.aim, 9, 0.6);
      if (!t) return;
      const dx = t.x - m.from.x, dz = t.z - m.from.z, n = Math.max(4, Math.round(Math.hypot(dx, dz) / 0.45));
      for (let i = 0; i <= n; i++) {
        V.emit({ x: m.from.x + dx * i / n, y: 0.8, z: m.from.z + dz * i / n, cell: i % 2 ? 'dot' : 'twinkle', color: 0xffffff, color1: GOLD, size: 0.38, life: 0.35 + i * 0.01 });
      }
      V.glyph(t.x, 1.6, t.z, 'ᚷ', GOLD, { size: 1, life: 0.6 });
    },
    /* 快樂:粉紅的光波掃過去,被迷住的怪頭上冒愛心 */
    charm(G) {
      G.enemies.forEach(e => {
        if (!(e.st.charm && e.st.charm.t > 1.4)) return;
        V.aura({ life: 1.5, every: 0.18, track: () => e.hp > 0 ? e : null, fn: (x, z) => {
          V.emit({ x: x + rand(-0.3, 0.3), y: 1.3, z: z + rand(-0.3, 0.3), vy: 1.2, cell: 'heart', color: 0xffc0e0, color1: 0xff60a0, size: 0.5, life: 0.8, rot: 0 });
        } });
      });
    },
    /* 人類:分身從光柱裡走出來 */
    decoy(G, c, m) {
      m.decoys.forEach(d => {
        V.pillar(d.x, d.z, { r: 0.7, h: 5, color: 0x9fe07a, life: 0.8 });
        V.circle(d.x, d.z, { r: 1.1, color: 0x9fe07a, life: d.t || 3, spin: 1, track: () => d.hp > 0 ? d : null });
        V.glyph(d.x, 2, d.z, 'ᛗ', 0x9fe07a, { size: 1.1, life: 0.8 });
      });
    },

    /* ═══ 靈性循環 ═══ */
    /* 紅豆杉:血色的光往身上收,換來一張牌 */
    sacrifice(G) {
      for (let i = 0; i < 18; i++) {
        const a = rand(0, 6.28), d = rand(1.6, 2.4);
        V.emit({ x: G.p.x + Math.sin(a) * d, y: rand(0.3, 1.4), z: G.p.z + Math.cos(a) * d, vx: -Math.sin(a) * d * 2.4, vz: -Math.cos(a) * d * 2.4, cell: 'dot', color: 0xff9090, color1: 0x900020, size: 0.3, life: 0.42 });
      }
      V.soon({ t: 0.4, fn: () => V.emit({ x: G.p.x, y: 1.5, z: G.p.z, cell: 'flare', color: 0xfff0f0, size: 2, size1: 0.5, life: 0.3 }) });
    },
    /* 馬:化成一道紫光閃過去,原地留下殘影 */
    blink(G, c, m) {
      const f = m.from, d = Math.hypot(G.p.x - f.x, G.p.z - f.z);
      V.streak(f.x, f.z, c.aim, d, 0xc9a2f0, { w: 0.8, life: 0.45 });
      for (let i = 0; i < 14; i++) {
        const k = i / 14;
        V.emit({ x: f.x + (G.p.x - f.x) * k, y: rand(0.3, 1.3), z: f.z + (G.p.z - f.z) * k, vy: 0.6, cell: 'twinkle', color: 0xffffff, color1: 0xc9a2f0, size: 0.4, life: 0.5 });
      }
      V.decal(f.x, f.z, { tex: 'ring', r: 1.4, r0: 0.2, color: 0xc9a2f0, life: 0.4 });
      V.decal(G.p.x, G.p.z, { tex: 'ring', r: 1.8, r0: 0.2, color: 0xc9a2f0, life: 0.45 });
    },
    /* 樺樹:葉子沿著身體捲上去,一道柔和的綠光 */
    heal(G) {
      spiral(G, 0x7ad860, { cell: 'leaf', blend: true, c0: 0xe8ffd0 });
      V.pillar(G.p.x, G.p.z, { r: 0.9, h: 4, color: 0x9fe07a, life: 0.9, follow: true });
      V.burst(G.p.x, 1, G.p.z, { n: 8, cell: 'star', color: 0xffffff, color1: 0x9fe07a, speed: 2, up: 2, size: 0.35, life: 0.8 });
    },
    /* 黎明:晨光從頭頂灑下來,身上的髒東西被洗掉 */
    cleanse(G) {
      V.pillar(G.p.x, G.p.z, { r: 1.2, h: 8, color: HOLY, life: 0.9, follow: true });
      V.dome(G.p.x, G.p.z, { r: 1.15, color: HOLY, life: 1.2, follow: true });
      spiral(G, HOLY, { cell: 'star', life: 0.5, size: 0.3 });
      V.light(G.p.x, G.p.z, 0xfff0b0, 3, 0.7);
    },

    /* ═══ 組合技 ═══ */
    /* 金幣雨:金色法陣上空真的下金幣雨 */
    goldRain(G, c, m) {
      m.zones.forEach(z => {
        z.vfxTick = (z, dt) => {
          for (let i = 0; i < 2; i++) if (Math.random() < dt * 30) {
            const x = z.x + rand(-2.2, 2.2), zz = z.z + rand(-2.2, 2.2);
            drop(x, zz, 0.35, { cell: 'coin', color: 0xffe080, size: 0.5, spin: 10, blend: true, h: 6 });
            V.soon({ t: 0.35, fn: () => V.burst(x, 0.2, zz, { n: 3, cell: 'twinkle', color: 0xffffff, color1: GOLD, speed: 2, up: 2, size: 0.3, life: 0.35 }) });
          }
        };
      });
    },
    /* 財富領域:金色的罩子,金粉在裡面往上飄 */
    wealthField(G, c, m) {
      m.zones.forEach(z => {
        V.dome(z.x, z.z, { r: z.r, color: GOLD, life: z.life, op: 0.7 });
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 16) {
            const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
            V.emit({ x: z.x + Math.sin(a) * d, y: 0.1, z: z.z + Math.cos(a) * d, vy: rand(1, 2), cell: Math.random() < 0.3 ? 'coin' : 'twinkle', color: 0xffffff, color1: GOLD, size: 0.35, life: 1.2, spin: 4 });
          }
        };
      });
    },
    /* 大地的絕對領地(大招):大地裂開,金色的光從裂縫噴出來 */
    earthDomain(G) {
      const x = G.p.x, z = G.p.z;
      V.circle(x, z, { r: 5.5, color: GOLD, life: 2.2, reveal: 0.3, spin: 0.6 });
      V.decal(x, z, { tex: 'crack', r: 6, r0: 4.5, color: 0xffc040, life: 2.4, hold: true, alpha: 0.9 });
      V.shock(x, z, 5.5, GOLD, { k: 1.5 });
      V.burst(x, 0.3, z, { n: 30, cell: 'dot', color: 0xd8c0a0, color1: 0x6a5030, speed: 7, up: 2.5, size: 0.3, life: 1.1, grav: -14, blend: 1 });
      V.burst(x, 0.3, z, { n: 14, cell: 'smoke', color: 0x7a6448, speed: 3, flat: true, size: 1.4, size1: 2.6, life: 1.2, alpha: 0.5, blend: 1, drag: 2 });
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2;
        V.pillar(x + Math.sin(a) * 3, z + Math.cos(a) * 3, { r: 0.35, h: 4, color: GOLD, life: 0.9 });
      }
      V.light(x, z, 0xffc850, 6, 1.2);
    },
    /* 絕對零度:一瞬間整片結霜,冰晶炸開、白霧散不掉 */
    absZero(G, c) {
      const t = G.inCone(c.aim, 5, 0.6), pt = t ? { x: t.x, z: t.z } : ahead(G, c.aim, 3);
      V.circle(pt.x, pt.z, { r: 2.9, color: ICE, life: 2, reveal: 0.12, spin: 0.3 });
      V.decal(pt.x, pt.z, { tex: 'crack', r: 3.2, r0: 2.6, color: 0xc8f0ff, life: 2.2, hold: true });
      V.burst(pt.x, 0.4, pt.z, { n: 24, cell: 'shard', color: 0xffffff, color1: ICE, speed: 7, up: 1.6, size: 0.6, life: 0.8, grav: -10, spin: 8, blend: 1 });
      V.burst(pt.x, 0.3, pt.z, { n: 12, cell: 'smoke', color: 0xe8f8ff, speed: 2.5, flat: true, size: 1.4, size1: 2.6, life: 2, alpha: 0.35, drag: 1.5 });
      V.flash(pt.x, 1, pt.z, 0xc8f0ff, 7, 0.35);
      V.light(pt.x, pt.z, 0x9adcff, 4, 0.8);
    },
    /* 地刺冰霜:冰做的地刺,寒氣沿著地面爬 */
    frostSpike(G, c) {
      V.streak(G.p.x, G.p.z, c.aim, 7.4, ICE, { w: 1.1, life: 0.9 });
      V.aura({ life: 0.45, every: 0.03, fn: () => {
        const d = rand(1, 7.4), p = ahead(G, c.aim, d);
        V.emit({ x: p.x + rand(-0.4, 0.4), y: 0.15, z: p.z + rand(-0.4, 0.4), vy: 0.4, cell: 'smoke', color: 0xe0f6ff, size: 0.8, size1: 1.5, life: 0.9, alpha: 0.3 });
      } });
    },
    /* 末日寒冬暴風雪(大招):斜斜的風雪捲過整片法陣 */
    blizzard(G, c, m) {
      m.zones.forEach(z => {
        const wind = c.aim + Math.PI / 2;
        z.vfxTick = (z, dt) => {
          const n = Math.round(dt * 90);
          for (let i = 0; i < n; i++) {
            const x = z.x + rand(-z.r, z.r), zz = z.z + rand(-z.r, z.r);
            V.emit({ x, y: rand(2, 4), z: zz, vx: Math.sin(wind) * 5, vy: -4, vz: Math.cos(wind) * 5, cell: Math.random() < 0.7 ? 'snow' : 'shard', color: 0xffffff, color1: ICE, size: rand(0.2, 0.45), life: 0.8, spin: 6, stretch: false });
          }
          if (Math.random() < dt * 8) V.emit({ x: z.x + rand(-z.r, z.r), y: 0.4, z: z.z + rand(-z.r, z.r), vx: Math.sin(wind) * 2, vz: Math.cos(wind) * 2, cell: 'smoke', color: 0xe8f8ff, size: 2, size1: 3.5, life: 1.4, alpha: 0.25 });
        };
      });
    },
    /* 命運突刺暴劫(大招):八道紫光從腳下炸開 */
    fateSpikes(G) {
      for (let i = 0; i < 8; i++) V.streak(G.p.x, G.p.z, i / 8 * Math.PI * 2, 6.6, 0xc0a0ff, { w: 0.8, life: 0.8 });
      V.shock(G.p.x, G.p.z, 3, 0xc0a0ff);
    },
    /* 烈火戰車:整個人裹著火衝出去,路上燒成一條火線 */
    fireChariot(G, c, m) {
      V.streak(m.from.x, m.from.z, c.aim, 6.5, FIRE, { w: 1.6, life: 0.8 });
      V.aura({ life: 0.4, every: 0.016, fn: (x, z) => {
        V.emit({ x: x + rand(-0.5, 0.5), y: rand(0.2, 1), z: z + rand(-0.5, 0.5), vy: rand(1, 2.5), cell: 'flame', rot: 0, color: 0xfff0b0, color1: FIRE, size: rand(0.8, 1.3), size1: 0.1, life: 0.45 });
      } });
      m.zones.forEach(z => { z.vfxTick = (z, dt) => { if (Math.random() < dt * 8) V.emit({ x: z.x + rand(-0.5, 0.5), y: 0.1, z: z.z + rand(-0.5, 0.5), vy: 1.5, cell: 'flame', rot: 0, color: 0xffd080, color1: FIRE, size: 0.7, size1: 0.05, life: 0.6 }); }; });
      V.soon({ t: 0.38, fn: () => V.shock(G.p.x, G.p.z, 2.2, FIRE) });
    },
    /* 曜日護盾:太陽的光罩,一亮讓周圍的怪睜不開眼 */
    sunShield(G) {
      V.dome(G.p.x, G.p.z, { r: 1.4, color: 0xffd060, life: 6, follow: true, op: 0.8 });
      V.flash(G.p.x, 1.2, G.p.z, 0xfff0c0, 10, 0.4, 'flare');
      V.light(G.p.x, G.p.z, 0xfff0b0, 6, 0.6);
    },
    /* 諸神黃昏‧曜日斬(大招):天上落下一道火柱,接著一刀燒穿整片 */
    ragnarok(G, c) {
      const p = ahead(G, c.aim, 3);
      V.pillar(p.x, p.z, { r: 2.2, h: 10, color: FIRE, life: 0.8 });
      V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 6, wide: 2.6, color: 0xff7a2a, hot: 0xfff0c0, thick: 0.55, dur: 0.18, life: 0.7, y: 0.6 });
      V.soon({ t: 0.12, fn: () => {
        V.burst(p.x, 0.5, p.z, { n: 40, cell: 'flame', rot: 0, color: 0xfff0b0, color1: FIRE, speed: 6, up: 1.2, size: 1.3, size1: 0.1, life: 0.8, grav: 2 });
        V.burst(p.x, 0.5, p.z, { n: 40, cell: 'spark', stretch: true, color: 0xffffff, color1: FIRE, speed: 14, size: 0.8, life: 0.6, grav: -8, drag: 2 });
        V.burst(p.x, 0.4, p.z, { n: 12, cell: 'smoke', color: 0x2a1810, speed: 2, up: 1, size: 2, size1: 3.6, life: 1.6, alpha: 0.5, blend: 1, grav: 0.6 });
        V.decal(p.x, p.z, { tex: 'crack', r: 4, r0: 3, color: 0xff7a20, life: 2.5, hold: true });
        V.light(p.x, p.z, 0xff7a30, 7, 1);
      } });
    },
    /* 戰神狂暴怒火(大招):全身冒紅色的怒焰 6 秒 */
    berserk(G) {
      V.pillar(G.p.x, G.p.z, { r: 1.1, h: 6, color: 0xff4020, life: 0.7, follow: true });
      V.aura({ life: 6, every: 0.03, fn: (x, z) => {
        const a = rand(0, 6.28);
        V.emit({ x: x + Math.sin(a) * 0.55, y: rand(0.1, 0.6), z: z + Math.cos(a) * 0.55, vy: rand(1.8, 3), cell: 'flame', rot: 0, color: 0xffb080, color1: 0xc01010, size: rand(0.5, 0.9), size1: 0.05, life: 0.5 });
      } });
    },
    /* 風之軌跡:身邊一圈旋風,每一下推開都看得到風圈 */
    windTrail(G) {
      V.aura({ life: 4, every: 0.025, fn: (x, z, dt, k) => {
        const a = G.time * 9 + rand(0, 0.4);
        V.emit({ x: x + Math.sin(a) * 1.6, y: rand(0.2, 1.2), z: z + Math.cos(a) * 1.6, vx: Math.cos(a) * 4, vz: -Math.sin(a) * 4, vy: 0.6, cell: 'wisp', color: 0xffffff, color1: WIND, size: 0.9, life: 0.35, spin: -8 });
      } });
    },
    /* 連鎖風暴交響曲(大招):雷雲在頭上亮起,閃電一條接一條 */
    stormSym(G) {
      V.circle(G.p.x, G.p.z, { r: 3, color: 0x9ab8ff, life: 1.2, spin: 2 });
      for (let k = 0; k < 3; k++) V.soon({ t: k * 0.18, fn: () => {
        V.flash(G.p.x, 5, G.p.z, 0xc8d8ff, 9, 0.2);
        V.zap(G.p.x + rand(-1, 1), 7, G.p.z + rand(-1, 1), G.p.x, 0.9, G.p.z, 0x9ab8ff, { w: 0.4, branches: 3 });
      } });
    },
    /* 白馬躍遷:白光衝過去,落地一圈聖光 */
    whiteHorse(G, c, m) {
      ArcVfxSkill.blink(G, c, m);
      V.pillar(G.p.x, G.p.z, { r: 1.3, h: 7, color: 0xffffff, life: 0.7 });
      V.burst(G.p.x, 0.5, G.p.z, { n: 20, cell: 'star', color: 0xffffff, color1: HOLY, speed: 5, up: 1, size: 0.4, life: 0.7 });
    },
    /* 世界樹之涅槃(大招):腳下長出光的世界樹,每隻怪身上都落下一道聖光 */
    nirvana(G) {
      V.pillar(G.p.x, G.p.z, { r: 2, h: 12, color: 0xc8ffb0, life: 1.6 });
      spiral(G, 0x9fe07a, { cell: 'leaf', blend: true, c0: 0xe8ffd0, life: 1.4, r: 1.6, up: 5 });
      V.circle(G.p.x, G.p.z, { r: 7, color: 0xb8f0a0, life: 2, reveal: 0.4, spin: 0.4 });
      G.enemies.forEach(e => {
        V.pillar(e.x, e.z, { r: 0.6, h: 7, color: HOLY, life: 0.7 });
        V.elemBurst(e.x, 0.8, e.z, 'holy', 1.2);
      });
      V.light(G.p.x, G.p.z, 0xe8ffd0, 6, 1.4);
    },
    /* 巨人的枷鎖:石刺一路冒出,刺中的怪身上纏一圈灰色鎖鏈 ᚦ */
    giantChain(G, c) {
      V.streak(G.p.x, G.p.z, c.aim, 7.4, 0xb8a070, { w: 0.9, life: 0.6 });
      for (let i = 0; i < 8; i++) V.soon({ t: i * 0.05, fn: () => {
        const p = ahead(G, c.aim, 1 + i * 0.8);
        V.burst(p.x, 0.2, p.z, { n: 6, cell: 'shard', color: 0xe8dcc0, color1: 0x7a6a50, speed: 3, up: 3, size: 0.3, life: 0.6, grav: -14, spin: 8 });
      } });
      V.glyph(G.p.x, 2.2, G.p.z, 'ᚦ', 0xd8c890, { size: 1.2, life: 0.9, rise: 0.5 });
      V.soon({ t: 0.45, fn: () => G.enemies.forEach(e => {
        if (!(e.st.weaken && e.st.weaken.t > 3.4)) return;
        V.circle(e.x, e.z, { r: e.r * 1.6, color: 0xa09070, life: 1, spin: 3 });
      }) });
    },
    /* 歡愉的饋贈:粉金色的絲帶把怪拉過來,身前一陣小花雨 */
    joyGift(G, c) {
      const p = ahead(G, c.aim, 1.3);
      V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 7, wide: 1.8, color: 0xffb0d8, hot: 0xffffff, thick: 0.25, dur: 0.2, life: 0.5, y: 0.5 });
      V.burst(p.x, 1, p.z, { n: 24, cell: 'rose', color: 0xffe0f0, color1: 0xff8ac0, speed: 3, up: 3, size: 0.35, life: 1, grav: -5, spin: 6, blend: 1 });
      V.burst(p.x, 1, p.z, { n: 12, cell: 'twinkle', color: 0xffffff, color1: GOLD, speed: 4, up: 2, size: 0.3, life: 0.7 });
      V.glyph(p.x, 2, p.z, 'ᚹ', 0xffd0e8, { size: 1.1, life: 0.9, rise: 0.6 });
    },
    /* 破曉輪迴:腳下一道晨光往上捲,換來的牌化成光點飛進手裡 */
    dawnCycle(G) {
      V.pillar(G.p.x, G.p.z, { r: 1, h: 6, color: 0xffd8a0, life: 0.8, follow: true });
      spiral(G, 0xffc070, { cell: 'twinkle', c0: 0xffffff, life: 0.8, r: 0.9, up: 4 });
      V.burst(G.p.x, 0.4, G.p.z, { n: 10, cell: 'smoke', color: 0x8a2020, speed: 1.5, up: 1, size: 0.6, size1: 1.2, life: 0.7, alpha: 0.35, blend: 1 });
      V.glyph(G.p.x, 2.4, G.p.z, 'ᛞ', 0xfff0c0, { size: 1.3, life: 1, rise: 0.7 });
      V.light(G.p.x, G.p.z, 0xffe0a0, 4, 0.6);
    }
  });
})();
