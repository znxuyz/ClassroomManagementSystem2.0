/* ============================================
   秘儀地城 · 天干地支的特效
   ────────────────────────────────────────────
   調性:道觀的符籙 —— 朱紅、金、墨綠。出手時一張黃符在身前亮起、
   燒掉;生肖牌會在身後浮出一個巨大的發光字(光影);五行相生時
   腳下轉出一個五行盤;招式是飛出去貼住的符、祥雲、大字、刀劍。
============================================ */

(() => {
  const V = ArcVfx;
  const rand = (a, b) => a + Math.random() * (b - a);
  const VERM = 0xe03a20, GOLD = 0xf2c050, JADE = 0x2a8a5a;
  const C = { wood: 0x6fd08a, fire: 0xff7a4a, earth: 0xd8b060, metal: 0xe6e6f2, water: 0x5ab0ff };
  const ANIMAL = { rat: '鼠', ox: '牛', tiger: '虎', rabbit: '兔', dragon: '龍', snake: '蛇', horse: '馬', goat: '羊', monkey: '猴', rooster: '雞', dog: '犬', pig: '豬' };
  const WX = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };

  /* ─── 畫出來的圖 ─── */
  /* 黃符:黃紙、朱紅框、中間一個朱紅的大字,下面幾筆符文 */
  const talismanTex = ch => V.paint('gzfu:' + ch, 96, 240, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#f6dc78'); gr.addColorStop(1, '#e8c050');
    g.fillStyle = gr; g.fillRect(4, 4, w - 8, h - 8);
    g.strokeStyle = '#c8281a'; g.lineWidth = 4; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#c8281a';
    g.font = 'bold 54px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(ch, w / 2, h * 0.36);
    g.strokeStyle = '#c8281a'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(w / 2, h * 0.52); g.lineTo(w / 2, h * 0.86);
    for (let i = 0; i < 4; i++) { const y = h * (0.58 + i * 0.07); g.moveTo(w / 2 - 16, y); g.quadraticCurveTo(w / 2, y - 8, w / 2 + 16, y); }
    g.stroke();
    g.beginPath(); g.arc(w / 2, h * 0.9, 6, 0, 6.283); g.stroke();
  });

  /* 發光的大字(白色,染色用) */
  const charTex = ch => V.paint('gzch:' + ch, 256, 256, (g, w) => {
    g.font = 'bold 190px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#fff'; g.shadowBlur = 24;
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText(ch, w / 2, w / 2 + 8);
    g.shadowBlur = 6; g.fillStyle = '#fff'; g.fillText(ch, w / 2, w / 2 + 8);
  });

  /* 五行盤:五個字排成五角,外面一圈,相生的箭頭 */
  const wuxingTex = () => V.paint('gzwx', 512, 512, (g, w) => {
    const c = w / 2, R = w * 0.36;
    g.translate(c, c);
    g.strokeStyle = '#fff'; g.fillStyle = '#fff';
    g.lineWidth = 6; g.beginPath(); g.arc(0, 0, w * 0.47, 0, 6.283); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(0, 0, w * 0.44, 0, 6.283); g.stroke();
    const order = ['木', '火', '土', '金', '水'];
    const pts = order.map((_, i) => { const a = -Math.PI / 2 + i / 5 * Math.PI * 2; return [Math.cos(a) * R, Math.sin(a) * R]; });
    g.lineWidth = 3;
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % 5];
      g.beginPath(); g.moveTo(p[0] * 0.75, p[1] * 0.75); g.lineTo(q[0] * 0.75, q[1] * 0.75); g.stroke();
      const q2 = pts[(i + 2) % 5];
      g.globalAlpha = 0.35; g.beginPath(); g.moveTo(p[0] * 0.6, p[1] * 0.6); g.lineTo(q2[0] * 0.6, q2[1] * 0.6); g.stroke(); g.globalAlpha = 1;
    });
    g.font = 'bold 64px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    pts.forEach((p, i) => {
      g.beginPath(); g.arc(p[0], p[1], 44, 0, 6.283); g.lineWidth = 4; g.stroke();
      g.fillText(order[i], p[0], p[1] + 4);
    });
  });

  /* 三合局:三個字排成三角,中間連線 */
  const sanTex = chars => V.paint('gzsan:' + chars, 512, 512, (g, w) => {
    const c = w / 2, R = w * 0.38;
    g.translate(c, c);
    g.strokeStyle = '#fff'; g.fillStyle = '#fff';
    g.lineWidth = 5; g.beginPath(); g.arc(0, 0, w * 0.48, 0, 6.283); g.stroke();
    const pts = [0, 1, 2].map(i => { const a = -Math.PI / 2 + i / 3 * Math.PI * 2; return [Math.cos(a) * R, Math.sin(a) * R]; });
    g.lineWidth = 6; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(0, 0, R * 0.5, 0, 6.283); g.stroke();
    g.font = 'bold 84px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    pts.forEach((p, i) => {
      g.fillStyle = 'rgba(0,0,0,.0)';
      g.fillStyle = '#fff'; g.fillText(chars[i], p[0], p[1] + 6);
    });
  });

  /* ─── 小工具 ─── */
  const ground = (tex, x, z, o) => {
    const mat = V.basic(tex, o.color == null ? 0xffffff : o.color);
    const m = new THREE.Mesh(V.plane(), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.08, z);
    m.renderOrder = 7;
    const r = o.r || 1, r0 = o.r0 == null ? r * 0.5 : o.r0, a0 = o.alpha == null ? 1 : o.alpha, G = V.G;
    return V.add(m, o.life || 1, (k, dt) => {
      const e = 1 - Math.pow(1 - Math.min(1, k / (o.grow || 0.2)), 3);
      m.scale.setScalar((r0 + (r - r0) * e) * 2);
      m.rotation.z += (o.spin || 0) * dt;
      mat.opacity = a0 * Math.min(1, k / 0.08) * Math.min(1, (1 - k) / 0.3);
      if (o.follow && G) m.position.set(G.p.x, 0.08, G.p.z);
    }, { mat });
  };

  /* 一張黃符:在 (x,y,z) 亮起、晃一下,最後燒成火星與灰 */
  const fu = (x, z, ch, o) => {
    o = o || {};
    const y = o.y == null ? 2.2 : o.y, life = o.life || 0.8, size = o.size || 1, G = V.G;
    return V.sprite(talismanTex(ch), x, y, z, { w: 0.42 * size, h: 1.05 * size, life, update: (k, dt, s, it) => {
      const f = Math.min(1, k / 0.15);
      s.scale.set(0.42 * size * f, 1.05 * size, 1);
      if (o.follow && G) s.position.set(G.p.x + (o.dx || 0), y + 0.2 * k, G.p.z);
      it.mat.rotation = Math.sin(k * 14) * 0.08 * (1 - k);
      /* 從下往上燒掉 */
      const burn = Math.max(0, (k - 0.6) / 0.4);
      it.mat.opacity = 1 - burn;
      it.mat.color.setRGB(1, 1 - burn * 0.5, 1 - burn);
      if (burn > 0 && Math.random() < 0.7) {
        V.emit({ x: s.position.x + rand(-0.2, 0.2), y: s.position.y - 0.5 * size + burn * size, z: s.position.z, vy: rand(0.8, 1.6), vx: rand(-0.3, 0.3),
          cell: Math.random() < 0.6 ? 'spark' : 'dot', color: 0xffe0a0, color1: VERM, size: 0.25, life: 0.5, grav: 1 });
      }
    } });
  };

  /* 符飛出去、貼在地上(或怪身上),亮一下再燒掉。到了之後呼叫 o.hit */
  const fuFly = (x0, z0, x1, z1, ch, o) => {
    o = o || {};
    const t = o.t || 0.25, stay = o.stay || 0.5, size = o.size || 0.9;
    return V.sprite(talismanTex(ch), x0, 1.2, z0, { w: 0.42 * size, h: 1.05 * size, life: t + stay, update: (k, dt, s, it) => {
      const el = k * (t + stay), f = Math.min(1, el / t);
      const p = o.track ? (o.track() || { x: x1, z: z1 }) : { x: x1, z: z1 };
      s.position.set(x0 + (p.x - x0) * f, 1.2 + Math.sin(f * Math.PI) * 0.8 - (f >= 1 ? 0.3 : 0), z0 + (p.z - z0) * f);
      it.mat.rotation = f < 1 ? el * 18 : 0;
      if (f >= 1 && !it._hit) {
        it._hit = true;
        V.emit({ x: s.position.x, y: s.position.y, z: s.position.z, cell: 'flare', color: 0xffffff, color1: GOLD, size: 1.6, size1: 0.4, life: 0.25 });
        if (o.hit) o.hit(p);
      }
      const burn = Math.max(0, (el - t - stay * 0.5) / (stay * 0.5));
      it.mat.opacity = 1 - burn;
      if (burn > 0 && Math.random() < 0.5) V.emit({ x: s.position.x, y: s.position.y, z: s.position.z, vy: 1.2, cell: 'spark', color: 0xffe0a0, color1: VERM, size: 0.25, life: 0.4 });
    } });
  };

  /* 生肖光影:身後浮出一個巨大的發光字,慢慢升起、淡掉 */
  const shadow = (x, z, ch, color, o) => {
    o = o || {};
    const size = o.size || 3.2, life = o.life || 1.1, G = V.G;
    V.sprite(charTex(ch), x, 2.6, z - 1.8, { add: true, color, w: size, h: size, life, update: (k, dt, s, it) => {
      const p = o.follow && G ? G.p : { x, z };
      s.position.set(p.x, 2.6 + k * 0.6, p.z - 1.8);
      s.scale.setScalar(size * (0.85 + 0.25 * Math.min(1, k / 0.25)));
      it.mat.opacity = 0.5 * Math.min(1, k / 0.15) * (k > 0.6 ? (1 - k) / 0.4 : 1);
    } });
  };

  /* 一個字從天上砸下來(山、劍…) */
  const slam = (x, z, ch, color, o) => {
    o = o || {};
    const t = o.t || 0.22, size = o.size || 2.4;
    V.sprite(charTex(ch), x, 8, z, { add: true, color, w: size, h: size, life: t + 0.5, update: (k, dt, s, it) => {
      const el = k * (t + 0.5), f = Math.min(1, el / t);
      s.position.y = 8 - (8 - size * 0.45) * f * f;
      it.mat.opacity = el < t ? 1 : 1 - (el - t) / 0.5;
      if (f >= 1 && !it._b) {
        it._b = true;
        V.shock(x, z, o.r || 2.2, color);
        V.burst(x, 0.2, z, { n: 14, cell: 'smoke', color: 0xd8c8a0, speed: 3, size: 0.9, size1: 1.6, life: 0.8, alpha: 0.35, flat: true });
        if (o.hit) o.hit();
      }
    } });
  };

  /* 祥雲:幾朵雲往外飄 */
  const clouds = (x, z, n, color, o) => {
    o = o || {};
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + rand(-0.2, 0.2);
      V.emit({ x: x + Math.sin(a) * (o.r0 || 0.6), y: o.y || 0.5, z: z + Math.cos(a) * (o.r0 || 0.6), vx: Math.sin(a) * (o.speed || 2), vy: 0.3, vz: Math.cos(a) * (o.speed || 2),
        cell: 'cloud', color: 0xffffff, color1: color, size: o.size || 1, size1: (o.size || 1) * 1.5, life: o.life || 1, drag: 1.5, alpha: 0.8, blend: 1 });
    }
  };

  /* 地上三道爪痕 */
  const claws = (x, z, ang, color) => {
    const nx = Math.cos(ang), nz = -Math.sin(ang);
    for (let i = -1; i <= 1; i++) {
      V.later(0.03 * (i + 1), () => V.streak(x + nx * i * 0.6 + Math.sin(ang) * 0.8, z + nz * i * 0.6 + Math.cos(ang) * 0.8, ang + i * 0.08, 3, color, { w: 0.35, life: 0.8 }));
    }
  };

  const catOf = (ctx) => {
    const def = ctx.def || {};
    return ctx.kind === 'combo' ? def.el : def.cat;
  };

  /* ═════════ 流派風格 ═════════ */
  V.THEMES.ganzhi = {
    cast(G, ctx) {
      const def = ctx.def || {};
      const cat = catOf(ctx);
      /* 先判斷這次會不會「五行相生」(castFx 之後才會記下來,這裡先算) */
      const flow = cat && G._gzLast && typeof ARC_WUXING_NEXT !== 'undefined' && ARC_WUXING_NEXT[G._gzLast] === cat;
      if (ctx.kind === 'combo') {
        const deck = arcDeck('ganzhi');
        (ctx.cards || []).forEach((id, i, a) => {
          const cd = deck.cards.find(c => c.id === id) || {};
          fu(G.p.x, G.p.z, cd.glyph || '令', { follow: true, dx: (i - (a.length - 1) / 2) * 0.55, life: def.ult ? 1.1 : 0.85 });
        });
        if (def.ult) clouds(G.p.x, G.p.z, 10, GOLD, { speed: 4, size: 1.4, life: 1.4 });
      } else {
        fu(G.p.x, G.p.z, def.glyph || '令', { follow: true });
        if (ANIMAL[def.id]) shadow(G.p.x, G.p.z, ANIMAL[def.id], C[def.cat] || GOLD, { follow: true });
      }
      if (flow) {
        ground(wuxingTex(), G.p.x, G.p.z, { r: 2.2, r0: 1, life: 1, spin: 2.5, color: C[cat] || GOLD, follow: true });
        V.glyph(G.p.x, 3.2, G.p.z, WX[G._gzLast] + '生' + WX[cat], C[cat] || GOLD, { size: 1.3, life: 0.9, rise: 0.6 });
      }
    },
    hit(x, y, z) {
      if (Math.random() < 0.35) V.emit({ x, y, z, vx: rand(-1, 1), vy: 2, vz: rand(-1, 1), cell: 'talisman', color: 0xfff0b0, color1: 0xe8c050, size: 0.4, life: 0.5, spin: 8, grav: -6, blend: 1 });
      V.emit({ x, y, z, cell: 'flare', color: 0xffe0a0, color1: VERM, size: 0.8, size1: 0.2, life: 0.2 });
    },
    trail(b) {
      V.emit({ x: b.x, y: 0.8, z: b.z, vx: rand(-0.3, 0.3), vy: rand(0.3, 0.8), vz: rand(-0.3, 0.3), cell: 'cloud', color: 0xffffff, color1: b.color || GOLD, size: 0.5, size1: 0.9, life: 0.5, alpha: 0.6, blend: 1 });
    },
    zone(z) {
      const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
      V.emit({ x: z.x + Math.sin(a) * d, y: 0.2, z: z.z + Math.cos(a) * d, vy: 0.7, cell: Math.random() < 0.3 ? 'cloud' : 'dot', color: 0xffffff, color1: z.color || GOLD, size: 0.4, life: 1, alpha: 0.7, blend: 1, fadeIn: 0.2 });
    }
  };

  /* 召喚獸彈的共用拖尾:大字跟著彈飛、後面拖雲 */
  const beastTrail = (b, color, ch, o) => {
    o = o || {};
    if (ch) V.sprite(charTex(ch), b.x, 1, b.z, { add: true, color, w: o.size || 1, h: o.size || 1, life: b.life || 2, update: (k, dt, s, it) => {
      s.position.set(b.x, 1.1, b.z);
      if (b.dead) it.dead = true;
    } });
    b.vfxTrail = b => {
      V.emit({ x: b.x, y: 0.9, z: b.z, vx: rand(-0.4, 0.4), vy: rand(0.2, 0.6), vz: rand(-0.4, 0.4), cell: o.cell || 'cloud', color: 0xffffff, color1: color, size: o.ts || 0.6, size1: (o.ts || 0.6) * 1.5, life: 0.5, alpha: 0.7, blend: o.cell ? 0 : 1, spin: o.spin || 0 });
      if (o.extra) o.extra(b);
    };
  };

  /* ═════════ 每一招 ═════════ */
  Object.assign(ArcVfxSkill, {
    /* ═══ 天干 ═══ */
    /* 甲木 · 建木:地上一路長出竹子,竹葉往上飄 */
    gzJia(G, c) {
      for (let i = 0; i < 7; i++) {
        V.later(i * 0.05, () => {
          const x = G.p.x + Math.sin(c.aim) * (1 + i * 0.8), z = G.p.z + Math.cos(c.aim) * (1 + i * 0.8);
          V.emit({ x, y: 0.1, z, vy: 6, cell: 'spark', stretch: true, color: 0xd8ffd0, color1: C.wood, size: 1, size1: 0.3, life: 0.25, drag: 6 });
          V.burst(x, 1, z, { n: 3, cell: 'leaf', color: 0xd8ffd0, color1: JADE, speed: 1.5, up: 2, size: 0.4, life: 0.9, grav: -2, spin: 4, blend: 1 });
        });
      }
    },
    /* 乙木 · 纏龍藤:地上藤蔓一圈圈纏起來 */
    gzYi(G, c, m) {
      m.zones.forEach(z => {
        fuFly(G.p.x, G.p.z, z.x, z.z, '乙', { stay: 0.6 });
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 14) {
            const a = G.time * 3 + rand(0, 6.28), d = rand(0.3, 1) * z.r;
            V.emit({ x: z.x + Math.sin(a) * d, y: 0.15, z: z.z + Math.cos(a) * d, vx: Math.cos(a) * 1.5, vz: -Math.sin(a) * 1.5, vy: 0.4, cell: Math.random() < 0.5 ? 'leaf' : 'swirl', color: 0xc8ffc0, color1: JADE, size: 0.45, life: 0.9, spin: 3, blend: 1 });
          }
        };
      });
    },
    /* 丙火 · 金烏:一隻金色的火鳥(「烏」字)拖著羽毛與火焰追過去 */
    gzBing(G, c, m) {
      m.bullets.forEach(b => {
        beastTrail(b, 0xffb040, '烏', { size: 1.3, cell: 'feather', ts: 0.45, spin: 3, extra: b => V.emit({ x: b.x, y: 0.9, z: b.z, cell: 'flame', color: 0xffe0a0, color1: 0xff6a20, size: 0.7, size1: 0.1, life: 0.35, rot: 0 }) });
        b.vfxEnd = b => { V.flash(b.x, 1, b.z, 0xffc060, 5, 0.3, 'flare'); V.elemBurst(b.x, 0.8, b.z, 'fire', 1.6); V.burst(b.x, 1, b.z, { n: 10, cell: 'feather', color: 0xffe0a0, color1: 0xff8a30, speed: 4, up: 1.5, size: 0.45, life: 0.8, spin: 5, grav: -3 }); };
      });
    },
    /* 丁火 · 燭龍:身後浮出「燭」字,前面噴出一片龍息 */
    gzDing(G, c) {
      shadow(G.p.x, G.p.z, '燭', C.fire, { follow: true, size: 2.6 });
      for (let i = 0; i < 24; i++) {
        const a = c.aim + rand(-0.6, 0.6), sp = rand(6, 10);
        V.emit({ x: G.p.x, y: 0.8, z: G.p.z, vx: Math.sin(a) * sp, vz: Math.cos(a) * sp, vy: 0.5, cell: 'flame', color: 0xffe0a0, color1: C.fire, size: 0.9, size1: 0.3, life: 0.45, drag: 2 });
      }
    },
    /* 戊土 · 不周山:一個「山」字從天上砸下來 */
    gzWu(G, c) {
      const pt = arcTargetPoint(G, c.aim, 4);
      slam(pt.x, pt.z, '山', C.earth, { r: 2.2 });
      V.dome(G.p.x, G.p.z, { r: 1.2, color: C.earth, life: 0.8, op: 0.5 });
    },
    /* 己土 · 息壤:腳下一圈慢慢長大的土,雲紋在上面轉 */
    gzJi(G, c, m) {
      m.zones.forEach(z => {
        clouds(G.p.x, G.p.z, 6, C.earth, { speed: 1.5, size: 0.8 });
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 8) {
            const a = rand(0, 6.28);
            V.emit({ x: z.x + Math.sin(a) * z.r, y: 0.1, z: z.z + Math.cos(a) * z.r, vy: 1, cell: 'swirl', color: 0xfff0c8, color1: C.earth, size: 0.5, life: 0.8, spin: 3 });
          }
        };
      });
    },
    /* 庚金 · 干將:一把巨大的劍光橫斬,「劍」字閃過 */
    gzGeng(G, c) {
      V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 3.2, wide: 2.2, color: 0xd8e0ff, hot: 0xffffff, thick: 0.35 });
      V.glyph(G.p.x + Math.sin(c.aim) * 2, 1.6, G.p.z + Math.cos(c.aim) * 2, '劍', 0xe6e6f2, { size: 1.6, life: 0.5 });
      V.burst(G.p.x + Math.sin(c.aim) * 2, 0.8, G.p.z + Math.cos(c.aim) * 2, { n: 14, cell: 'spark', stretch: true, color: 0xffffff, color1: C.metal, speed: 8, size: 0.4, life: 0.25 });
    },
    /* 辛金 · 莫邪:兩道銀藍的劍光並排穿出去,身上罩一層銀光 */
    gzXin(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, cell: 'spark', stretch: true, vx: Math.sin(c.aim) * 5, vz: Math.cos(c.aim) * 5, color: 0xffffff, color1: 0xb8d0ff, size: 0.7, size1: 0.2, life: 0.2 });
      });
      V.dome(G.p.x, G.p.z, { r: 1.2, color: 0xd8e8ff, life: 0.9, op: 0.6, follow: true });
    },
    /* 壬水 · 北冥:一道大浪掃過去,浪花裡「鯤」字一閃 */
    gzRen(G, c) {
      const sx = Math.sin(c.aim), sz = Math.cos(c.aim);
      for (let i = 0; i < 30; i++) {
        const a = c.aim + rand(-0.7, 0.7), sp = rand(6, 11);
        V.emit({ x: G.p.x, y: 0.4, z: G.p.z, vx: Math.sin(a) * sp, vz: Math.cos(a) * sp, vy: rand(1, 3), cell: 'drop', color: 0xe0f4ff, color1: C.water, size: 0.45, life: 0.55, grav: -10, rot: 0 });
      }
      shadow(G.p.x + sx * 2.5, G.p.z + sz * 2.5, '鯤', C.water, { size: 2.4, life: 0.8 });
    },
    /* 癸水 · 甘霖:頭上一朵雲,下起細細的雨,地上一圈圈漣漪 */
    gzGui(G, c, m) {
      m.zones.forEach(z => {
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * 6.28;
          V.emit({ x: z.x + Math.sin(a) * z.r * 0.5, y: 4.5, z: z.z + Math.cos(a) * z.r * 0.5, cell: 'cloud', color: 0xffffff, color1: 0xb8c8d8, size: 2, size1: 2.4, life: z.life, alpha: 0.7, blend: 1, fadeIn: 0.1 });
        }
        z.vfxTick = (z, dt) => {
          for (let i = 0; i < 2; i++) {
            const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
            V.emit({ x: z.x + Math.sin(a) * d, y: 4, z: z.z + Math.cos(a) * d, vy: -12, cell: 'spark', stretch: true, color: 0xe0f4ff, color1: C.water, size: 0.4, life: 0.33 });
          }
          if (Math.random() < dt * 5) V.decal(z.x + rand(-1, 1) * z.r * 0.7, z.z + rand(-1, 1) * z.r * 0.7, { tex: 'ring', r: 0.7, r0: 0.1, color: C.water, life: 0.6, alpha: 0.6 });
        };
      });
      V.burst(G.p.x, 0.8, G.p.z, { n: 10, cell: 'heart', color: 0xe0fff0, color1: 0x7fe0a0, speed: 1.5, up: 2, size: 0.35, life: 0.8, grav: 1 });
    },

    /* ═══ 地支(生肖) ═══ */
    /* 子 · 靈鼠:三隻小老鼠(字)咬著金幣竄出去 */
    gzRat(G, c, m) {
      m.bullets.forEach(b => {
        beastTrail(b, C.water, '鼠', { size: 0.8, cell: 'coin', ts: 0.3, spin: 8 });
      });
    },
    /* 丑 · 鐵牛:身體化成一頭牛往前撞,地上犁出一道土痕 */
    gzOx(G, c) {
      V.streak(G.p.x, G.p.z, c.aim, 5, C.earth, { w: 1.4, life: 0.8 });
      V.aura({ life: 0.35, every: 0.02, fn: (x, z) => V.emit({ x: x + rand(-0.4, 0.4), y: 0.2, z: z + rand(-0.4, 0.4), vy: rand(0.5, 1.5), vx: rand(-1, 1), vz: rand(-1, 1), cell: 'smoke', color: 0xd8c8a0, size: 0.7, size1: 1.3, life: 0.6, alpha: 0.4 }) });
      V.later(0.33, () => V.shock(G.p.x, G.p.z, 1.8, C.earth));
    },
    /* 寅 · 嘯虎:一聲虎嘯,前面三道綠色的爪痕 */
    gzTiger(G, c) {
      claws(G.p.x, G.p.z, c.aim, C.wood);
      V.decal(G.p.x, G.p.z, { tex: 'ring', r: 3.6, r0: 0.6, color: C.wood, life: 0.45 });
    },
    /* 卯 · 月兔:原地留下一個月光替身,自己往後一躍 */
    gzRabbit(G, c, m) {
      m.decoys.forEach(d => {
        V.emit({ x: d.x, y: 2.8, z: d.z, cell: 'moon', color: 0xffffff, color1: 0xe8e0ff, size: 1.4, life: 1.2, rot: -0.4 });
        V.circle(d.x, d.z, { r: 1, color: 0xe8e0ff, life: d.t || 2.5, spin: 1, school: 'ganzhi', track: () => d.hp > 0 ? d : null });
      });
      V.burst(G.p.x, 0.5, G.p.z, { n: 14, cell: 'petal', color: 0xffffff, color1: 0xffd0e8, speed: 3, up: 1.5, size: 0.35, life: 0.8, spin: 4, grav: -2, blend: 1 });
    },
    /* 辰 · 蒼龍:一個巨大的「龍」字拖著長長的雷雲穿過去 */
    gzDragon(G, c, m) {
      m.bullets.forEach(b => {
        beastTrail(b, 0x7fe0ff, '龍', { size: 1.9, ts: 0.9, extra: b => {
          if (Math.random() < 0.15) V.zap(b.x, 1, b.z, b.x + rand(-1.5, 1.5), 0.2, b.z + rand(-1.5, 1.5), 0x7fe0ff, { life: 0.12, quiet: true });
          V.emit({ x: b.x, y: 1, z: b.z, cell: 'hex', color: 0xffffff, color1: 0x7fe0ff, size: 0.4, life: 0.5, spin: 3 });
        } });
      });
    },
    /* 巳 · 騰蛇:綠色的「蛇」字扭著身體追過去,拖著毒霧 */
    gzSnake(G, c, m) {
      m.bullets.forEach(b => {
        beastTrail(b, 0x8ad040, '蛇', { size: 1, cell: 'bubble', ts: 0.3, extra: b => V.emit({ x: b.x, y: 0.5, z: b.z, cell: 'smoke', color: 0x6a9a30, color1: 0x22380e, size: 0.6, size1: 1.2, life: 0.6, alpha: 0.4 }) });
      });
    },
    /* 午 · 天馬:馬蹄踏著火往前衝,身後一道火痕 */
    gzHorse(G, c) {
      V.streak(G.p.x, G.p.z, c.aim, 4, C.fire, { w: 1, life: 0.7 });
      V.aura({ life: 0.25, every: 0.02, fn: (x, z) => V.emit({ x: x + rand(-0.3, 0.3), y: 0.2, z: z + rand(-0.3, 0.3), vy: rand(1, 2), cell: 'flame', color: 0xffe0a0, color1: C.fire, size: 0.7, size1: 0.1, life: 0.4, rot: 0 }) });
      V.aura({ life: 3, every: 0.08, fn: (x, z) => V.emit({ x, y: 0.15, z, cell: 'flame', color: 0xffe0a0, color1: C.fire, size: 0.4, size1: 0.05, life: 0.35, rot: 0 }) });
    },
    /* 未 · 祥羊:身邊飄起一圈金色的祥雲 */
    gzGoat(G) {
      clouds(G.p.x, G.p.z, 8, GOLD, { speed: 1.6, size: 1 });
      V.burst(G.p.x, 0.5, G.p.z, { n: 12, cell: 'heart', color: 0xfff6d0, color1: GOLD, speed: 1.5, up: 2.5, size: 0.35, life: 0.9, grav: 1 });
    },
    /* 申 · 靈猴:替身站在一朵筋斗雲上,丟出粉紅色的桃子 */
    gzMonkey(G, c, m) {
      m.decoys.forEach(d => {
        for (let i = 0; i < 5; i++) V.emit({ x: d.x + rand(-0.6, 0.6), y: 0.3, z: d.z + rand(-0.4, 0.4), cell: 'cloud', color: 0xffffff, color1: GOLD, size: 1.2, size1: 1.4, life: d.t || 3, alpha: 0.8, blend: 1, fadeIn: 0.1 });
      });
      const n0 = G.bullets.length;
      V.aura({ life: 1.2, every: 0.05, fn: () => G.bullets.forEach(b => {
        if (b.card === 'monkey' && !b.vfxTrail) b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, cell: 'heart', color: 0xffd0c0, color1: 0xff8a90, size: 0.35, size1: 0.1, life: 0.4, rot: 0 });
      }) });
    },
    /* 酉 · 金雞:一聲雞鳴,金色的光芒與羽毛往四面放射 */
    gzRooster(G) {
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        V.emit({ x: G.p.x, y: 0.8, z: G.p.z, vx: Math.sin(a) * 9, vz: Math.cos(a) * 9, cell: 'spark', stretch: true, color: 0xffffff, color1: 0xffe080, size: 1, size1: 0.3, life: 0.35, drag: 2 });
      }
      V.burst(G.p.x, 1, G.p.z, { n: 14, cell: 'feather', color: 0xfff6d0, color1: 0xffc040, speed: 4, up: 1, size: 0.45, life: 0.9, spin: 5, grav: -2 });
      V.flash(G.p.x, 1.2, G.p.z, 0xffe080, 5, 0.3, 'flare');
    },
    /* 戌 · 天狗:紫色的「犬」追過去,打中時咬出一個月蝕 */
    gzDog(G, c, m) {
      m.bullets.forEach(b => {
        beastTrail(b, 0x9a7ad8, '犬', { size: 1, ts: 0.6 });
        b.vfxEnd = b => {
          V.emit({ x: b.x, y: 1.2, z: b.z, cell: 'moon', color: 0xe8d8ff, color1: 0x6a4ab0, size: 1.2, life: 0.6 });
          V.elemBurst(b.x, 0.8, b.z, 'dark', 1.3);
        };
      });
    },
    /* 亥 · 福豬:粉紅色的護罩,上面一個金色的「福」 */
    gzPig(G) {
      V.dome(G.p.x, G.p.z, { r: 1.3, color: 0xffb0c8, life: 1.2, op: 0.7, follow: true });
      V.glyph(G.p.x, 2.6, G.p.z, '福', GOLD, { size: 1.5, life: 1, rise: 0.5 });
      V.burst(G.p.x, 1, G.p.z, { n: 8, cell: 'coin', color: 0xffe080, speed: 3, up: 2, size: 0.35, life: 0.7, grav: -12, spin: 10, blend: 1 });
    },

    /* ═══ 天干五合 ═══ */
    /* 天柱崩:「土」字砸下來,地上撐起一根土黃色的天柱 */
    gcHeEarth(G, c) {
      const pt = arcTargetPoint(G, c.aim, 4);
      slam(pt.x, pt.z, '土', C.earth, { size: 3, r: 3, hit: () => V.pillar(pt.x, pt.z, { r: 1.4, h: 7, color: C.earth, life: 0.7 }) });
      ground(wuxingTex(), pt.x, pt.z, { r: 3, r0: 1, life: 1.2, spin: 1, color: C.earth });
    },
    /* 萬劍歸宗:身邊一圈八道劍光同時飛出去 */
    gcHeMetal(G, c, m) {
      m.bullets.forEach(b => {
        b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, cell: 'spark', stretch: true, vx: b.vx * 0.3, vz: b.vz * 0.3, color: 0xffffff, color1: C.metal, size: 0.8, size1: 0.2, life: 0.2 });
      });
      V.decal(G.p.x, G.p.z, { tex: 'ring', r: 4, r0: 0.5, color: C.metal, life: 0.5 });
      V.glyph(G.p.x, 2.6, G.p.z, '劍', C.metal, { size: 1.8, life: 0.8 });
    },
    /* 滄海橫流:一道比北冥更大的浪 */
    gcHeWater(G, c) {
      for (let i = 0; i < 50; i++) {
        const a = c.aim + rand(-1, 1), sp = rand(7, 13);
        V.emit({ x: G.p.x, y: 0.4, z: G.p.z, vx: Math.sin(a) * sp, vz: Math.cos(a) * sp, vy: rand(1, 4), cell: 'drop', color: 0xe0f4ff, color1: C.water, size: 0.5, life: 0.6, grav: -10, rot: 0 });
      }
      shadow(G.p.x + Math.sin(c.aim) * 3, G.p.z + Math.cos(c.aim) * 3, '水', C.water, { size: 3, life: 0.9 });
    },
    /* 萬木森羅:三道竹林一起長出去 */
    gcHeWood(G, c) {
      [-0.4, 0, 0.4].forEach(d => ArcVfxSkill.gzJia(G, { aim: c.aim + d }));
      shadow(G.p.x, G.p.z, '木', C.wood, { follow: true });
    },
    /* 天火流星:一顆火流星從天上砸下來 */
    gcHeFire(G, c) {
      const pt = arcTargetPoint(G, c.aim, 4);
      const t = 0.35, H = 9, ox = pt.x - 2.5;
      V.emit({ x: ox, y: H, z: pt.z, vx: 2.5 / t, vy: -H / t, cell: 'flare', color: 0xffffff, color1: C.fire, size: 3, life: t });
      V.emit({ x: ox, y: H, z: pt.z, vx: 2.5 / t, vy: -H / t, cell: 'glow', color: C.fire, size: 4.5, life: t, alpha: 0.8 });
      V.aura({ life: t, every: 0.015, fn: (x, z, dt, k) => V.emit({ x: ox + 2.5 * k + rand(-0.2, 0.2), y: H * (1 - k), z: pt.z + rand(-0.2, 0.2), vy: 1, cell: 'flame', color: 0xffe0a0, color1: C.fire, size: 1, size1: 0.2, life: 0.4, rot: 0 }), follow: false, x: 0, z: 0 });
      V.later(t, () => {
        V.flash(pt.x, 1, pt.z, 0xffc080, 8, 0.35, 'flare');
        V.elemBurst(pt.x, 0.6, pt.z, 'fire', 2.2);
        V.decal(pt.x, pt.z, { tex: 'crack', r: 2.6, r0: 2.2, color: C.fire, life: 2, hold: true });
        V.light(pt.x, pt.z, C.fire, 5, 0.5);
      });
    },

    /* ═══ 地支六合 ═══ */
    /* 鼠牛奔金:衝過去的路上撒滿金幣 */
    gcRatOx(G, c) {
      V.streak(G.p.x, G.p.z, c.aim, 6, GOLD, { w: 1.4, life: 0.8 });
      V.aura({ life: 0.4, every: 0.02, fn: (x, z) => V.emit({ x, y: 0.6, z, vx: rand(-2, 2), vy: rand(2, 4), vz: rand(-2, 2), cell: 'coin', color: 0xffe080, size: 0.35, life: 0.7, grav: -14, spin: 10, blend: 1 }) });
    },
    /* 虎嘯山林:「虎」與「豬」兩個光影一起出現,一圈綠色的聲波推出去 */
    gcTigerPig(G) {
      shadow(G.p.x - 0.8, G.p.z, '虎', C.wood, { size: 2.6 });
      shadow(G.p.x + 0.8, G.p.z, '豬', 0xffb0c8, { size: 2.2 });
      for (let i = 0; i < 3; i++) V.later(i * 0.1, () => V.decal(G.p.x, G.p.z, { tex: 'ring', r: 5, r0: 0.5, color: C.wood, life: 0.5, alpha: 0.9 - i * 0.25 }));
      V.dome(G.p.x, G.p.z, { r: 1.3, color: 0xffb0c8, life: 1, op: 0.6, follow: true });
    },
    /* 天狗逐月:天上一輪月亮,四隻火焰天狗追著它跑出去 */
    gcRabbitDog(G, c) {
      const pt = arcAhead(G, c.aim, 4);
      V.emit({ x: pt.x, y: 3.2, z: pt.z, cell: 'moon', color: 0xffffff, color1: 0xfff0c0, size: 2, life: 1.4 });
      V.flash(pt.x, 3.2, pt.z, 0xfff0c0, 3.5, 1.2);
      const n0 = G.bullets.length;
      V.aura({ life: 0.6, every: 0.05, fn: () => G.bullets.forEach(b => {
        if (b.card !== 'gzRabbitDog' || b._vfx) return;
        b._vfx = true;
        beastTrail(b, C.fire, '犬', { size: 0.9, ts: 0.5, extra: b => V.emit({ x: b.x, y: 0.9, z: b.z, cell: 'flame', color: 0xffe0a0, color1: C.fire, size: 0.5, size1: 0.1, life: 0.3, rot: 0 }) });
      }) });
    },
    /* 龍吟鳳鳴:身後龍與雞的光影,金色的雷一路連鎖 */
    gcDragonRooster(G) {
      shadow(G.p.x - 0.8, G.p.z, '龍', 0x7fe0ff, { size: 2.6 });
      shadow(G.p.x + 0.8, G.p.z, '鳳', 0xffe070, { size: 2.6 });
      V.burst(G.p.x, 1.5, G.p.z, { n: 12, cell: 'feather', color: 0xfff6d0, color1: 0xffc040, speed: 3, up: 1, size: 0.45, life: 1, spin: 5, grav: -2 });
    },
    /* 毒瘴幻身:前方升起一片墨綠的毒霧 */
    gcSnakeMonkey(G, c, m) {
      m.zones.forEach(z => {
        z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 10) {
            const a = rand(0, 6.28), d = Math.sqrt(Math.random()) * z.r;
            V.emit({ x: z.x + Math.sin(a) * d, y: 0.3, z: z.z + Math.cos(a) * d, vy: 0.4, vx: rand(-0.3, 0.3), cell: 'cloud', color: 0x4a7a20, color1: 0x1a2a08, size: 1.2, size1: 2, life: 1.4, alpha: 0.55, blend: 1, fadeIn: 0.3 });
          }
        };
      });
      m.decoys.forEach(d => clouds(d.x, d.z, 5, 0x9ad060, { speed: 1, size: 0.9 }));
    },
    /* 日月交輝:頭上一左一右「日」「月」兩個字,光灑下來 */
    gcHorseGoat(G) {
      V.glyph(G.p.x - 0.9, 3, G.p.z, '日', 0xffc060, { size: 1.6, life: 1.2, rise: 0.4 });
      V.glyph(G.p.x + 0.9, 3, G.p.z, '月', 0xd8e0ff, { size: 1.6, life: 1.2, rise: 0.4 });
      V.pillar(G.p.x, G.p.z, { r: 1.6, h: 6, color: 0xfff0a0, life: 0.8 });
      V.shock(G.p.x, G.p.z, 3, 0xfff0a0);
    },

    /* ═══ 三合局(大招) ═══ */
    /* 地上一個三合的大三角,三個生肖字在三個角;四局各自的天象 */
    gcSan(G, c, m) {
      const el = c.def.el, col = C[el];
      const deck = arcDeck('ganzhi');
      const chars = (c.def.cards || []).map(id => ANIMAL[id] || (deck.cards.find(x => x.id === id) || {}).glyph || '').join('');
      ground(sanTex(chars), G.p.x, G.p.z, { r: 6, r0: 2, life: 2.2, spin: 0.4, color: col, grow: 0.25, alpha: 0.7 });
      (c.def.cards || []).forEach((id, i) => {
        const a = -Math.PI / 2 + i / 3 * Math.PI * 2;
        V.later(0.1 + i * 0.12, () => shadow(G.p.x + Math.cos(a) * 3.5, G.p.z + Math.sin(a) * 3.5, ANIMAL[id] || '令', col, { size: 2.8, life: 1.4 }));
      });
      if (el === 'water') {
        m.zones.forEach(z => z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 6) {
            const x = rand(-1, 1) * G.W, zz = rand(-1, 1) * G.H;
            V.decal(x, zz, { tex: 'ring', r: 3, r0: 0.4, color: col, life: 0.9, alpha: 0.7 });
            V.burst(x, 0.3, zz, { n: 6, cell: 'drop', color: 0xe0f4ff, color1: col, speed: 3, up: 2.5, size: 0.4, life: 0.6, grav: -12, rot: 0 });
          }
        });
      } else if (el === 'wood') {
        m.zones.forEach(z => z.vfxTick = (z, dt) => {
          for (let i = 0; i < 2; i++) V.emit({ x: rand(-1, 1) * G.W, y: rand(2, 4), z: rand(-1, 1) * G.H, vx: rand(1, 2), vy: -1, cell: 'leaf', color: 0xd8ffd0, color1: JADE, size: 0.5, life: 1.6, spin: 3, blend: 1 });
        });
      } else if (el === 'fire') {
        V.sprite(charTex('日'), G.p.x, 6, G.p.z - 2, { add: true, color: 0xffb040, w: 4, h: 4, life: 2.2, update: (k, dt, s, it) => { it.mat.opacity = Math.min(1, k / 0.2) * Math.min(1, (1 - k) / 0.3); } });
        V.flash(G.p.x, 6, G.p.z - 2, 0xffa040, 8, 2);
      } else {
        const swords = G.orbit.filter(o => o.group === 'gzSword').slice(-12);
        V.aura({ life: 6, every: 0.04, fn: () => swords.forEach(o => {
          if (o.life > 0) V.emit({ x: o.x, y: 0.8, z: o.z, cell: 'spark', stretch: true, vx: Math.cos(o.ang) * 3, vz: -Math.sin(o.ang) * 3, color: 0xffffff, color1: col, size: 0.6, size1: 0.1, life: 0.2 });
        }) });
        m.bullets.forEach(b => {
          b.vfxTrail = b => V.emit({ x: b.x, y: 0.8, z: b.z, cell: 'spark', stretch: true, vx: b.vx * 0.3, vz: b.vz * 0.3, color: 0xffffff, color1: col, size: 0.8, size1: 0.2, life: 0.2 });
        });
      }
      V.light(G.p.x, G.p.z, col, 5, 1.2);
    },
    /* 三奇(大招,v2.9.6):三張天干的符排成一列,身後浮出三個大字,每一奇一個樣子 */
    gcQi(G, c, m) {
      const el = c.def.el, col = C[el], id = c.def.id;
      const chars = { gzQiHeaven: '天', gzQiEarth: '地', gzQiHuman: '人' }[id] || '奇';
      const deck = arcDeck('ganzhi');
      const stems = (c.def.cards || []).map(x => (deck.cards.find(d => d.id === x) || {}).glyph || '').join('');
      ground(sanTex(stems), G.p.x, G.p.z, { r: 5, r0: 1.6, life: 2, spin: 0.5, color: col, grow: 0.25, alpha: 0.7 });
      shadow(G.p.x, G.p.z, chars, col, { size: 3.6, life: 1.6, follow: true });
      /* 晚一點才射出去的召喚獸彈:出現時再換上大字拖尾 */
      const tagBeasts = (ch, color, o) => V.aura({ life: 1.2, every: 0.02, fn: () => G.bullets.forEach(b => {
        if (b.card === id && !b._qi) { b._qi = true; beastTrail(b, color, ch, o); }
      }) });
      if (id === 'gzQiHeaven') {
        V.streak(G.p.x, G.p.z, c.aim, 8, C.wood, { w: 1, life: 0.7 });
        V.later(0.4, () => {
          const p = arcTargetPoint(G, c.aim, 4);
          slam(p.x, p.z, '山', C.earth, { size: 3, r: 2.6, t: 0.01 });
        });
        V.later(0.8, () => {
          V.slash({ x: G.p.x, z: G.p.z, ang: c.aim, r: 5, wide: 2.6, color: C.metal, hot: 0xffffff, thick: 0.55, dur: 0.16, life: 0.6, y: 0.7 });
          V.sprite(charTex('劍'), G.p.x + Math.sin(c.aim) * 2.5, 1.6, G.p.z + Math.cos(c.aim) * 2.5, { add: true, color: C.metal, w: 2.4, h: 2.4, life: 0.6,
            update: (k, dt, s, it) => { it.mat.opacity = 1 - k; } });
        });
      } else if (id === 'gzQiEarth') {
        V.sprite(charTex('燭'), G.p.x, 6, G.p.z - 2, { add: true, color: 0xffb040, w: 4, h: 4, life: 4, update: (k, dt, s, it) => { s.position.set(G.p.x, 6, G.p.z - 2); it.mat.opacity = 0.8 * Math.min(1, k / 0.1) * Math.min(1, (1 - k) / 0.15); } });
        V.light(G.p.x, G.p.z, 0xffa040, 4, 4);
        m.zones.forEach(z => z.vfxTick = (z, dt) => {
          if (Math.random() < dt * 10) {
            const x = rand(-1, 1) * G.W, zz = rand(-1, 1) * G.H;
            V.emit({ x, y: 0.1, z: zz, vy: rand(1, 2), cell: Math.random() < 0.5 ? 'leaf' : 'flame', rot: 0, color: 0xfff0b0, color1: Math.random() < 0.5 ? C.wood : C.fire, size: 0.5, size1: 0.1, life: 0.7, spin: 3 });
          }
        });
        tagBeasts('烏', 0xffc040, { cell: 'flame', ts: 0.6, size: 1 });
      } else {
        V.decal(G.p.x, G.p.z, { tex: 'ring', r: 12, r0: 0.5, color: col, life: 0.8, alpha: 0.9 });
        V.burst(G.p.x, 0.4, G.p.z, { n: 40, cell: 'drop', color: 0xe0f4ff, color1: col, speed: 12, up: 2, size: 0.5, life: 0.8, grav: -10, rot: 0 });
        clouds(G.p.x, G.p.z, 8, col, { speed: 6, size: 1.6, life: 1.2 });
        V.dome(G.p.x, G.p.z, { r: 1.3, color: col, life: 1.2, op: 0.6, follow: true });
        tagBeasts('劍', C.metal, { cell: 'spark', ts: 0.5, size: 0.9 });
      }
      V.light(G.p.x, G.p.z, col, 5, 1.2);
    }
  });
})();
