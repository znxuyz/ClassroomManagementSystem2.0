/* ============================================
   遊戲大廳 · 守護神獸秘儀地城 —— 資料
   ────────────────────────────────────────────
   企劃來源:docs/遊戲大廳/基礎設定_修正版.xlsx(老師交的表,已修正)。
   這裡只放「遊戲真的會用到」的那一份,寫成程式讀得懂的樣子:

     · ARC_STATS      玩家 16 項基礎屬性(表一)
     · ARC_SCHOOLS    四個流派;第一版只有盧恩符文做完,其他顯示「製作中」
     · ARC_RUNES      盧恩 22 張單牌 + 14 個組合(表二)
     · ARC_ENEMIES    一般敵人 / 精英 / 小 Boss / 大 Boss / 十層雙階段 Boss
     · ARC_RELICS     遺物(表三的子集:有程式效果的才進掉落池)
     · ARC_ACHIEVEMENTS / ARC_TALENTS  局外成長

   卡牌效果的「怎麼做」在 js/arcade/04-effects.js,這裡只描述「是什麼」。
   數值照表;表裡沒寫清楚的(能量怎麼來、補牌多快)在這裡定案,並註明。
============================================ */

/* ---------- 表一:16 項基礎屬性 ----------
   Draw_Delay 表上是 0 秒。0 秒的話手牌永遠是滿的,沒有節奏可言 ——
   試玩時就是一直狂按。改成 0.9 秒,由遺物與天賦往下壓。 */
const ARC_STATS = {
  Max_HP: 100,
  Shield: 0,
  Armor: 0,
  Elemental_Resistance: 0,       // 0~0.75
  Move_Speed: 5.0,               // 公尺/秒
  Time_Stop_Intensity: 0.8,      // 子彈時間時敵人慢多少
  Auto_Aim_Radius: 6.0,          // 公尺(鍵盤模式的自動吸附)
  Hand_Capacity: 5,              // 最多 7
  Draw_Delay: 0.9,               // 秒
  Energy_Max: 100,
  Base_Attack_Multiplier: 1.0,
  Crit_Rate: 0.05,
  Crit_Damage: 2.0,
  CC_Duration_Multiplier: 1.0,
  Terrain_Duration_Multiplier: 1.0,
  /* 以下兩項不在表一裡,是「天機」(中國神話系列加成)用的 */
  Foresight: 0,                  // 預知:看得到接下來幾張牌
  Free_Reroll: 0                 // 每層可以免費整手重洗幾次
};
/* 能量:命中 +2、擊殺 +5;三張大招要 50 */
const ARC_ENERGY = { hit: 2, kill: 5, ultimate: 50 };

/* ---------- 流派 ----------
   一局只能帶一個。一開始只有盧恩,達成條件後解鎖下一個。
   牌組資料在 01b-decks.js(ARC_DECKS)。 */
const ARC_SCHOOLS = [
  { id: 'rune',  name: '盧恩符文', icon: 'ᚱ', ready: true,
    blurb: '古老的北境刻文。元素、地形與金幣 —— 金幣越多,符文越強。',
    unlock: null },
  { id: 'tarot', name: '大阿爾克納', icon: '✶', ready: true,
    blurb: '二十二張生命歷程。時間停止、反彈與斬殺。',
    unlock: { text: '抵達第 10 層', test: m => (m.bestFloor || 0) >= 10 } },
  { id: 'iching', name: '易經卜卦', icon: '☯\uFE0E', ready: true,
    blurb: '陰陽爻排成卦象布陣,水火、風雷、山澤相生相剋。',
    unlock: { text: '擊敗任一十層守門者 3 次', test: m => (m.counts && m.counts.gate10 || 0) >= 3 } },
  { id: 'astro', name: '西洋占星', icon: '☉\uFE0E', ready: true,
    blurb: '行星與星座的引力場,把怪物吸進星河結界。',
    unlock: { text: '抵達第 20 層', test: m => (m.bestFloor || 0) >= 20 } }
];

/* ---------- 盧恩:22 張單牌 ----------
   cat:意義分類(組合技只看「同一類」);elem:元素(遺物會看);
   fx:效果怎麼做(04-effects.js 的 key);其他數字照表二。 */
const ARC_RUNE_CATS = {
  wealth: { name: '物質豐盛', color: 0xe8c45a },
  trial:  { name: '環境挑戰', color: 0x7fd0f0 },
  might:  { name: '行動力量', color: 0xf07a4a },
  bond:   { name: '人際溝通', color: 0x9fe07a },
  spirit: { name: '靈性循環', color: 0xc9a2f0 }
};

