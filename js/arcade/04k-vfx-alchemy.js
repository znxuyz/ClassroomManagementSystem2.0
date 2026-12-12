/* ============================================
   秘儀地城 · 煉金術的特效
   ────────────────────────────────────────────
   調性:實驗室 —— 翡翠綠、琥珀、紅銅。出手時頭上一個燒瓶冒泡、
   腳下齒輪在轉;打中時濺出藥水與泡泡;招式是丟出去碎掉的燒瓶、
   冒泡的池子、蒸氣、齒輪陣、金屬的火花,大成時是渡鴉、白鴿、
   黃金日輪與不死鳥。
============================================ */

(() => {
  const V = ArcVfx;
  const rand = (a, b) => a + Math.random() * (b - a);
  const EMERALD = 0x3ad89a, AMBER = 0xffb040, COPPER = 0xd8804a, GOLD = 0xffd860, SILVER = 0xd8e0f0;
  const ST = { prima: GOLD, metal: 0xb8c4d8, nigredo: 0x9a7ad8, albedo: 0xe8f4ff, citrin: 0xf0c040, rubedo: 0xff6060 };

  /* ─── 畫出來的圖 ─── */
  /* 燒瓶:玻璃(淡青描邊、反光)+ 裡面的藥水(白色,用 Sprite 的顏色染) */
  const flaskTex = () => V.paint('alflask', 128, 160, (g, w, h) => {
    const cx = w / 2, cy = h * 0.64, R = 44;
    /* 藥水 */
    g.save();
    g.beginPath(); g.arc(cx, cy, R - 4, 0, 6.283); g.clip();
    const lq = g.createLinearGradient(0, cy - 10, 0, cy + R);
    lq.addColorStop(0, 'rgba(255,255,255,.95)'); lq.addColorStop(1, 'rgba(200,200,200,.95)');
    g.fillStyle = lq; g.fillRect(cx - R, cy - 8, R * 2, R * 2);
    g.fillStyle = 'rgba(255,255,255,.7)';
    for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(cx - 20 + i * 8, cy + 6 + (i % 3) * 8, 3 + (i % 2) * 2, 0, 6.283); g.fill(); }
    g.restore();
    /* 玻璃 */
    g.strokeStyle = 'rgba(220,250,255,.95)'; g.lineWidth = 5;
    g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2 + 0.38, Math.PI * 1.5 - 0.38); g.stroke();
    g.beginPath(); g.moveTo(cx - 16, cy - R + 6); g.lineTo(cx - 14, 22); g.moveTo(cx + 16, cy - R + 6); g.lineTo(cx + 14, 22); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 20, 20); g.lineTo(cx + 20, 20); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4;
    g.beginPath(); g.arc(cx, cy, R - 12, Math.PI * 1.05, Math.PI * 1.35); g.stroke();
  });
  const flaskGlass = () => V.paint('alflaskglass', 128, 160, (g, w, h) => {
    const cx = w / 2, cy = h * 0.64, R = 44;
    g.strokeStyle = 'rgba(220,250,255,.95)'; g.lineWidth = 5;
    g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2 + 0.38, Math.PI * 1.5 - 0.38); g.stroke();
    g.beginPath(); g.moveTo(cx - 16, cy - R + 6); g.lineTo(cx - 14, 22); g.moveTo(cx + 16, cy - R + 6); g.lineTo(cx + 14, 22); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 20, 20); g.lineTo(cx + 20, 20); g.stroke();
  });

  /* 鳥(渡鴉、白鴿、不死鳥):展翅的剪影,白色拿來染 */
  const birdTex = () => V.paint('albird', 256, 160, (g, w, h) => {
    g.fillStyle = '#fff';
    g.beginPath();
    g.moveTo(w / 2, h * 0.55);
    g.bezierCurveTo(w * 0.38, h * 0.3, w * 0.2, h * 0.2, 0, h * 0.28);
    g.bezierCurveTo(w * 0.18, h * 0.38, w * 0.26, h * 0.5, w * 0.3, h * 0.62);
    g.bezierCurveTo(w * 0.38, h * 0.62, w * 0.44, h * 0.68, w * 0.47, h * 0.9);
    g.lineTo(w / 2, h * 0.78); g.lineTo(w * 0.53, h * 0.9);
    g.bezierCurveTo(w * 0.56, h * 0.68, w * 0.62, h * 0.62, w * 0.7, h * 0.62);
    g.bezierCurveTo(w * 0.74, h * 0.5, w * 0.82, h * 0.38, w, h * 0.28);
    g.bezierCurveTo(w * 0.8, h * 0.2, w * 0.62, h * 0.3, w / 2, h * 0.55);
    g.fill();
    g.beginPath(); g.arc(w / 2, h * 0.5, 10, 0, 6.283); g.fill();
  });

  /* ─── 小工具 ─── */
  /* 地上一個會轉的齒輪(o: r life spin color follow alpha) */
  const gear = (x, z, o) => {
    const mat = V.basic(V.tex('gear'), o.color == null ? COPPER : o.color);
    const m = new THREE.Mesh(V.plane(), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.07, z);
    m.renderOrder = 6;
    const r = o.r || 1, a0 = o.alpha == null ? 0.8 : o.alpha, G = V.G, ox = o.ox || 0, oz = o.oz || 0;
    return V.add(m, o.life || 1, (k, dt) => {
      m.scale.setScalar(r * 2 * (0.6 + 0.4 * Math.min(1, k / 0.15)));
      m.rotation.z += (o.spin == null ? 2 : o.spin) * dt;
      mat.opacity = a0 * Math.min(1, k / 0.1) * Math.min(1, (1 - k) / 0.25);
      if (o.follow && G) m.position.set(G.p.x + ox, 0.07, G.p.z + oz);
    }, { mat });
  };

  /* 燒瓶在頭上冒泡,最後「啵」一聲碎掉 */
  const flask = (x, z, color, o) => {
    o = o || {};
    const size = o.size || 1, life = o.life || 0.8, y = o.y == null ? 2.4 : o.y, G = V.G;
    const glass = V.sprite(flaskGlass(), x, y, z, { add: true, color: 0xdffaff, w: 0.8 * size, h: 1 * size, life, update: (k, dt, s) => {
      if (o.follow && G) s.position.set(G.p.x + (o.dx || 0), y + 0.2 * k, G.p.z);
      s.material.rotation = Math.sin(k * 20) * 0.1;
      s.material.opacity = k > 0.8 ? 0 : 1;
    } });
    V.sprite(flaskTex(), x, y, z, { color, w: 0.8 * size, h: 1 * size, life, update: (k, dt, s, it) => {
      if (o.follow && G) s.position.set(G.p.x + (o.dx || 0), y + 0.2 * k, G.p.z);
      s.material.rotation = Math.sin(k * 20) * 0.1;
      it.mat.opacity = k > 0.8 ? 0 : 1;
      if (Math.random() < 0.5) V.emit({ x: s.position.x + rand(-0.1, 0.1), y: s.position.y + 0.4 * size, z: s.position.z, vy: rand(0.6, 1.2), cell: 'bubble', color: 0xffffff, color1: color, size: 0.22 * size, size1: 0.35 * size, life: 0.5 });
      if (!it._b && k > 0.8) {
        it._b = true;
        const p = s.position;
        V.burst(p.x, p.y, p.z, { n: 8 * size, cell: 'shard', color: 0xffffff, color1: 0xbff4ff, speed: 3.5, up: 1, size: 0.3, life: 0.5, grav: -10, spin: 10, blend: 1 });
        V.burst(p.x, p.y, p.z, { n: 8 * size, cell: 'drop', color: 0xffffff, color1: color, speed: 2.5, up: 1, size: 0.3, life: 0.5, grav: -10, rot: 0 });
        V.emit({ x: p.x, y: p.y, z: p.z, cell: 'smoke', color, size: 0.8 * size, size1: 1.6 * size, life: 0.6, alpha: 0.5 });
      }
    } });
    return glass;
  };

  /* 丟一個燒瓶到 (x1,z1):轉著飛過去、碎掉、濺出藥水。t 秒後到 */
  const throwFlask = (x0, z0, x1, z1, color, t, onHit) => {
    V.sprite(flaskTex(), x0, 1, z0, { color, w: 0.6, h: 0.75, life: t, update: (k, dt, s) => {
      s.position.set(x0 + (x1 - x0) * k, 1 + Math.sin(k * Math.PI) * 2, z0 + (z1 - z0) * k);
      s.material.rotation = k * 12;
      if (Math.random() < 0.6) V.emit({ x: s.position.x, y: s.position.y, z: s.position.z, cell: 'bubble', color: 0xffffff, color1: color, size: 0.2, life: 0.4 });
    } });
    V.later(t, () => {
      V.burst(x1, 0.6, z1, { n: 12, cell: 'shard', color: 0xffffff, color1: 0xbff4ff, speed: 5, up: 1.5, size: 0.35, life: 0.6, grav: -12, spin: 12, blend: 1 });
      V.burst(x1, 0.5, z1, { n: 16, cell: 'drop', color: 0xffffff, color1: color, speed: 4, up: 2, size: 0.4, life: 0.6, grav: -12, rot: 0 });
      V.decal(x1, z1, { tex: 'disc', r: 1.6, r0: 0.4, color, life: 1, alpha: 0.6 });
      if (onHit) onHit();
    });
  };

  /* 池子在冒泡(地形用):o: color rate vapor */
  const bubbling = (z, color, o) => {
    o = o || {};
    z.vfxTick = (z, dt) => {
      if (Math.random() < dt * (o.rate || 12)) {
        const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
        V.emit({ x: z.x + Math.sin(a) * d, y: 0.1, z: z.z + Math.cos(a) * d, vy: rand(0.4, 1.2), cell: 'bubble', color: 0xffffff, color1: color, size: 0.25, size1: o.big || 0.6, life: rand(0.5, 1) });
      }
      if (o.vapor && Math.random() < dt * 4) {
        const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
        V.emit({ x: z.x + Math.sin(a) * d, y: 0.3, z: z.z + Math.cos(a) * d, vy: 0.8, cell: 'smoke', color: o.vapor, size: 0.8, size1: 1.8, life: 1.2, alpha: 0.35, fadeIn: 0.2 });
      }
    };
  };

  /* 鳥(Sprite)飛過:從 (x,z) 往 ang 方向飛 d 遠 */
  const bird = (x, z, ang, d, color, o) => {
    o = o || {};
    const life = o.life || 1, y = o.y || 2, size = o.size || 1.2, add = o.add !== false;
    V.sprite(birdTex(), x, y, z, { add, color, w: size, h: size * 0.62, life, update: (k, dt, s, it) => {
      s.position.set(x + Math.sin(ang) * d * k, y + Math.sin(k * Math.PI) * 0.6, z + Math.cos(ang) * d * k);
      s.scale.y = size * 0.62 * (0.5 + 0.5 * Math.abs(Math.sin(k * 20)));
      it.mat.opacity = Math.min(1, k / 0.1) * Math.min(1, (1 - k) / 0.25);
      if (o.trail) o.trail(s.position);
    } });
  };

  const stOf = ctx => {
    const def = ctx.def || {};
    if (def.st) return def.st;
    if (ctx.kind !== 'combo') return def.cat;
    const deck = arcDeck('alchemy');
    const first = (ctx.cards || [])[0];
    return (deck.cards.find(c => c.id === first) || {}).cat;
  };

  /* ═════════ 流派風格 ═════════ */
  V.THEMES.alchemy = {
    cast(G, ctx) {
      const def = ctx.def || {};
      const col = ST[stOf(ctx)] || EMERALD;
      if (ctx.kind === 'combo') {
        const n = Math.min(3, (ctx.cards || []).length || 2);
        for (let i = 0; i < n; i++) flask(G.p.x, G.p.z, col, { follow: true, dx: (i - (n - 1) / 2) * 0.95, size: 1.15, life: def.ult ? 1.1 : 0.85 });
        gear(G.p.x, G.p.z, { r: def.ult ? 2.6 : 1.8, life: def.ult ? 1.4 : 1, spin: 2, color: COPPER, follow: true });
        gear(G.p.x, G.p.z, { r: def.ult ? 1.4 : 0.9, life: def.ult ? 1.4 : 1, spin: -4, color: AMBER, follow: true, alpha: 0.7 });
      } else {
        flask(G.p.x, G.p.z, col, { follow: true, size: 1.35 });
        gear(G.p.x, G.p.z, { r: 1.2, life: 0.8, spin: 3, color: COPPER, follow: true, alpha: 0.6 });
      }
    },
    hit(x, y, z, info) {
      V.burst(x, y, z, { n: 3, cell: 'drop', color: 0xffffff, color1: EMERALD, speed: 2.5, up: 1.5, size: 0.25, life: 0.4, grav: -10, rot: 0 });
      if (Math.random() < 0.3) V.emit({ x, y, z, vx: rand(-2, 2), vy: 2.5, vz: rand(-2, 2), cell: 'gear', color: 0xffe0c0, color1: COPPER, size: 0.35, life: 0.6, spin: 8, grav: -8, blend: 1 });
    },
    trail(b) {
      V.emit({ x: b.x + rand(-0.15, 0.15), y: 0.8, z: b.z + rand(-0.15, 0.15), vy: rand(0.2, 0.8), cell: 'bubble', color: 0xffffff, color1: b.color || EMERALD, size: 0.22, size1: 0.35, life: 0.5 });
    },
    zone(z) {
      const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
      V.emit({ x: z.x + Math.sin(a) * d, y: 0.1, z: z.z + Math.cos(a) * d, vy: rand(0.3, 0.9), cell: 'bubble', color: 0xffffff, color1: z.color || EMERALD, size: 0.2, size1: 0.45, life: 0.8 });
    }
  };

  /* ═════════ 每一招 ═════════ */
  Object.assign(ArcVfxSkill, {
    /* ═══ 三原質 ═══ */
    /* 硫:丟出一瓶黃色的硫,碎掉時起火,地上冒黃煙 */
    alSulfur(G, c, m) {
      m.zones.forEach(z => {
        throwFlask(G.p.x, G.p.z, z.x, z.z, 0xffd040, 0.2, () => V.elemBurst(z.x, 0.6, z.z, 'fire', 1.6));
        bubbling(z, 0xffc030, { vapor: 0xd8c040, rate: 8 });
      });
    },
    /* 汞:三道銀色的水銀,一路滴下會滾動的銀珠 */
    alAzoth(G, c) {
      V.aura({ life: 0.4, every: 0.05, fn: () => G.bullets.forEach(b => {
        if (b.card !== 'azoth' || b.vfxTrail) return;
        b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-1, 1), vy: rand(-1, 0.5), vz: rand(-1, 1), cell: 'drop', color: 0xffffff, color1: SILVER, size: 0.3, life: 0.5, grav: -8, rot: 0 });
      }) });
    },
    /* 鹽:身邊一圈白色鹽晶,護盾像結晶一樣亮 */
    alSalt(G, c, m) {
      V.dome(G.p.x, G.p.z, { r: 1.3, color: 0xf0f4ff, life: 1, op: 0.6, follow: true });
      m.zones.forEach(z => {
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 10) {
            const a = rand(0, 6.28);
            V.emit({ x: z.x + Math.sin(a) * z.r, y: 0.1, z: z.z + Math.cos(a) * z.r, vy: 1, cell: 'hex', color: 0xffffff, color1: 0xd8e4ff, size: 0.4, size1: 0.1, life: 0.7, spin: 2 });
          }
        };
      });
    },

    /* ═══ 七金屬 ═══ */
    /* 鉛:一顆又重又慢的灰色鉛球,拖著黑煙,落地時砸出裂痕 */
    alLead(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, vy: 0.4, cell: 'smoke', color: 0x707888, color1: 0x2a2e38, size: 0.7, size1: 1.3, life: 0.6, alpha: 0.5 });
        b.vfxEnd = b => { V.decal(b.x, b.z, { tex: 'crack', r: 1.2, r0: 1, color: 0x9098a8, life: 1.2, hold: true }); V.shock(b.x, b.z, 1.4, 0x9098a8); };
      });
    },
    /* 錫:身上一層錫色的護罩,腳下的齒輪轉六秒 */
    alTin(G) {
      V.dome(G.p.x, G.p.z, { r: 1.3, color: 0xc8d4e8, life: 1.2, op: 0.7, follow: true });
      gear(G.p.x, G.p.z, { r: 1.4, life: 6, spin: 1.2, color: 0xb8c4d8, follow: true, alpha: 0.45 });
    },
    /* 鐵:七片鐵屑噴出去,帶著鏽紅的火花 */
    alIron(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, cell: 'spark', stretch: true, vx: b.vx * 0.2, vz: b.vz * 0.2, color: 0xffd0a0, color1: 0xc05a30, size: 0.5, size1: 0.1, life: 0.2 });
      });
      V.burst(G.p.x + Math.sin(c.aim) * 0.8, 0.8, G.p.z + Math.cos(c.aim) * 0.8, { n: 12, cell: 'spark', stretch: true, color: 0xffe0a0, color1: 0xff7030, speed: 7, size: 0.4, life: 0.25, drag: 3 });
    },
    /* 銅:紅銅色的光把身體補回來,最近的敵人頭上冒出愛心 */
    alCopper(G) {
      V.emit({ x: G.p.x, y: 1, z: G.p.z, cell: 'glow', color: COPPER, size: 3, size1: 4, life: 0.6, alpha: 0.6 });
      V.burst(G.p.x, 0.5, G.p.z, { n: 10, cell: 'twinkle', color: 0xffffff, color1: COPPER, speed: 1.5, up: 3, size: 0.35, life: 0.8 });
      const t = G.nearest(G.p.x, G.p.z, 7);
      if (t) {
        V.zap(G.p.x, 1, G.p.z, t.x, 1, t.z, 0xff9a70, { life: 0.3, quiet: true });
        V.aura({ life: 2, every: 0.15, follow: false, x: 0, z: 0, fn: () => { if (t.hp > 0) V.emit({ x: t.x + rand(-0.3, 0.3), y: 1.4, z: t.z, vy: 1, cell: 'heart', color: 0xffd0c0, color1: 0xff7a90, size: 0.45, life: 0.7, rot: 0 }); } });
      }
    },
    /* 水銀:一滴銀色的水銀濺開,連鎖的銀光彈過去 */
    alQuick(G) {
      V.burst(G.p.x, 1, G.p.z, { n: 12, cell: 'drop', color: 0xffffff, color1: SILVER, speed: 3, up: 2, size: 0.35, life: 0.6, grav: -10, rot: 0 });
    },
    /* 銀:一彎月亮在敵人頭上亮起,下面結出一片冰 */
    alSilver(G, c) {
      const pt = arcTargetPoint(G, c.aim, 4);
      V.emit({ x: pt.x, y: 3, z: pt.z, cell: 'moon', color: 0xffffff, color1: SILVER, size: 1.6, life: 0.9, rot: -0.4 });
      V.elemBurst(pt.x, 0.5, pt.z, 'ice', 1.6);
      V.decal(pt.x, pt.z, { tex: 'crack', r: 1.8, r0: 1.5, color: 0xbfe8ff, life: 1.5, hold: true });
    },
    /* 金:一道太陽金的光穿過去,路上撒金粉 */
    alGold(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => {
          V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-1, 1), vy: rand(0, 1.5), vz: rand(-1, 1), cell: 'twinkle', color: 0xffffff, color1: GOLD, size: 0.35, life: 0.5 });
          if (Math.random() < 0.3) V.emit({ x: b.x, y: 0.8, z: b.z, vy: 2, cell: 'coin', color: 0xffe080, size: 0.3, life: 0.6, grav: -12, spin: 10, blend: 1 });
        };
      });
    },

    /* ═══ 黑化 ═══ */
    /* 煅燒:腳下一圈燒起來的火,燒剩的灰往上飄 */
    alCalcine(G) {
      for (let i = 0; i < 28; i++) {
        const a = i / 28 * Math.PI * 2;
        V.emit({ x: G.p.x + Math.sin(a) * 2.2, y: 0.2, z: G.p.z + Math.cos(a) * 2.2, vy: rand(1.5, 3), cell: 'flame', color: 0xffe0a0, color1: 0xff5020, size: 0.9, size1: 0.2, life: 0.6, rot: 0 });
      }
      V.burst(G.p.x, 0.3, G.p.z, { n: 16, cell: 'dot', color: 0x3a3030, speed: 2, up: 3, size: 0.2, life: 1.2, grav: 0.5, blend: 1 });
      V.decal(G.p.x, G.p.z, { tex: 'crack', r: 2.4, r0: 2, color: 0xff6030, life: 1.2, hold: true });
    },
    /* 溶解:地上一灘綠色的酸,滋滋冒泡冒煙 */
    alDissolve(G, c, m) {
      m.zones.forEach(z => {
        throwFlask(G.p.x, G.p.z, z.x, z.z, 0xa0e060, 0.2);
        bubbling(z, 0xa0e060, { vapor: 0x80c040, rate: 16 });
      });
    },
    /* 腐化:一團紫黑色的腐氣追過去 */
    alPutrefy(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => {
          V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-0.4, 0.4), vy: 0.3, vz: rand(-0.4, 0.4), cell: 'smoke', color: 0x6a4a90, color1: 0x1a0c2a, size: 0.7, size1: 1.4, life: 0.6, alpha: 0.6 });
          if (Math.random() < 0.3) V.emit({ x: b.x + rand(-0.5, 0.5), y: 1, z: b.z + rand(-0.5, 0.5), vx: rand(-2, 2), vz: rand(-2, 2), cell: 'dot', color: 0x101010, size: 0.15, life: 0.4, blend: 1 });
        };
        b.vfxEnd = b => V.burst(b.x, 0.8, b.z, { n: 10, cell: 'bubble', color: 0xd8c0ff, color1: 0x6a4a90, speed: 2, up: 1.5, size: 0.35, life: 0.7 });
      });
    },

    /* ═══ 白化 ═══ */
    /* 分離:白光與黑煙從身上往兩邊分開炸出去 */
    alSeparate(G) {
      for (let i = 0; i < 24; i++) {
        const a = i / 24 * Math.PI * 2, white = i % 2 === 0, sp = white ? 8 : 5;
        V.emit({ x: G.p.x, y: 0.8, z: G.p.z, vx: Math.sin(a) * sp, vz: Math.cos(a) * sp, vy: white ? 1 : 0, cell: white ? 'wisp' : 'smoke', color: white ? 0xffffff : 0x404050, color1: white ? 0xe8f4ff : 0x101018, size: white ? 0.6 : 0.8, size1: 0.2, life: 0.45, drag: 2, alpha: white ? 1 : 0.5 });
      }
      V.decal(G.p.x, G.p.z, { tex: 'ring', r: 3, r0: 0.5, color: 0xe8f4ff, life: 0.45 });
    },
    /* 蒸餾:水氣從地上升起,在頭上凝成水滴落下來 */
    alDistill(G) {
      V.aura({ life: 0.8, every: 0.02, fn: (x, z, dt, k) => {
        const a = rand(0, 6.28), d = rand(0.5, 2.5);
        if (k < 0.6) V.emit({ x: x + Math.sin(a) * d, y: 0.2, z: z + Math.cos(a) * d, vx: -Math.sin(a) * d, vz: -Math.cos(a) * d, vy: 3, cell: 'smoke', color: 0xe0f4ff, size: 0.5, size1: 0.9, life: 0.6, alpha: 0.4 });
        else V.emit({ x: x + rand(-0.6, 0.6), y: 2.8, z: z + rand(-0.6, 0.6), vy: -2, cell: 'drop', color: 0xffffff, color1: 0x9ad8ff, size: 0.35, life: 0.6, grav: -10, rot: 0 });
      } });
      V.decal(G.p.x, G.p.z, { tex: 'ring', r: 2.5, r0: 0.5, color: 0xd0f0ff, life: 0.5 });
    },
    /* 昇華:原地化成一股白煙往上飄,在目的地結晶出現 */
    alSublime(G, c, m) {
      const f = m.from;
      V.burst(f.x, 0.5, f.z, { n: 18, cell: 'smoke', color: 0xffffff, color1: 0xd8e8ff, speed: 1.5, up: 5, size: 0.8, size1: 1.6, life: 1, alpha: 0.45 });
      V.burst(G.p.x, 0.5, G.p.z, { n: 12, cell: 'hex', color: 0xffffff, color1: 0xc8e0ff, speed: 3, up: 1, size: 0.4, life: 0.6, spin: 4 });
      V.streak(f.x, f.z, Math.atan2(G.p.x - f.x, G.p.z - f.z), Math.hypot(G.p.x - f.x, G.p.z - f.z), 0xe8f4ff, { w: 0.8, life: 0.4 });
    },

    /* ═══ 黃化 ═══ */
    /* 結合:一金一銀兩顆光球繞著轉,轉進中間合成一道閃光 */
    alConjoin(G, c) {
      const pt = arcTargetPoint(G, c.aim, 4);
      V.aura({ life: 0.4, every: 0.012, follow: false, x: pt.x, z: pt.z, fn: (x, z, dt, k) => {
        for (let i = 0; i < 2; i++) {
          const a = k * 14 + i * Math.PI, r = 2 * (1 - k);
          V.emit({ x: x + Math.sin(a) * r, y: 1, z: z + Math.cos(a) * r, cell: 'glow', color: i ? SILVER : GOLD, size: 0.8, size1: 0.2, life: 0.25 });
        }
      } });
      V.later(0.4, () => { V.flash(pt.x, 1, pt.z, 0xfff0c0, 5, 0.3, 'flare'); V.decal(pt.x, pt.z, { tex: 'ring', r: 2, r0: 0.3, color: 0xf0c040, life: 0.4 }); });
    },
    /* 發酵:一池黃色的泡沫越冒越大 */
    alFerment(G, c, m) {
      m.zones.forEach(z => {
        throwFlask(G.p.x, G.p.z, z.x, z.z, 0xe0d060, 0.2);
        bubbling(z, 0xe0d060, { big: 1.1, rate: 18 });
      });
    },
    /* 凝結:琥珀色的晶體從外往內長,把敵人凍在裡面 */
    alCoagulate(G, c) {
      const pt = arcTargetPoint(G, c.aim, 4);
      V.decal(pt.x, pt.z, { tex: 'ring', r: 0.3, r0: 2.4, color: AMBER, life: 0.35, ease: 'lin' });
      V.later(0.25, () => {
        V.burst(pt.x, 0.3, pt.z, { n: 18, cell: 'shard', color: 0xfff0c0, color1: AMBER, speed: 3, up: 2, size: 0.5, life: 0.8, grav: -8, spin: 6, blend: 1 });
        V.decal(pt.x, pt.z, { tex: 'disc', r: 2, r0: 1.5, color: AMBER, life: 1.2, alpha: 0.5, hold: true });
      });
    },

    /* ═══ 紅化 ═══ */
    /* 固定:地上一圈紅色的鎖鏈陣,身上一層紅色的硬殼 */
    alFixate(G) {
      gear(G.p.x, G.p.z, { r: 3, life: 1, spin: 0.6, color: 0xff6060 });
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2;
        V.emit({ x: G.p.x + Math.sin(a) * 3, y: 0.3, z: G.p.z + Math.cos(a) * 3, vx: -Math.sin(a) * 4, vz: -Math.cos(a) * 4, cell: 'hex', color: 0xffd0d0, color1: 0xff5050, size: 0.45, life: 0.5, spin: 4 });
      }
      V.dome(G.p.x, G.p.z, { r: 1.2, color: 0xff7070, life: 1, op: 0.55, follow: true });
    },
    /* 增殖:紅色的球一邊飛一邊分出小球 */
    alMultiply(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => {
          V.emit({ x: b.x, y: 0.8, z: b.z, cell: 'glow', color: 0xff5050, size: 0.8, size1: 0.2, life: 0.25 });
          if (Math.random() < 0.25) V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-2, 2), vy: rand(0, 1), vz: rand(-2, 2), cell: 'glow', color: 0xffa0a0, size: 0.4, size1: 0.1, life: 0.4 });
        };
      });
    },
    /* 投射:一顆燒紅的彈穿過去,盡頭炸開 */
    alProject(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, vy: 0.6, cell: 'flame', color: 0xffe0a0, color1: 0xff3030, size: 0.8, size1: 0.2, life: 0.3, rot: 0 });
        b.vfxEnd = b => { V.elemBurst(b.x, 0.8, b.z, 'fire', 1.8); V.decal(b.x, b.z, { tex: 'ring', r: 1.8, r0: 0.3, color: 0xff6040, life: 0.4 }); };
      });
    },

    /* ═══ 金屬嬗變 ═══ */
    /* 灰錫重錘:一顆巨大的灰色鉛錘從天上砸下來 */
    acPewter(G, c, m) {
      m.fx.forEach(f => {
        const p = f.mesh.position;
        V.emit({ x: p.x, y: 7, z: p.z, vy: -7 / 0.25, cell: 'glow', color: 0x9098a8, size: 3, life: 0.25 });
        V.emit({ x: p.x, y: 7, z: p.z, vy: -7 / 0.25, cell: 'hex', color: 0xd8e0f0, color1: 0x8890a0, size: 2, life: 0.25, rot: 0, blend: 1 });
        V.later(0.25, () => {
          V.shock(p.x, p.z, 2.5, 0x9098a8);
          V.decal(p.x, p.z, { tex: 'crack', r: 2.4, r0: 2, color: 0x9098a8, life: 1.5, hold: true });
          V.burst(p.x, 0.3, p.z, { n: 14, cell: 'smoke', color: 0x9098a8, speed: 3, size: 0.9, size1: 1.6, life: 0.8, alpha: 0.4, flat: true });
        });
      });
      V.dome(G.p.x, G.p.z, { r: 1.2, color: 0xb8c4d8, life: 0.8, op: 0.5, follow: true });
    },
    /* 百煉鋼:身前一陣打鐵的火花,十二根鋼針連發 */
    acSteel(G, c) {
      gear(G.p.x, G.p.z, { r: 1.5, life: 0.8, spin: 6, color: 0xc8d0e0, follow: true });
      V.aura({ life: 0.5, every: 0.02, fn: (x, z) => {
        const a = c.aim + rand(-0.5, 0.5);
        V.emit({ x: x + Math.sin(c.aim) * 0.7, y: 0.9, z: z + Math.cos(c.aim) * 0.7, vx: Math.sin(a) * 9, vy: rand(0, 2), vz: Math.cos(a) * 9, cell: 'spark', stretch: true, color: 0xffffff, color1: 0xffb060, size: 0.4, life: 0.2, grav: -10 });
      } });
    },
    /* 青銅巨人:兩個大齒輪在身邊咬合轉動,一圈青銅色的護盾 */
    acBronze(G) {
      gear(G.p.x, G.p.z, { r: 1.6, life: 5, spin: 1.5, color: 0xd08a50, follow: true, alpha: 0.7 });
      gear(G.p.x, G.p.z, { r: 0.8, life: 5, spin: -3, color: AMBER, follow: true, ox: 1.6, oz: 1, alpha: 0.6 });
      gear(G.p.x, G.p.z, { r: 0.8, life: 5, spin: -3, color: AMBER, follow: true, ox: -1.6, oz: 1, alpha: 0.6 });
      V.dome(G.p.x, G.p.z, { r: 1.4, color: 0xd08a50, life: 1.2, op: 0.6, follow: true });
    },
    /* 汞齊:銅與汞混在一起濺開,連鎖的光比水銀更長 */
    acAmalgam(G) {
      V.burst(G.p.x, 1, G.p.z, { n: 10, cell: 'drop', color: 0xffffff, color1: SILVER, speed: 3, up: 2, size: 0.35, life: 0.6, grav: -10, rot: 0 });
      V.burst(G.p.x, 1, G.p.z, { n: 10, cell: 'drop', color: 0xffd0b0, color1: COPPER, speed: 3, up: 2, size: 0.35, life: 0.6, grav: -10, rot: 0 });
    },
    /* 月華:頭上一輪大月亮,月光一圈把敵人凍住 */
    acLunar(G) {
      V.emit({ x: G.p.x, y: 3.6, z: G.p.z, cell: 'moon', color: 0xffffff, color1: 0xd8e8ff, size: 2.6, life: 1.2, rot: -0.4 });
      V.flash(G.p.x, 3.6, G.p.z, 0xd8e8ff, 4, 1);
      V.shock(G.p.x, G.p.z, 3, 0xd8e8ff);
      V.burst(G.p.x, 0.5, G.p.z, { n: 20, cell: 'snow', color: 0xffffff, color1: 0xbfe8ff, speed: 4, up: 1, size: 0.4, life: 0.9, spin: 3 });
    },
    /* 琥珀金:一金一銀兩道光並排掃出去 */
    acElectrum(G, c) {
      [[c.aim - 0.25, GOLD], [c.aim + 0.25, SILVER]].forEach(([a, col]) => {
        V.aura({ life: 4, every: 0.03, follow: false, x: G.p.x, z: G.p.z, fn: (x, z) => {
          const d = rand(0, 10);
          V.emit({ x: G.p.x + Math.sin(a) * d, y: 0.8, z: G.p.z + Math.cos(a) * d, vx: Math.sin(a) * 4, vy: rand(0, 1), vz: Math.cos(a) * 4, cell: 'twinkle', color: 0xffffff, color1: col, size: 0.4, life: 0.4 });
        } });
      });
    },
    /* 點石成金:一個金色的「金」字穿過去,沿路的東西都閃成金色 */
    acMidas(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => {
          V.emit({ x: b.x + rand(-0.4, 0.4), y: 0.8, z: b.z + rand(-0.4, 0.4), vy: rand(2, 4), vx: rand(-1, 1), vz: rand(-1, 1), cell: 'coin', color: 0xffe080, size: 0.4, life: 0.8, grav: -12, spin: 10, blend: 1 });
          V.emit({ x: b.x, y: 0.15, z: b.z, cell: 'glow', color: GOLD, size: 2.2, size1: 2.6, life: 0.8, alpha: 0.35 });
        };
        b.vfxEnd = b => { V.flash(b.x, 1, b.z, GOLD, 5, 0.35, 'flare'); V.elemBurst(b.x, 0.8, b.z, 'gold', 2); };
      });
    },

    /* ═══ 同階段反應 ═══ */
    acStage2(G, c, m) {
      const st = c.def.st;
      if (st === 'nigredo') {
        /* 腐土:地上一片紫黑色的泥,黑色的羽毛飄起來 */
        m.zones.forEach(z => {
          V.decal(z.x, z.z, { tex: 'ink', r: z.r, r0: z.r * 0.3, color: 0x140a20, normal: true, alpha: 0.7, life: z.life, hold: true });
          bubbling(z, 0x7a5aa8, { vapor: 0x4a3a60 });
        });
      } else if (st === 'albedo') {
        /* 淨化:白光一圈推出去,白鴿往四面飛 */
        for (let i = 0; i < 4; i++) bird(G.p.x, G.p.z, i / 4 * Math.PI * 2 + 0.4, 5, 0xffffff, { life: 0.9, size: 1 });
        V.pillar(G.p.x, G.p.z, { r: 1.2, h: 5, color: 0xe8f4ff, life: 0.6 });
      } else if (st === 'citrin') {
        /* 黃金比例:一個金色的漩渦把敵人吸過去 */
        const pt = arcTargetPoint(G, c.aim, 4);
        gear(pt.x, pt.z, { r: 2.4, life: 0.8, spin: -6, color: 0xf0c040 });
        V.aura({ life: 0.3, every: 0.01, follow: false, x: pt.x, z: pt.z, fn: (x, z) => {
          const a = rand(0, 6.28), d = rand(2, 4);
          V.emit({ x: x + Math.sin(a) * d, y: 0.6, z: z + Math.cos(a) * d, vx: -Math.sin(a) * d * 3 + Math.cos(a) * 4, vz: -Math.cos(a) * d * 3 - Math.sin(a) * 4, cell: 'twinkle', color: 0xffffff, color1: 0xf0c040, size: 0.4, life: 0.3 });
        } });
        V.later(0.2, () => V.flash(pt.x, 1, pt.z, 0xffe080, 5, 0.3, 'flare'));
      } else {
        /* 硃砂:一陣紅霧,紅球一顆顆冒出去 */
        V.burst(G.p.x, 0.6, G.p.z, { n: 14, cell: 'smoke', color: 0xff7070, color1: 0x601010, speed: 2, size: 0.9, size1: 1.6, life: 0.8, alpha: 0.4 });
        ArcVfxSkill.alMultiply(G, c, m);
      }
    },

    /* ═══ 大招 ═══ */
    /* 賢者之石:頭上浮出一顆紅色的石頭,三圈金光推出去,天上下金粉 */
    acStone(G) {
      V.sprite(V.tex('glow'), G.p.x, 3, G.p.z, { add: true, color: 0xff3030, w: 1.6, h: 1.6, life: 1.6, update: (k, dt, s, it) => { s.position.set(G.p.x, 3 + Math.sin(k * 6) * 0.1, G.p.z); it.mat.opacity = Math.min(1, k / 0.1) * (1 - k); } });
      V.emit({ x: G.p.x, y: 3, z: G.p.z, cell: 'hex', color: 0xffd0d0, color1: 0xff2020, size: 1.4, life: 1.6, spin: 2 });
      V.circle(G.p.x, G.p.z, { r: 4, color: GOLD, life: 1.6, school: 'alchemy', spin: 1 });
      gear(G.p.x, G.p.z, { r: 5.5, life: 1.6, spin: 0.8, color: COPPER, alpha: 0.5 });
      V.aura({ life: 1.4, every: 0.02, fn: (x, z) => V.emit({ x: x + rand(-7, 7), y: 5, z: z + rand(-6, 6), vy: -4, cell: 'twinkle', color: 0xffffff, color1: GOLD, size: 0.4, life: 1.2 }) });
    },
    acStage3(G, c, m) {
      const st = c.def.st;
      if (st === 'nigredo') {
        /* 渡鴉之夜:整片地面暗下來,一群渡鴉飛過 */
        m.zones.forEach(z => {
          V.decal(G.p.x, G.p.z, { tex: 'ink', r: 16, r0: 5, color: 0x0a0614, normal: true, alpha: 0.6, life: z.life, hold: true });
          z.vfxTick = (z, dt) => {
            if (Math.random() < dt * 2) bird(rand(-1, 1) * G.W - 6, rand(-1, 1) * G.H, Math.PI / 2 + rand(-0.3, 0.3), 14, 0x1a1020, { life: 1.6, size: 1.3, y: rand(2, 4), add: false });
            if (Math.random() < dt * 8) V.emit({ x: rand(-1, 1) * G.W, y: 4, z: rand(-1, 1) * G.H, vy: -1.5, cell: 'feather', color: 0x302040, color1: 0x0a0614, size: 0.5, life: 2, spin: 2, blend: 1 });
          };
        });
      } else if (st === 'albedo') {
        /* 白鴿聖光:每隻敵人頭上落下一道白光,一群白鴿飛起 */
        G.enemies.forEach(e => { if (e.spawn <= 0) V.pillar(e.x, e.z, { r: 0.8, h: 7, color: 0xffffff, life: 0.6 }); });
        for (let i = 0; i < 8; i++) bird(G.p.x, G.p.z, i / 8 * Math.PI * 2, 7, 0xffffff, { life: 1.2, size: 1.1 });
      } else if (st === 'citrin') {
        /* 黃金日輪:頭上一個金色的太陽,八顆小太陽繞著身體轉 */
        V.sprite(V.tex('flare'), G.p.x, 4, G.p.z, { add: true, color: GOLD, w: 4, h: 4, life: 6, update: (k, dt, s, it) => { s.position.set(G.p.x, 4, G.p.z); s.material.rotation += dt; it.mat.opacity = 0.7 * Math.min(1, k / 0.05) * Math.min(1, (1 - k) / 0.1); } });
        const suns = G.orbit.filter(o => o.group === 'alSun').slice(-8);
        V.aura({ life: 6, every: 0.04, fn: () => suns.forEach(o => { if (o.life > 0) V.emit({ x: o.x, y: 0.8, z: o.z, cell: 'flame', color: 0xfff0a0, color1: GOLD, size: 0.5, size1: 0.1, life: 0.3 }); }) });
        gear(G.p.x, G.p.z, { r: 2.4, life: 6, spin: 1, color: GOLD, follow: true, alpha: 0.4 });
      } else {
        /* 不死鳥:三隻火鳳凰飛出去,身上燃著鳳火五秒 */
        m.bullets.forEach(b => {
          V.sprite(birdTex(), b.x, 1.2, b.z, { add: true, color: 0xff7030, w: 2.2, h: 1.4, life: b.life || 1.8, update: (k, dt, s, it) => {
            s.position.set(b.x, 1.2, b.z);
            s.scale.y = 1.4 * (0.6 + 0.4 * Math.abs(Math.sin(k * 16)));
            if (b.dead) it.dead = true;
          } });
          b.vfxTrail = b => V.emit({ x: b.x + rand(-0.6, 0.6), y: 1, z: b.z + rand(-0.6, 0.6), vy: 1, cell: 'flame', color: 0xffe0a0, color1: 0xff4020, size: 0.9, size1: 0.2, life: 0.45, rot: 0 });
        });
        V.aura({ life: 5, every: 0.03, fn: (x, z) => {
          const a = rand(0, 6.28);
          V.emit({ x: x + Math.sin(a) * 0.8, y: 0.3, z: z + Math.cos(a) * 0.8, vy: rand(1.5, 2.5), cell: 'flame', color: 0xffe0a0, color1: 0xff4020, size: 0.6, size1: 0.1, life: 0.5, rot: 0 });
        } });
      }
    },
    /* 大業 · 鉛化黃金(大招,v2.9.6):先是灰色的鉛霧壓住全場,齒輪大陣轉一圈,接著金光從天上灑下,金幣四濺 */
    acOpus(G) {
      V.decal(G.p.x, G.p.z, { tex: 'disc', r: 16, r0: 6, color: 0x40404a, normal: true, alpha: 0.45, life: 1.2, hold: true });
      gear(G.p.x, G.p.z, { r: 6, life: 1.6, spin: 1.2, color: 0x9a9aa8, alpha: 0.6 });
      G.enemies.forEach(e => { if (e.spawn <= 0) V.burst(e.x, 0.6, e.z, { n: 6, cell: 'smoke', color: 0x8a8a98, color1: 0x30303a, speed: 1, size: 0.8, size1: 1.4, life: 0.9, alpha: 0.45, blend: 1 }); });
      V.later(1, () => {
        V.flash(G.p.x, 3, G.p.z, 0xffe080, 16, 0.5, 'flare');
        V.circle(G.p.x, G.p.z, { r: 8, color: GOLD, life: 1.2, school: 'alchemy', spin: 0.8, reveal: 0.2 });
        G.enemies.forEach(e => {
          V.pillar(e.x, e.z, { r: 0.7, h: 8, color: GOLD, life: 0.6 });
          V.burst(e.x, 0.8, e.z, { n: 8, cell: 'coin', color: 0xffe080, speed: 4, up: 3, size: 0.4, life: 0.9, grav: -14, spin: 12, blend: 1 });
        });
        V.aura({ life: 1, every: 0.02, fn: (x, z) => V.emit({ x: x + rand(-8, 8), y: 6, z: z + rand(-6, 6), vy: -6, cell: 'twinkle', color: 0xffffff, color1: GOLD, size: 0.45, life: 1 }) });
        V.light(G.p.x, G.p.z, 0xffd060, 6, 1);
      });
    },
    /* 化學婚禮 · 雌雄同體(大招):金色的日王與銀色的月后繞著身體跳舞,腳下一個日月合一的法陣 */
    acWedding(G) {
      V.circle(G.p.x, G.p.z, { r: 2.4, color: GOLD, life: 6, school: 'alchemy', spin: 1, follow: true, op: 0.6 });
      gear(G.p.x, G.p.z, { r: 1.6, life: 6, spin: -1.4, color: SILVER, follow: true, alpha: 0.4 });
      const pair = G.orbit.filter(o => o.group === 'alWedding').slice(-2);
      pair.forEach((o, i) => V.sprite(V.tex('flare'), o.x, 1, o.z, { add: true, color: i ? SILVER : AMBER, w: 1.4, h: 1.4, life: 6, update: (k, dt, s, it) => {
        s.position.set(o.x, 1 + Math.sin(k * 30 + i * 3) * 0.15, o.z);
        it.mat.rotation += dt * (i ? -2 : 2);
        if (o.life <= 0) it.dead = true;
      } }));
      V.aura({ life: 6, every: 0.04, fn: () => pair.forEach((o, i) => {
        if (o.life > 0) V.emit({ x: o.x, y: 1, z: o.z, cell: i ? 'snow' : 'flame', rot: 0, color: 0xffffff, color1: i ? SILVER : AMBER, size: 0.5, size1: 0.1, life: 0.35, spin: i ? 4 : 0 });
      }) });
      V.burst(G.p.x, 1, G.p.z, { n: 16, cell: 'heart', color: 0xffffff, color1: GOLD, speed: 3, up: 2, size: 0.4, life: 0.8, grav: -3 });
      V.light(G.p.x, G.p.z, 0xfff0c0, 4, 0.8);
    }
  });
})();
