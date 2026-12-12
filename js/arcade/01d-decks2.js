/* ============================================
   遊戲大廳 · 第五、六個流派:天干地支、煉金術
   ────────────────────────────────────────────
   格式和 01b-decks.js 一樣;效果在 04d-schools2-fx.js。

   天干地支(ganzhi)
     · 十天干 = 十個上古神話的「術」,牌面是天干本字(甲乙丙丁…),
       名字換成神話:建木、纏龍藤、金烏、燭龍、不周山、息壤、干將、莫邪、北冥、甘霖。
     · 十二地支 = 十二生肖的「召喚」。
     · 分類照五行(木火土金水),顏色也是五行色。
     · 組合:天干五合(2 張)、地支六合(2 張)、三合局(3 張大招)。
     · 流派特性「五行相生」:這一次施法的五行,剛好是上一次「生」出來的
       (木→火→土→金→水→木),傷害 +25%。

   煉金術(alchemy)
     · 三原質(硫、汞、鹽)+ 七金屬(鉛錫鐵銅水銀銀金)+ 十二道工序
       (黑化、白化、黃化、紅化各三道)= 22 張。
     · 組合:相鄰金屬嬗變(2 張)、同一階段任 2 道工序(2 張)、
       同一階段 3 道工序(大招)、硫汞鹽 = 賢者之石(大招)、金 + 投射 = 點石成金。
============================================ */