const ARC_RUNES = [
  { id: 'fehu',    glyph: 'ᚠ', name: 'Fehu',    zh: '財富',   cat: 'wealth', elem: 'phys',  fx: 'goldBolt',  dmg: 12,
    text: '射出金幣彈,命中時 15% 掉額外金幣' },
  { id: 'jera',    glyph: 'ᛃ', name: 'Jera',    zh: '收穫',   cat: 'wealth', elem: 'phys',  fx: 'thorns',    dmg: 5, dur: 3,
    text: '前方種下荊棘,每秒 5 點,3 秒' },
  { id: 'othala',  glyph: 'ᛟ', name: 'Othala',  zh: '領土',   cat: 'wealth', elem: 'none',  fx: 'ward',      dur: 5,
    text: '張開領域,站在裡面受傷 -20%,5 秒' },
  { id: 'hagalaz', glyph: 'ᚺ', name: 'Hagalaz', zh: '冰雹',   cat: 'trial',  elem: 'ice',   fx: 'hail',      dmg: 8, n: 3,
    text: '天空砸下 3 顆冰雹,每顆 8 點冰傷' },
  { id: 'isa',     glyph: 'ᛁ', name: 'Isa',     zh: '冰',     cat: 'trial',  elem: 'ice',   fx: 'iceRay',    dmg: 10,
    text: '寒冰射線 10 點,減速 30% 2 秒(穿透)' },
  { id: 'nauthiz', glyph: 'ᚾ', name: 'Nauthiz', zh: '匱乏',   cat: 'trial',  elem: 'dark',  fx: 'curse',     dur: 5,
    text: '詛咒前方目標,攻擊力減半 5 秒' },
  { id: 'thurisaz',glyph: 'ᚦ', name: 'Thurisaz',zh: '巨人',   cat: 'trial',  elem: 'phys',  fx: 'spikes',    dmg: 15,
    text: '前方地面一排地刺,15 點' },
  { id: 'perthro', glyph: 'ᛈ', name: 'Perthro', zh: '命運之杯',cat: 'trial', elem: 'none',  fx: 'random',
    text: '隨機施放另一張盧恩的單發技能' },
  { id: 'uruz',    glyph: 'ᚢ', name: 'Uruz',    zh: '野牛',   cat: 'might',  elem: 'phys',  fx: 'charge',    dmg: 20,
    text: '向前霸體衝撞,20 點' },
  { id: 'kenaz',   glyph: 'ᚲ', name: 'Kenaz',   zh: '火炬',   cat: 'might',  elem: 'fire',  fx: 'fireball',  dmg: 18,
    text: '射出火球,18 點火傷' },
  { id: 'algiz',   glyph: 'ᛉ', name: 'Algiz',   zh: '保護',   cat: 'might',  elem: 'none',  fx: 'aegis',     dur: 4,
    text: '擋下 1 次飛行道具,4 秒' },
  { id: 'tiwaz',   glyph: 'ᛏ', name: 'Tiwaz',   zh: '戰神',   cat: 'might',  elem: 'phys',  fx: 'slash',     dmg: 35,
    text: '前方重斬,35 點' },
  { id: 'sowilo',  glyph: 'ᛋ', name: 'Sowilo',  zh: '太陽',   cat: 'might',  elem: 'fire',  fx: 'sunAura',   dmg: 6, dur: 3,
    text: '身邊太陽光環,每 0.5 秒 6 點,3 秒' },
  { id: 'ansuz',   glyph: 'ᚨ', name: 'Ansuz',   zh: '信使',   cat: 'bond',   elem: 'wind',  fx: 'gust',      dmg: 8,
    text: '風之波 8 點,擊退 2 格' },
  { id: 'raidho',  glyph: 'ᚱ', name: 'Raidho',  zh: '旅行',   cat: 'bond',   elem: 'none',  fx: 'haste',     dur: 3,
    text: '移動速度 +30%,3 秒' },
  { id: 'gebo',    glyph: 'ᚷ', name: 'Gebo',    zh: '禮物',   cat: 'bond',   elem: 'phys',  fx: 'hook',      dmg: 5,
    text: '勾索 5 點,把目標拉近 3 格' },
  { id: 'wunjo',   glyph: 'ᚹ', name: 'Wunjo',   zh: '快樂',   cat: 'bond',   elem: 'none',  fx: 'charm',     dur: 1.5,
    text: '前方怪物原地發呆 1.5 秒' },
  { id: 'mannaz',  glyph: 'ᛗ', name: 'Mannaz',  zh: '人類',   cat: 'bond',   elem: 'none',  fx: 'decoy',     hp: 30, dur: 3,
    text: '召喚分身吸引怪物(30 血,3 秒)' },
  { id: 'eihwaz',  glyph: 'ᛇ', name: 'Eihwaz',  zh: '紅豆杉', cat: 'spirit', elem: 'none',  fx: 'sacrifice',
    text: '消耗 5% 目前生命,立刻補 1 張牌' },
  { id: 'ehwaz',   glyph: 'ᛖ', name: 'Ehwaz',   zh: '馬',     cat: 'spirit', elem: 'none',  fx: 'blink',     dist: 4,
    text: '向前瞬移 4 格' },
  { id: 'berkano', glyph: 'ᛒ', name: 'Berkano', zh: '樺樹',   cat: 'spirit', elem: 'holy',  fx: 'heal',      heal: 10,
    text: '回復 10 點生命' },
  { id: 'dagaz',   glyph: 'ᛞ', name: 'Dagaz',   zh: '黎明',   cat: 'spirit', elem: 'holy',  fx: 'cleanse',
    text: '解除減速等異常,並獲得 4 護盾' }
];

/* ---------- 盧恩:組合技與大招 ----------
   cards:要選哪幾張(順序不拘);三張的是大招,要 50 能量並觸發子彈時間。
   表上兩個缺牌的組合已補:曜日護盾 = ᛉ+ᛋ,戰神狂暴怒火 = ᚢ+ᛉ+ᛏ。 */
const ARC_RUNE_COMBOS = [
  { id: 'goldRain',   name: '金幣雨',           cards: ['fehu', 'jera'],            fx: 'goldRain',
    text: '3 秒金幣雨,每枚 10 點,另得 6 金幣' },
  { id: 'wealthField',name: '財富領域',         cards: ['fehu', 'othala'],          fx: 'wealthField',
    text: '6 秒領域:金幣掉落 ×2,受傷 -20%' },
  { id: 'earthDomain',name: '大地的絕對領地',   cards: ['fehu', 'jera', 'othala'],  fx: 'earthDomain', ult: true,
    text: '80 點範圍傷害、暈眩 3 秒、無敵 2 秒' },
  { id: 'absZero',    name: '絕對零度',         cards: ['isa', 'hagalaz'],          fx: 'absZero',
    text: '前方範圍凍結 2 秒' },
  { id: 'frostSpike', name: '地刺冰霜',         cards: ['thurisaz', 'isa'],         fx: 'frostSpike',
    text: '冰地刺 15 點,減速 50% 3 秒' },
  { id: 'blizzard',   name: '末日寒冬暴風雪',   cards: ['hagalaz', 'isa', 'nauthiz'], fx: 'blizzard', ult: true,
    text: '暴風雪每秒 12 點 5 秒,敵人受傷 +40%' },
  { id: 'fateSpikes', name: '命運突刺暴劫',     cards: ['perthro', 'thurisaz', 'hagalaz'], fx: 'fateSpikes', ult: true,
    text: '八方地刺,每根 30 點並擊飛' },
  { id: 'fireChariot',name: '烈火戰車',         cards: ['uruz', 'kenaz'],           fx: 'fireChariot',
    text: '衝撞 30 點,路徑燃燒每秒 8 點 3 秒' },
  { id: 'sunShield',  name: '曜日護盾',         cards: ['algiz', 'sowilo'],         fx: 'sunShield',
    text: '擋 1 次傷害,周圍怪物致盲 2 秒' },
  { id: 'ragnarok',   name: '諸神黃昏‧曜日斬', cards: ['kenaz', 'tiwaz', 'sowilo'], fx: 'ragnarok', ult: true,
    text: '220 點火焰巨斬,必定爆擊' },
  { id: 'berserk',    name: '戰神狂暴怒火',     cards: ['uruz', 'algiz', 'tiwaz'],  fx: 'berserk', ult: true,
    text: '6 秒:攻擊 +50%、移速 +30%、補牌快一倍、霸體' },
  { id: 'windTrail',  name: '風之軌跡',         cards: ['ansuz', 'raidho'],         fx: 'windTrail',
    text: '4 秒移速 +40%,每 0.5 秒推開周圍怪物' },
  { id: 'stormSym',   name: '連鎖風暴交響曲',   cards: ['ansuz', 'raidho', 'mannaz'], fx: 'stormSym', ult: true,
    text: '三道閃電各 45 點,連鎖彈跳 6 次' },
  { id: 'whiteHorse', name: '白馬躍遷',         cards: ['ehwaz', 'berkano'],        fx: 'whiteHorse',
    text: '瞬移、回 15 血,落地暈眩周圍 1 秒' },
  { id: 'nirvana',    name: '世界樹之涅槃',     cards: ['eihwaz', 'berkano', 'dagaz'], fx: 'nirvana', ult: true,
    text: '生命全滿,全場怪物 50 點神聖傷害' }
];

/* ---------- 敵人 ----------
   hp/dmg 是第 1 層的值,往下每一層會再乘(見 ArcDungeon.scale)。
   shape:畫法(03-engine.js 的 buildEnemyMesh) */