/* ═════════ 天干地支 ═════════ */
const ARC_GANZHI_CATS = {
  wood:  { name: '木', color: 0x6fd08a },
  fire:  { name: '火', color: 0xff7a4a },
  earth: { name: '土', color: 0xd8b060 },
  metal: { name: '金', color: 0xe6e6f2 },
  water: { name: '水', color: 0x5ab0ff }
};
/* 五行相生:木生火、火生土、土生金、金生水、水生木 */
const ARC_WUXING_NEXT = { wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water', water: 'wood' };

const ARC_GANZHI = [
  /* 十天干 */
  { id: 'jia',  glyph: '甲', name: '甲木 · 建木',   zh: '建木',   cat: 'wood',  elem: 'phys',    fx: 'gzJia',  dmg: 18,
    text: '通天神木從地底一路竄出,前方一排木刺各 18 點' },
  { id: 'yi',   glyph: '乙', name: '乙木 · 纏龍藤', zh: '纏龍藤', cat: 'wood',  elem: 'poison',  fx: 'gzYi',
    text: '鎖定處長出藤蔓 3 秒:每 0.5 秒 5 點,纏住的怪減速 50%' },
  { id: 'bing', glyph: '丙', name: '丙火 · 金烏',   zh: '金烏',   cat: 'fire',  elem: 'fire',    fx: 'gzBing', dmg: 24,
    text: '三足金烏化成追蹤火球 24 點,落地再炸一圈 10 點' },
  { id: 'ding', glyph: '丁', name: '丁火 · 燭龍',   zh: '燭龍',   cat: 'fire',  elem: 'fire',    fx: 'gzDing', dmg: 14,
    text: '燭龍睜眼噴火:前方扇形 14 點,之後 2 秒每 0.5 秒再燒 4 點' },
  { id: 'wu',   glyph: '戊', name: '戊土 · 不周山', zh: '不周山', cat: 'earth', elem: 'phys',    fx: 'gzWu',   dmg: 22,
    text: '天柱砸落:鎖定處 22 點、40% 暈眩 1 秒;自己 Armor +3 4 秒' },
  { id: 'ji',   glyph: '己', name: '己土 · 息壤',   zh: '息壤',   cat: 'earth', elem: 'phys',    fx: 'gzJi',
    text: '腳下長出會自己生長的神土 4 秒:每秒回 2 血,踩進來的怪減速 30%' },
  { id: 'geng', glyph: '庚', name: '庚金 · 干將',   zh: '干將',   cat: 'metal', elem: 'phys',    fx: 'gzGeng', dmg: 28,
    text: '雄劍干將橫掃前方大扇形,28 點' },
  { id: 'xin',  glyph: '辛', name: '辛金 · 莫邪',   zh: '莫邪',   cat: 'metal', elem: 'holy',    fx: 'gzXin',  dmg: 14,
    text: '雌劍莫邪化成兩道穿透飛劍各 14 點;得 10 護盾' },
  { id: 'ren',  glyph: '壬', name: '壬水 · 北冥',   zh: '北冥',   cat: 'water', elem: 'water',   fx: 'gzRen',  dmg: 16,
    text: '北冥巨浪 16 點,把前方的怪推開並弄濕' },
  { id: 'gui',  glyph: '癸', name: '癸水 · 甘霖',   zh: '甘霖',   cat: 'water', elem: 'water',   fx: 'gzGui',
    text: '鎖定處降下甘霖 4 秒:每 0.5 秒 4 點、潮濕減速 30%;自己回 6 血' },
  /* 十二地支(生肖) */
  { id: 'rat',     glyph: '子', name: '子水 · 靈鼠', zh: '靈鼠', cat: 'water', elem: 'phys',    fx: 'gzRat',     dmg: 8,
    text: '放出 3 隻追蹤靈鼠各 8 點,咬中 25% 叼回 1 枚金幣' },
  { id: 'ox',      glyph: '丑', name: '丑土 · 鐵牛', zh: '鐵牛', cat: 'earth', elem: 'phys',    fx: 'gzOx',      dmg: 24,
    text: '鐵牛衝鋒 5 格,撞到的怪 24 點並撞飛' },
  { id: 'tiger',   glyph: '寅', name: '寅木 · 嘯虎', zh: '嘯虎', cat: 'wood',  elem: 'phys',    fx: 'gzTiger',   dmg: 20,
    text: '虎嘯:前方扇形 20 點,怪物攻擊力 -25% 3 秒' },
  { id: 'rabbit',  glyph: '卯', name: '卯木 · 月兔', zh: '月兔', cat: 'wood',  elem: 'none',    fx: 'gzRabbit',
    text: '往後跳 3.5 格,原地留下月兔替身吸引怪物 2.5 秒' },
  { id: 'dragon',  glyph: '辰', name: '辰土 · 蒼龍', zh: '蒼龍', cat: 'earth', elem: 'thunder', fx: 'gzDragon',  dmg: 24,
    text: '蒼龍穿陣:巨大穿透雷龍 24 點' },
  { id: 'snake',   glyph: '巳', name: '巳火 · 騰蛇', zh: '騰蛇', cat: 'fire',  elem: 'poison',  fx: 'gzSnake',   dmg: 10,
    text: '追蹤騰蛇 10 點,再中毒每秒 5 點 4 秒' },
  { id: 'horse',   glyph: '午', name: '午火 · 天馬', zh: '天馬', cat: 'fire',  elem: 'fire',    fx: 'gzHorse',   dmg: 16,
    text: '天馬奔騰:向前衝 4 格,沿路 16 點火傷;移速 +40% 3 秒' },
  { id: 'goat',    glyph: '未', name: '未土 · 祥羊', zh: '祥羊', cat: 'earth', elem: 'holy',    fx: 'gzGoat',
    text: '祥羊祈福:回 10 血、得 6 護盾' },
  { id: 'monkey',  glyph: '申', name: '申金 · 靈猴', zh: '靈猴', cat: 'metal', elem: 'phys',    fx: 'gzMonkey',  dmg: 8,
    text: '拔毛變出分身 3 秒吸引怪物,分身丟出 3 顆仙桃各 8 點' },
  { id: 'rooster', glyph: '酉', name: '酉金 · 金雞', zh: '金雞', cat: 'metal', elem: 'holy',    fx: 'gzRooster', dmg: 10,
    text: '金雞報曉:身邊 3 格內 10 點,全部暈眩 0.8 秒' },
  { id: 'dog',     glyph: '戌', name: '戌土 · 天狗', zh: '天狗', cat: 'earth', elem: 'dark',    fx: 'gzDog',     dmg: 20,
    text: '天狗食月:追蹤咬擊 20 點,被咬的怪受到傷害 +20% 3 秒' },
  { id: 'pig',     glyph: '亥', name: '亥水 · 福豬', zh: '福豬', cat: 'water', elem: 'none',    fx: 'gzPig',
    text: '福豬護體:得 18 護盾,Armor +2 4 秒' }
];

const ARC_GANZHI_COMBOS = [
  /* 天干五合 */
  { id: 'gzHeEarth', name: '甲己合・化土 · 天柱崩', cards: ['jia', 'ji'],    fx: 'gcHeEarth', el: 'earth',
    text: '鎖定處山崩 3 格,30 點並暈眩 1 秒' },
  { id: 'gzHeMetal', name: '乙庚合・化金 · 萬劍歸宗', cards: ['yi', 'geng'], fx: 'gcHeMetal', el: 'metal',
    text: '8 把飛劍向四面八方射出,各 16 點穿透' },
  { id: 'gzHeWater', name: '丙辛合・化水 · 滄海橫流', cards: ['bing', 'xin'], fx: 'gcHeWater', el: 'water',
    text: '前方大扇形巨浪 28 點,推開並弄濕' },
  { id: 'gzHeWood',  name: '丁壬合・化木 · 萬木森羅', cards: ['ding', 'ren'], fx: 'gcHeWood', el: 'wood',
    text: '三排木刺往前方展開各 20 點,被刺中的怪減速 50% 2 秒' },
  { id: 'gzHeFire',  name: '戊癸合・化火 · 天火流星', cards: ['wu', 'gui'],   fx: 'gcHeFire', el: 'fire',
    text: '鎖定處隕石 40 點,留下火海 3 秒每 0.5 秒 5 點' },
  /* 地支六合 */
  { id: 'gzRatOx',      name: '子丑合 · 鼠牛奔金', cards: ['rat', 'ox'],         fx: 'gcRatOx', el: 'earth',
    text: '鐵牛載著靈鼠衝鋒 6 格 30 點,撞到的怪各掉 1 枚金幣' },
  { id: 'gzTigerPig',   name: '寅亥合 · 虎嘯山林', cards: ['tiger', 'pig'],      fx: 'gcTigerPig', el: 'wood',
    text: '得 25 護盾;5 格內的怪 15 點,攻擊力 -30% 4 秒' },
  { id: 'gzRabbitDog',  name: '卯戌合 · 天狗逐月', cards: ['rabbit', 'dog'],     fx: 'gcRabbitDog', el: 'fire',
    text: '留下月兔替身 3 秒,4 隻火焰天狗追咬各 14 點' },
  { id: 'gzDragonRooster', name: '辰酉合 · 龍吟鳳鳴', cards: ['dragon', 'rooster'], fx: 'gcDragonRooster', el: 'metal',
    text: '金色雷電連鎖 5 個目標,各 20 點' },
  { id: 'gzSnakeMonkey',name: '巳申合 · 毒瘴幻身', cards: ['snake', 'monkey'],   fx: 'gcSnakeMonkey', el: 'water',
    text: '分身 3 秒 + 鎖定處毒瘴 4 秒,每 0.5 秒 5 點' },
  { id: 'gzHorseGoat',  name: '午未合 · 日月交輝', cards: ['horse', 'goat'],     fx: 'gcHorseGoat', el: 'fire',
    text: '回 15 血;身邊 3 格 24 點聖光' },
  /* 三合局(大招) */
  { id: 'gzSanWater', name: '申子辰・三合水局 · 北冥大潮', cards: ['monkey', 'rat', 'dragon'], fx: 'gcSan', el: 'water', ult: true,
    text: '全場每秒 15 點水傷 5 秒,潮濕並減速 50%' },
  { id: 'gzSanWood',  name: '亥卯未・三合木局 · 建木森羅', cards: ['pig', 'rabbit', 'goat'],  fx: 'gcSan', el: 'wood',  ult: true,
    text: '全場 5 秒:每秒木刺穿出 15 點,30% 定身 1 秒;自己每秒回 2 血' },
  { id: 'gzSanFire',  name: '寅午戌・三合火局 · 金烏焚天', cards: ['tiger', 'horse', 'dog'],  fx: 'gcSan', el: 'fire',  ult: true,
    text: '十隻金烏從天而降,每隻砸中 40 點火傷' },
  { id: 'gzSanMetal', name: '巳酉丑・三合金局 · 干將莫邪劍陣', cards: ['snake', 'rooster', 'ox'], fx: 'gcSan', el: 'metal', ult: true,
    text: '12 把劍繞身 6 秒各 18 點,並朝四方齊射一輪' }
];

/* ═════════ 煉金術 ═════════ */
const ARC_ALCHEMY_CATS = {
  prima:  { name: '三原質', color: 0xffd860 },
  metal:  { name: '七金屬', color: 0xb8c4d8 },
  nigredo:{ name: '黑化',   color: 0x9a7ad8 },
  albedo: { name: '白化',   color: 0xe8f4ff },
  citrin: { name: '黃化',   color: 0xf0c040 },
  rubedo: { name: '紅化',   color: 0xff6060 }
};

const ARC_ALCHEMY = [
  /* 三原質 */
  { id: 'sulfur', glyph: '硫', name: 'Sulfur · 硫',    zh: '焚魂硫', cat: 'prima', elem: 'fire',  fx: 'alSulfur', dmg: 22,
    text: '硫磺火彈:鎖定處爆炸 22 點,留下 2 秒火焰' },
  { id: 'azoth',  glyph: '汞', name: 'Azoth · 汞',     zh: '靈汞',   cat: 'prima', elem: 'water', fx: 'alAzoth',  dmg: 10,
    text: '三發高速汞珠各 10 點,每發可再穿 1 隻' },
  { id: 'salt',   glyph: '鹽', name: 'Salt · 鹽',      zh: '結晶鹽', cat: 'prima', elem: 'phys',  fx: 'alSalt',
    text: '鹽晶護殼:得 14 護盾,身邊 2 格鹽圈 3 秒讓怪減速 40%' },
  /* 七金屬(對應七曜) */
  { id: 'lead',   glyph: '♄︎', name: 'Lead · 鉛',      zh: '沉鉛', cat: 'metal', elem: 'phys',  fx: 'alLead',   dmg: 18,
    text: '慢速大鉛球 18 點,被打中的怪減速 50% 3 秒' },
  { id: 'tin',    glyph: '♃︎', name: 'Tin · 錫',       zh: '錫盾', cat: 'metal', elem: 'none',  fx: 'alTin',
    text: '得 16 護盾,下一招範圍 +30%' },
  { id: 'iron',   glyph: '♂︎', name: 'Iron · 鐵',      zh: '鐵屑', cat: 'metal', elem: 'phys',  fx: 'alIron',   dmg: 7,
    text: '鐵屑霰彈:前方 7 發各 7 點' },
  { id: 'copper', glyph: '♀︎', name: 'Copper · 銅',    zh: '赤銅', cat: 'metal', elem: 'holy',  fx: 'alCopper',
    text: '回 8 血;最近的怪被魅惑發呆 2 秒' },
  { id: 'quick',  glyph: '☿︎', name: 'Quicksilver · 水銀', zh: '流銀', cat: 'metal', elem: 'water', fx: 'alQuick', dmg: 14,
    text: '水銀在怪物之間彈跳 4 次,每次 14 點' },
  { id: 'silver', glyph: '☽︎', name: 'Silver · 銀',    zh: '月銀', cat: 'metal', elem: 'ice',   fx: 'alSilver', dmg: 10,
    text: '鎖定處月銀爆裂 10 點,凍結 1.5 秒' },
  { id: 'gold',   glyph: '☉︎', name: 'Gold · 金',      zh: '太陽金', cat: 'metal', elem: 'holy', fx: 'alGold',  dmg: 30,
    text: '穿透金光 30 點;被它打倒的怪多掉 2 枚金幣' },
  /* 黑化 Nigredo */
  { id: 'calcine',  glyph: '煅', name: 'Calcination · 煅燒',  zh: '煅燒', cat: 'nigredo', elem: 'fire',   fx: 'alCalcine',  dmg: 16,
    text: '以自己為中心噴出火環,2.4 格內 16 點' },
  { id: 'dissolve', glyph: '溶', name: 'Dissolution · 溶解',  zh: '溶解', cat: 'nigredo', elem: 'poison', fx: 'alDissolve',
    text: '鎖定處王水池 3 秒:每 0.5 秒 5 點,泡到的怪受傷 +15%' },
  { id: 'putrefy',  glyph: '腐', name: 'Putrefaction · 腐化', zh: '腐化', cat: 'nigredo', elem: 'poison', fx: 'alPutrefy',  dmg: 8,
    text: '腐化黑霧彈 8 點,再中毒每秒 5 點 4 秒' },
  /* 白化 Albedo */
  { id: 'separate', glyph: '離', name: 'Separation · 分離',   zh: '分離', cat: 'albedo', elem: 'wind',  fx: 'alSeparate', dmg: 8,
    text: '3 格內的怪 8 點並全部彈開' },
  { id: 'distill',  glyph: '餾', name: 'Distillation · 蒸餾', zh: '蒸餾', cat: 'albedo', elem: 'water', fx: 'alDistill',  dmg: 10,
    text: '蒸氣噴發:2.5 格內 10 點並潮濕;自己回 6 血' },
  { id: 'sublime',  glyph: '昇', name: 'Sublimation · 昇華',  zh: '昇華', cat: 'albedo', elem: 'wind',  fx: 'alSublime',  dmg: 12,
    text: '化成煙往前閃現 4 格,原地爆開 12 點' },
  /* 黃化 Citrinitas */
  { id: 'conjoin',  glyph: '合', name: 'Conjunction · 結合',  zh: '結合', cat: 'citrin', elem: 'holy', fx: 'alConjoin',  dmg: 12,
    text: '把鎖定處 4 格內的小怪吸到一起,12 點' },
  { id: 'ferment',  glyph: '酵', name: 'Fermentation · 發酵', zh: '發酵', cat: 'citrin', elem: 'poison', fx: 'alFerment',
    text: '鎖定處發酵泡泡 3 秒:越脹越大,每 0.5 秒 6 點' },
  { id: 'coagulate',glyph: '凝', name: 'Coagulation · 凝結',  zh: '凝結', cat: 'citrin', elem: 'phys', fx: 'alCoagulate', dmg: 8,
    text: '鎖定處 2 格凝固 8 點,全部暈眩 1.2 秒' },
  /* 紅化 Rubedo */
  { id: 'fixate',   glyph: '固', name: 'Fixation · 固定',     zh: '固定', cat: 'rubedo', elem: 'none', fx: 'alFixate',
    text: '3 格內的怪被定在原地(減速 90%)2 秒;自己 Armor +3 3 秒' },
  { id: 'multiply', glyph: '殖', name: 'Multiplication · 增殖', zh: '增殖', cat: 'rubedo', elem: 'holy', fx: 'alMultiply', dmg: 10,
    text: '分裂出 4 顆追蹤紅丹,各 10 點' },
  { id: 'project',  glyph: '投', name: 'Projection · 投射',   zh: '投射', cat: 'rubedo', elem: 'fire', fx: 'alProject', dmg: 34,
    text: '投出紅色酊劑:穿透 34 點,落點爆炸 12 點' }
];

const ARC_ALCHEMY_COMBOS = [
  /* 相鄰金屬嬗變(鉛→錫→鐵→銅→水銀→銀→金) */
  { id: 'alPewter',   name: '鉛錫嬗變 · 灰錫重錘', cards: ['lead', 'tin'],     fx: 'acPewter',
    text: '從天砸下重錘 36 點,2 格內減速 60% 3 秒;得 12 護盾' },
  { id: 'alSteel',    name: '錫鐵嬗變 · 百煉鋼',   cards: ['tin', 'iron'],     fx: 'acSteel',
    text: '鋼針暴雨:前方 12 發各 9 點' },
  { id: 'alBronze',   name: '鐵銅嬗變 · 青銅巨人', cards: ['iron', 'copper'],  fx: 'acBronze',
    text: '青銅化 5 秒:Armor +5,碰到的怪 10 點並撞開' },
  { id: 'alAmalgam',  name: '銅汞嬗變 · 汞齊',     cards: ['copper', 'quick'], fx: 'acAmalgam',
    text: '水銀彈跳 6 次各 16 點,每跳回 1 血' },
  { id: 'alLunar',    name: '汞銀嬗變 · 月華',     cards: ['quick', 'silver'], fx: 'acLunar',
    text: '3 格內的怪 20 點並凍結 2 秒' },
  { id: 'alElectrum', name: '銀金嬗變 · 琥珀金',   cards: ['silver', 'gold'],  fx: 'acElectrum',
    text: '日月雙光束各 4 秒,每 0.5 秒 14 點' },
  { id: 'alMidas',    name: '點石成金',           cards: ['gold', 'project'], fx: 'acMidas',
    text: '金色酊劑 45 點穿透;被它打中的怪每隻掉 2 枚金幣' },
  /* 同一階段任兩道工序 */
  { id: 'alNigredo2', name: '黑化反應 · 腐土',     need: { cat: 'nigredo', n: 2 }, fx: 'acStage2', st: 'nigredo',
    text: '鎖定處 3 格毒沼 4 秒:每 0.5 秒 7 點,受傷 +15%' },
  { id: 'alAlbedo2',  name: '白化反應 · 淨化',     need: { cat: 'albedo', n: 2 },  fx: 'acStage2', st: 'albedo',
    text: '回 12 血;4 格內的怪 14 點並推開' },
  { id: 'alCitrin2',  name: '黃化反應 · 黃金比例', need: { cat: 'citrin', n: 2 },  fx: 'acStage2', st: 'citrin',
    text: '把 5 格內小怪吸到鎖定處,爆開 30 點' },
  { id: 'alRubedo2',  name: '紅化反應 · 硃砂',     need: { cat: 'rubedo', n: 2 },  fx: 'acStage2', st: 'rubedo',
    text: '6 顆追蹤紅丹各 14 點,命中回 1 血' },
  /* 大招 */
  { id: 'alStone',    name: '賢者之石',           cards: ['sulfur', 'azoth', 'salt'], fx: 'acStone', ult: true,
    text: '回 30% 生命、得 30 護盾,金色新星掃過全場 50 點' },
  { id: 'alNigredo3', name: '黑化大成 · 渡鴉之夜', need: { cat: 'nigredo', n: 3 }, fx: 'acStage3', st: 'nigredo', ult: true,
    text: '全場每秒 12 點毒傷 5 秒,受傷 +25%' },
  { id: 'alAlbedo3',  name: '白化大成 · 白鴿聖光', need: { cat: 'albedo', n: 3 },  fx: 'acStage3', st: 'albedo', ult: true,
    text: '全場 40 點聖光、凍結 1.5 秒,自己回 20 血' },
  { id: 'alCitrin3',  name: '黃化大成 · 黃金日輪', need: { cat: 'citrin', n: 3 },  fx: 'acStage3', st: 'citrin', ult: true,
    text: '日輪繞身 6 秒,8 道光刃各 20 點,打倒的怪掉金幣' },
  { id: 'alRubedo3',  name: '紅化大成 · 不死鳥',   need: { cat: 'rubedo', n: 3 },  fx: 'acStage3', st: 'rubedo', ult: true,
    text: '不死鳥衝過全場 60 點火傷;5 秒內第一次致命傷改成回 30 血' }
];

ARC_DECKS.ganzhi = { cats: ARC_GANZHI_CATS, cards: ARC_GANZHI, combos: ARC_GANZHI_COMBOS, title: '干支組合表',
  hint: '天干五合、地支六合是 2 張的組合技;三合局 3 張是大招。照「木→火→土→金→水」的順序施法,五行相生傷害 +25%。' };
ARC_DECKS.alchemy = { cats: ARC_ALCHEMY_CATS, cards: ARC_ALCHEMY, combos: ARC_ALCHEMY_COMBOS, title: '煉金配方表',
  hint: '相鄰的兩種金屬可以嬗變;同一階段任 2 道工序是反應,3 道是大成;硫 + 汞 + 鹽是賢者之石。' };

ARC_SCHOOLS.push(
  { id: 'ganzhi', name: '天干地支', icon: '甲', ready: true,
    blurb: '十天干的上古神術、十二生肖的召喚;照五行相生的順序出牌,越打越強。',
    unlock: { text: '用任兩個流派抵達第 10 層',
      test: m => ['rune1', 'tarot1', 'iching1', 'astro1'].filter(id => (m.achievements || []).includes(id)).length >= 2 } },
  { id: 'alchemy', name: '煉金術', icon: '☿︎', ready: true,
    blurb: '硫、汞、鹽與七種金屬,經過黑白黃紅四道工序,最後煉成賢者之石。',
    unlock: { text: '累計獲得 1000 星塵', test: m => (m.dustTotal || 0) >= 1000 } }
);