const ARC_ENEMIES = {
  wisp:    { name: '霧魂',   hp: 26, dmg: 8,  speed: 2.6, r: 0.42, ai: 'chase',  shape: 'wisp',   color: 0x8a7cff, gold: 1 },
  archer:  { name: '骨弓手', hp: 22, dmg: 7,  speed: 2.0, r: 0.42, ai: 'shoot',  shape: 'archer', color: 0xd9d2c0, gold: 1,
             range: 7, fire: 1.8, bullet: { speed: 6.5, dmg: 7 } },
  brute:   { name: '岩甲蟲', hp: 70, dmg: 14, speed: 1.4, r: 0.7,  ai: 'charge', shape: 'brute',  color: 0x8a6a4a, gold: 2, armor: 2 },
  caster:  { name: '咒術師', hp: 30, dmg: 6,  speed: 1.7, r: 0.45, ai: 'cast',   shape: 'caster', color: 0x5ad0b0, gold: 2,
             range: 8, fire: 2.6, bullet: { speed: 5, dmg: 6, n: 5, spread: 0.9 } },
  bomber:  { name: '爆裂菇', hp: 16, dmg: 18, speed: 3.4, r: 0.38, ai: 'bomb',   shape: 'bomber', color: 0xe0704a, gold: 1 },
  /* 深層才出現的(每十層換一種地貌,也換一種新怪) */
  frostbat:{ name: '霜翼蝠', hp: 24, dmg: 8,  speed: 3.8, r: 0.4,  ai: 'zigzag', shape: 'bat',    color: 0x9fe0ff, gold: 1 },
  lavaslug:{ name: '熔岩蛞蝓', hp: 60, dmg: 10, speed: 1.3, r: 0.6, ai: 'trail',  shape: 'slug',   color: 0xff7a3a, gold: 2 },
  shade:   { name: '影刺客', hp: 34, dmg: 16, speed: 2.2, r: 0.42, ai: 'blink',  shape: 'shade',  color: 0x5a3a8a, gold: 2 }
};
/* 第幾層開始出現 */
const ARC_ENEMY_FROM = { wisp: 1, archer: 1, bomber: 2, brute: 3, caster: 4, frostbat: 11, lavaslug: 21, shade: 31 };

const ARC_BOSSES = {
  /* 個位數 3、8 */
  knight: { name: '霧影騎士', hp: 420, dmg: 14, speed: 2.4, r: 0.9, shape: 'knight', color: 0x6a5acd, gold: 15, mini: true },
  /* 個位數 5 */
  treant: { name: '深淵樹妖', hp: 760, dmg: 16, speed: 1.2, r: 1.3, shape: 'treant', color: 0x4f7a3a, gold: 30 },
  /* 每十層:兩階段 */
  warden: { name: '混沌守門者', hp: 1100, dmg: 18, speed: 1.8, r: 1.4, shape: 'warden', color: 0xb04acd, gold: 50, phases: 2 }
};

/* ---------- 遺物 ----------
   表三的子集。每一件都有 hook,在 04-effects.js 的 ArcRelicFx 裡實作。
   up:true 的是可升級家族(I/II/III,數值陣列依階取),其餘固定。
   pool:'gen' 通用、'rune' 盧恩專用。rarity:銅 1 / 銀 2 / 金 3 / 幻彩 4。
   code 對回表三的遺物代碼,以後要查原文就搜這個。 */
const ARC_RELICS = [
  /* 通用・固定 */
  { id: 'dawnStone',  code: 'GEN_FIX_1',  pool: 'gen', rarity: 1, icon: '💎', name: '破曉生命石',
    text: '受到致命傷害時保留 1 點生命並無敵 2 秒(每局一次)' },
  { id: 'turtle',     code: 'GEN_FIX_2',  pool: 'gen', rarity: 1, icon: '🐢', name: '玄武龜甲',
    text: 'Armor +2;受傷時向攻擊者彈出龜甲碎片 8 點' },
  { id: 'eclipse',    code: 'GEN_FIX_3',  pool: 'gen', rarity: 1, icon: '🌘', name: '月蝕鏡片',
    text: '每擊敗 8 隻敵人,下次施法多一枚追蹤月刃 18 點' },
  { id: 'echoFlute',  code: 'GEN_FIX_5',  pool: 'gen', rarity: 1, icon: '🦴', name: '回聲骨笛',
    text: '施法 0.6 秒後在原方向重播一道 35% 傷害的殘響' },
  { id: 'ashHeart',   code: 'GEN_FIX_6',  pool: 'gen', rarity: 1, icon: '❤️‍🔥', name: '灰燼心臟',
    text: '生命低於 35% 時,火焰命中留下灰燼地帶' },
  { id: 'dreamNet',   code: 'GEN_FIX_7',  pool: 'gen', rarity: 1, icon: '🕸️', name: '琥珀捕夢網',
    text: '每 12 秒攔下一枚子彈,反射回去 12 點' },
  { id: 'quiver',     code: 'GEN_FIX_10', pool: 'gen', rarity: 1, icon: '🏹', name: '獵星者箭袋',
    text: '每施法 4 次,追加 3 支星矢各 10 點' },
  { id: 'bell',       code: 'GEN_FIX_11', pool: 'gen', rarity: 1, icon: '🔔', name: '銅鐘碎片',
    text: '每 10 秒震盪周圍 2 公尺,10 點並打斷' },
  { id: 'mask',       code: 'GEN_FIX_15', pool: 'gen', rarity: 1, icon: '🎭', name: '靜默面具',
    text: '靜止 1.2 秒後,下一次攻擊必定爆擊' },
  { id: 'thunderRing',code: 'GEN_FIX_18', pool: 'gen', rarity: 2, icon: '💍', name: '雷鳴指環',
    text: '爆擊時跳一道 12 點雷電到附近敵人' },
  { id: 'mirror',     code: 'GEN_FIX_23', pool: 'gen', rarity: 2, icon: '🪞', name: '鏡面甲片',
    text: '每 7 秒一面鏡片擋子彈,並反射 15 點光彈' },
  { id: 'frostCompass',code:'GEN_FIX_25', pool: 'gen', rarity: 2, icon: '🧭', name: '寒霜羅盤',
    text: '每 6 秒定身最近的敵人 1 秒(Boss 改減速)' },
  { id: 'greedPurse', code: 'GEN_FIX_26', pool: 'gen', rarity: 2, icon: '👛', name: '貪婪錢袋',
    text: '金幣掉落 20% 機率多一枚' },
  { id: 'warHorn',    code: 'GEN_FIX_27', pool: 'gen', rarity: 2, icon: '📯', name: '戰場號角',
    text: '房間剩 3 隻以下時震波 25 點(每波一次)' },
  { id: 'candle',     code: 'GEN_FIX_29', pool: 'gen', rarity: 2, icon: '🕯️', name: '守夜燭台',
    text: '生命低於 50% 時,技能命中回 1 血' },
  /* 通用・可升級 */
  { id: 'odinEye',    code: 'GEN_UP_1',   pool: 'gen', up: true, icon: '👁️', name: '奧丁的殘缺眼罩',
    lv: { dmg: [10, 16, 24] }, text: l => `移動 1 秒後,下次施法多一發追蹤眼光彈 ${l.dmg} 點` },
  { id: 'norns',      code: 'GEN_UP_2',   pool: 'gen', up: true, icon: '🧵', name: '命運的三女神之線',
    lv: { need: [3, 3, 2], dmg: [18, 25, 35] }, text: l => `命中累積 ${l.need} 線,射出命運剪刃 ${l.dmg} 點真實傷害` },
  { id: 'ouroboros',  code: 'GEN_UP_3',   pool: 'gen', up: true, icon: '🐍', name: '銜尾蛇之環',
    lv: { delay: [1.0, 0.7, 0.5], pct: [0.3, 0.45, 0.6] }, text: l => `施法 ${l.delay} 秒後回返一發 ${Math.round(l.pct * 100)}% 傷害` },
  { id: 'yggFruit',   code: 'GEN_UP_5',   pool: 'gen', up: true, icon: '🍎', name: '世界樹之果',
    lv: { need: [8, 6, 5], heal: [5, 7, 10] }, text: l => `每擊敗 ${l.need} 名敵人回 ${l.heal} 血(滿血轉護盾)` },
  { id: 'drum',       code: 'GEN_UP_6',   pool: 'gen', up: true, icon: '🥁', name: '英靈殿的戰鼓',
    lv: { n: [2, 3, 4], dmg: [6, 8, 10] }, text: l => `連續施放不同技能,追加 ${l.n} 枚音波各 ${l.dmg} 點` },
  { id: 'thorBelt',   code: 'GEN_UP_8',   pool: 'gen', up: true, icon: '⚡', name: '雷神索爾的腰帶',
    lv: { n: [1, 2, 3], dmg: [8, 10, 12], cd: [5, 4, 3] }, text: l => `受傷時放出 ${l.n} 道雷弧各 ${l.dmg} 點(冷卻 ${l.cd} 秒)` },
  { id: 'freyaRobe',  code: 'GEN_UP_10',  pool: 'gen', up: true, icon: '🪶', name: '芙蕾雅的羽衣',
    lv: { every: [10, 8, 6], sh: [8, 12, 16], n: [3, 4, 5] }, text: l => `生命低於 40% 時每 ${l.every} 秒得 ${l.sh} 護盾並散射 ${l.n} 枚羽刃` },
  { id: 'cyclops',    code: 'GEN_UP_12',  pool: 'gen', up: true, icon: '🔨', name: '獨眼巨人的鍛錘',
    lv: { dmg: [15, 22, 30], cd: [2, 1.5, 1] }, text: l => `命中精英或 Boss 時追加落錘 ${l.dmg} 點` },
  { id: 'hourglass',  code: 'GEN_UP_14',  pool: 'gen', up: true, icon: '⏳', name: '命運之神的時間沙漏',
    lv: { add: [2, 5, 5], cap: [10, 20, 30] }, text: l => `每 5 秒 +${l.add} 護盾(上限 ${l.cap})` },
  { id: 'urdWell',    code: 'GEN_UP_15',  pool: 'gen', up: true, icon: '🏺', name: '命運泉水的容器',
    lv: { need: [3, 3, 2], en: [8, 12, 16] }, text: l => `每施放 ${l.need} 次組合技回 ${l.en} 能量` },
  { id: 'serpent',    code: 'GEN_UP_19',  pool: 'gen', up: true, icon: '🐉', name: '塵世巨蟒的鱗片',
    lv: { every: [8, 7, 6], n: [2, 3, 4], dmg: [6, 8, 10] }, text: l => `每 ${l.every} 秒生成 ${l.n} 枚環繞鱗片,${l.dmg} 點並消彈` },
  { id: 'helVeil',    code: 'GEN_UP_20',  pool: 'gen', up: true, icon: '🖤', name: '死之國的黑紗',
    lv: { p: [0.2, 0.3, 0.4], dmg: [12, 16, 20] }, text: l => `擊殺時 ${Math.round(l.p * 100)}% 生成靈魂追蹤彈 ${l.dmg} 點` },
  /* 盧恩・固定 */
  { id: 'fehuCoin',   code: '盧恩符_FIX_1',  pool: 'rune', rarity: 2, icon: 'ᚠ', name: 'Fehu 豐饒金幣',
    text: 'Fehu 類命中時噴出金幣(每次施法最多 3 枚)' },
  { id: 'isaNotch',   code: '盧恩符_FIX_4',  pool: 'rune', rarity: 2, icon: 'ᛁ', name: 'Isa 永凍刻痕',
    text: 'Isa 命中已減速的敵人追加凍結 0.6 秒' },
  { id: 'hailCore',   code: '盧恩符_FIX_5',  pool: 'rune', rarity: 2, icon: 'ᚺ', name: 'Hagalaz 冰雹核心',
    text: '冰雹落地分裂 3 枚小冰晶各 5 點' },
  { id: 'kenazWick',  code: '盧恩符_FIX_7',  pool: 'rune', rarity: 2, icon: 'ᚲ', name: 'Kenaz 火炬芯',
    text: '火球留下燃燒印記,2 秒內再受火傷 +8' },
  { id: 'uruzHorn',   code: '盧恩符_FIX_8',  pool: 'rune', rarity: 2, icon: 'ᚢ', name: 'Uruz 野牛角',
    text: '衝撞每撞一隻留下碎片,結束時爆開各 8 點' },
  { id: 'iceFire',    code: '盧恩符_FIX_13', pool: 'rune', rarity: 3, icon: '☯', name: '冰火雙生環',
    text: '同一目標先後受火與冰傷,引爆 22 點' },
  { id: 'stag',       code: '盧恩符_FIX_14', pool: 'rune', rarity: 3, icon: '🦌', name: '雷霆鹿角',
    text: '符文爆擊時落雷 16 點' },
  { id: 'warBanner',  code: '盧恩符_FIX_18', pool: 'rune', rarity: 3, icon: '🚩', name: '諸神戰旗',
    text: '施放大招時生成 3 枚守護符片擋子彈' },
  { id: 'raven',      code: '盧恩符_FIX_20', pool: 'rune', rarity: 3, icon: '🐦‍⬛', name: '奧丁渡鴉羽',
    text: '符文命中精英或 Boss 時,渡鴉俯衝 18 點' },
  /* 盧恩・可升級 */
  { id: 'cornucopia', code: '盧恩符_UP_1',  pool: 'rune', up: true, icon: '🌽', name: '豐饒之角',
    lv: { every: [5, 4, 3] }, text: l => `金幣彈每命中 ${l.every} 次,噴出 3 枚散射金幣彈` },
  { id: 'thorHammer', code: '盧恩符_UP_3',  pool: 'rune', up: true, icon: '🔨', name: '索爾的風暴雷錘',
    lv: { n: [2, 4, 6], dmg: [10, 12, 15] }, text: l => `每次施法多發 ${l.n} 顆追蹤雷球各 ${l.dmg} 點` },
  { id: 'runeStele',  code: '盧恩符_UP_4',  pool: 'rune', up: true, icon: '🪨', name: '奧丁的盧恩石碑',
    lv: { dmg: [20, 30, 45] }, text: l => `敵人受兩種符文後被刻印,下次命中引爆 ${l.dmg} 點真實傷害` },
  { id: 'fimbul',     code: '盧恩符_UP_8',  pool: 'rune', up: true, icon: '❄️', name: '芬布爾之冬的寒流',
    lv: { r: [1.5, 2, 2.5], dmg: [10, 15, 20], slow: [0.2, 0.25, 0.3] }, text: l => `冰符文命中生成半徑 ${l.r} 冰環 ${l.dmg} 點` },
  { id: 'surtr',      code: '盧恩符_UP_9',  pool: 'rune', up: true, icon: '🗡️', name: '蘇爾特的烈焰巨劍',
    lv: { dur: [2, 3, 4], dmg: [5, 7, 9] }, text: l => `火符文命中留下 ${l.dur} 秒火徑,每 0.5 秒 ${l.dmg} 點` }
];
const ARC_RARITY = { 1: '銅', 2: '銀', 3: '金', 4: '幻彩' };

/* ---------- 成就(25 個) ----------
   顯示在學生端左邊的「成就」選單(js/arcade/07-achievements.js),不在遊戲裡面。
   check(run, meta):一局結束時判斷;dust:給多少星塵;
   prog(meta):累計型成就的進度 [現在, 目標],成就頁畫進度條用;
   tier:1 入門 / 2 進階 / 3 傳說(徽章外框的顏色)。
   順序就是成就頁的排列順序,新的只能加在最後(已拿到的用 id 記)。 */
const ARC_ACHIEVEMENTS = [
  { id: 'first',   tier: 1, icon: '🚪', name: '踏入地城',   text: '完成第一局',                dust: 20,  check: (r, m) => (m.runs || 0) >= 1 },
  { id: 'f3',      tier: 1, icon: '⚔️', name: '騎士殞落',   text: '擊敗第 3 層的霧影騎士',     dust: 30,  check: r => r.floor > 3 },
  { id: 'f5',      tier: 1, icon: '🌳', name: '伐倒樹妖',   text: '擊敗第 5 層的深淵樹妖',     dust: 50,  check: r => r.floor > 5 },
  { id: 'f10',     tier: 2, icon: '👁️', name: '守門者之死', text: '擊敗第 10 層的混沌守門者',  dust: 120, check: r => r.floor > 10 },
  { id: 'f15',     tier: 2, icon: '🕳️', name: '深淵行者',   text: '抵達第 15 層',              dust: 150, check: r => r.floor >= 15,
    prog: m => [m.bestFloor || 0, 15] },
  { id: 'kill100', tier: 1, icon: '💀', name: '百鬼退散',   text: '一局擊敗 100 隻',           dust: 40,  check: r => r.kills >= 100 },
  { id: 'kill1k',  tier: 2, icon: '🏆', name: '千鬼退散',   text: '累計擊敗 1000 隻',          dust: 100, check: (r, m) => (m.totalKills || 0) >= 1000,
    prog: m => [m.totalKills || 0, 1000] },
  { id: 'ult10',   tier: 1, icon: '🌟', name: '大招連發',   text: '一局施放 10 次大招',        dust: 40,  check: r => r.ults >= 10 },
  { id: 'relic8',  tier: 1, icon: '🎒', name: '收藏家',     text: '一局帶著 8 件遺物',         dust: 40,  check: r => r.relics >= 8 },
  { id: 'rich',    tier: 1, icon: '💰', name: '北境富豪',   text: '一局身上同時有 300 金幣',   dust: 40,  check: r => r.maxGold >= 300 },
  { id: 'noHit',   tier: 1, icon: '🛡️', name: '毫髮無傷',   text: '一層完全沒受傷就通過',      dust: 30,  check: r => r.cleanFloors >= 1 },
  { id: 'combo15', tier: 2, icon: '🔗', name: '組合大師',   text: '一局用過該流派全部的組合',  dust: 80,  check: r => r.comboTotal && r.combosSeen >= r.comboTotal },
  { id: 'tarot1',  tier: 2, icon: '✶', name: '命運翻開',   text: '用大阿爾克納抵達第 10 層',  dust: 60,  check: r => r.school === 'tarot' && r.floor >= 10 },
  { id: 'iching1', tier: 2, icon: '☯', name: '卦象成陣',   text: '用易經卜卦抵達第 10 層',    dust: 60,  check: r => r.school === 'iching' && r.floor >= 10 },
  { id: 'astro1',  tier: 2, icon: '☉', name: '星河行者',   text: '用西洋占星抵達第 10 層',    dust: 60,  check: r => r.school === 'astro' && r.floor >= 10 },
  /* 第二批(25 個成就版) */
  { id: 'rune1',   tier: 2, icon: 'ᚱ', name: '符文刻印師', text: '用盧恩符文抵達第 10 層',    dust: 60,  check: r => r.school === 'rune' && r.floor >= 10 },
  { id: 'allFour', tier: 3, icon: '🔮', name: '四象歸一',   text: '四個流派都抵達過第 10 層',  dust: 200,
    check: (r, m) => ['rune1', 'tarot1', 'iching1', 'astro1'].every(id => (m.achievements || []).includes(id)),
    prog: m => [['rune1', 'tarot1', 'iching1', 'astro1'].filter(id => (m.achievements || []).includes(id)).length, 4] },
  { id: 'f25',     tier: 3, icon: '🌋', name: '深淵之心',   text: '抵達第 25 層',              dust: 250, check: r => r.floor >= 25,
    prog: m => [m.bestFloor || 0, 25] },
  { id: 'gate3',   tier: 3, icon: '🗝️', name: '守門者剋星', text: '累計擊敗混沌守門者 3 次',   dust: 150, check: (r, m) => ((m.counts || {}).gate10 || 0) >= 3,
    prog: m => [(m.counts || {}).gate10 || 0, 3] },
  { id: 'kill300', tier: 2, icon: '☠️', name: '萬鬼辟易',   text: '一局擊敗 300 隻',           dust: 90,  check: r => r.kills >= 300 },
  { id: 'relic15', tier: 2, icon: '🧰', name: '遺物獵人',   text: '一局帶著 15 件遺物',        dust: 80,  check: r => r.relics >= 15 },
  { id: 'forge3',  tier: 2, icon: '⚒️', name: '鍛造大師',   text: '一局把一件可升級遺物升到 III', dust: 60, check: r => (r.maxLv || 0) >= 3 },
  { id: 'clean3',  tier: 3, icon: '💠', name: '無瑕之舞',   text: '一局有 3 層完全沒受傷',     dust: 120, check: r => r.cleanFloors >= 3 },
  { id: 'runs10',  tier: 1, icon: '🎟️', name: '地城常客',   text: '累計玩 10 局',              dust: 50,  check: (r, m) => (m.runs || 0) >= 10,
    prog: m => [m.runs || 0, 10] },
  { id: 'dust1k',  tier: 3, icon: '✨', name: '星塵收藏家', text: '累計獲得 1000 星塵',        dust: 100, check: (r, m) => (m.dustTotal || 0) >= 1000,
    prog: m => [m.dustTotal || 0, 1000] },
  /* 第三批:天干地支、煉金術(30 個成就版) */
  { id: 'ganzhi1', tier: 2, icon: '甲', name: '干支通曉',   text: '用天干地支抵達第 10 層',    dust: 60,  check: r => r.school === 'ganzhi' && r.floor >= 10 },
  { id: 'alchemy1',tier: 2, icon: '⚗️', name: '煉金學徒',   text: '用煉金術抵達第 10 層',      dust: 60,  check: r => r.school === 'alchemy' && r.floor >= 10 },
  { id: 'wuxing',  tier: 2, icon: '☯', name: '五行流轉',   text: '一局觸發 30 次五行相生',    dust: 80,  check: r => (r.flow || 0) >= 30 },
  { id: 'stone3',  tier: 3, icon: '🔴', name: '賢者之石',   text: '一局煉成 3 次賢者之石',     dust: 120, check: r => (r.stones || 0) >= 3 },
  { id: 'allSix',  tier: 3, icon: '🌌', name: '六道歸一',   text: '六個流派都抵達過第 10 層',  dust: 300,
    check: (r, m) => ['rune1', 'tarot1', 'iching1', 'astro1', 'ganzhi1', 'alchemy1'].every(id => (m.achievements || []).includes(id)),
    prog: m => [['rune1', 'tarot1', 'iching1', 'astro1', 'ganzhi1', 'alchemy1'].filter(id => (m.achievements || []).includes(id)).length, 6] }
];

/* ---------- 天賦樹(局外成長) ----------
   三條路,每一格用星塵買;需要前一格。數值刻意小 ——
   新手和老手的差距要來自操作與選遺物,不是來自天數。 */
const ARC_TALENTS = [
  { id: 'hp1',   path: 'life',  name: '堅韌 I',   cost: 30,  text: '最大生命 +10',      mod: { Max_HP: 10 } },
  { id: 'hp2',   path: 'life',  name: '堅韌 II',  cost: 70,  need: 'hp1', text: '最大生命 +15', mod: { Max_HP: 15 } },
  { id: 'arm1',  path: 'life',  name: '岩膚',     cost: 120, need: 'hp2', text: 'Armor +1、開局 10 護盾', mod: { Armor: 1, startShield: 10 } },
  { id: 'atk1',  path: 'might', name: '鋒芒 I',   cost: 30,  text: '基礎攻擊 +5%',      mod: { Base_Attack_Multiplier: 0.05 } },
  { id: 'crit1', path: 'might', name: '洞察',     cost: 70,  need: 'atk1', text: '爆擊率 +4%', mod: { Crit_Rate: 0.04 } },
  { id: 'atk2',  path: 'might', name: '鋒芒 II',  cost: 120, need: 'crit1', text: '基礎攻擊 +10%', mod: { Base_Attack_Multiplier: 0.10 } },
  { id: 'draw1', path: 'arcane', name: '靈巧',    cost: 30,  text: '補牌延遲 -0.1 秒',   mod: { Draw_Delay: -0.1 } },
  { id: 'en1',   path: 'arcane', name: '蓄能',    cost: 70,  need: 'draw1', text: '開局 30 能量', mod: { startEnergy: 30 } },
  { id: 'hand1', path: 'arcane', name: '博學',    cost: 160, need: 'en1', text: '手牌上限 +1', mod: { Hand_Capacity: 1 } }
];
const ARC_TALENT_PATHS = { life: '生命', might: '力量', arcane: '秘儀' };

/* 守護神獸的學生(已經是第四階)星塵 ×1.2:
   故事上牠「本來就是這個型態」,不是暫時變身,所以收穫多一點。 */
const ARC_GUARDIAN_BONUS = 1.2;
