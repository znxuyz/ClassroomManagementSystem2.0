# 秘儀地城 — 美術 Prompt 表

現在遊戲裡的東西**全部是程式畫的**(怪物是幾何體拼的、卡牌只有符文字、遺物是 emoji)。
所以這份表上的圖**沒有一張是「不做就不能玩」**,做好一批就換一批,找不到圖的地方會自動退回現在的樣子。

## 先做哪一批(畫面差最多的排前面)

| 順序 | 類別 | 張數 | 為什麼 |
|---|---|---|---|
| 1 | 盧恩卡牌插畫 | 22 | 手牌一直在畫面下方,看最久 |
| 2 | 怪物與 Boss(3D 建模用圖) | 8 組 × 3 視角 | 現在是幾何體,最像「還沒做完」 |
| 3 | 遺物圖示 | 41 | 三選一、商店、HUD 都看得到 |
| 4 | 開場動畫背景 | 7 | 每個孩子第一次一定會看 |
| 5 | 地板材質 | 4 | 每 10 層換一組 |
| 6 | 大招特寫 | 7 | 放大招時閃一下 |
| 7 | 大廳主視覺、流派徽章 | 1 + 4 | |

## 怎麼用

1. 每一段整段複製貼進 Midjourney(和守護獸一樣用 `--niji 6`,材質那一組用 `--v 6 --tile`)。
2. 挑滿意的存下來,**檔名照標示**,原圖整包丟給 Claude —— 去背、縮圖、放進 `assets/arcade/`、接上程式都由它做。
3. 想讓整組風格一致:第一張滿意之後,把它拖進 Midjourney 當 Style reference(`--sref`)再生其他張。

---

## 1. 盧恩卡牌插畫(22 張,直式 2:3)

**符文字不要讓 AI 畫** —— Midjourney 畫不準古北歐符文,畫錯了反而像錯字。
程式會把正確的符文疊在卡片上方中間,所以 prompt 裡要求「上半部中間留空、不要任何文字符號」。

每張的顏色跟著牌的「類別」走(和遊戲裡卡片邊框同色),孩子看顏色就知道哪幾張能組合:

| 類別 | 顏色 | 英文寫法 |
|---|---|---|
| 物質豐盛 | 金 | warm gold |
| 環境挑戰 | 冰藍 | icy cyan blue |
| 行動力量 | 橘紅 | fiery orange red |
| 人際溝通 | 嫩綠 | fresh spring green |
| 靈性循環 | 薰衣草紫 | soft lavender purple |

**固定結尾**(每張都一樣,已經接在下面每一段後面):
`, mystical occult card illustration, dark indigo night background with {顏色} magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3`

| 檔名 | 牌 | Prompt |
|---|---|---|
| `card-fehu.png` | ᚠ 財富 | `a cascade of ancient glowing gold coins pouring around the horns of a sacred cattle, mystical occult card illustration, dark indigo night background with warm gold magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-jera.png` | ᛃ 收穫 | `a golden wheat field under a huge harvest moon, thorny vines curling at the edges, mystical occult card illustration, dark indigo night background with warm gold magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-othala.png` | ᛟ 領土 | `an ancient ancestral stone hall protected by a shimmering dome of light, mystical occult card illustration, dark indigo night background with warm gold magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-hagalaz.png` | ᚺ 冰雹 | `huge crystal hailstones crashing down from a dark swirling storm cloud, mystical occult card illustration, dark indigo night background with icy cyan blue magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-isa.png` | ᛁ 冰 | `a single tall spear of clear ice rising from a frozen lake, frost spreading outward, mystical occult card illustration, dark indigo night background with icy cyan blue magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-nauthiz.png` | ᚾ 匱乏 | `rusty chains and a withered branch sinking into purple shadow mist, mystical occult card illustration, dark indigo night background with icy cyan blue magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-thurisaz.png` | ᚦ 巨人 | `giant jagged stone spikes erupting from cracked ground in a line, mystical occult card illustration, dark indigo night background with icy cyan blue magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-perthro.png` | ᛈ 命運之杯 | `a mysterious wooden dice cup tipping over, spilling glowing polished stones and stars, mystical occult card illustration, dark indigo night background with icy cyan blue magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-uruz.png` | ᚢ 野牛 | `a mighty aurochs wild ox charging forward with huge curved horns, dust trailing behind, mystical occult card illustration, dark indigo night background with fiery orange red magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-kenaz.png` | ᚲ 火炬 | `a blazing ancient torch launching a roaring fireball, mystical occult card illustration, dark indigo night background with fiery orange red magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-algiz.png` | ᛉ 保護 | `majestic elk antlers forming a round protective shield of light, mystical occult card illustration, dark indigo night background with fiery orange red magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-tiwaz.png` | ᛏ 戰神 | `a war spear pointing upward with a bright crescent sword slash arc behind it, mystical occult card illustration, dark indigo night background with fiery orange red magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-sowilo.png` | ᛋ 太陽 | `a radiant sun disc with a burning halo shining over dark clouds, mystical occult card illustration, dark indigo night background with fiery orange red magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-ansuz.png` | ᚨ 信使 | `a messenger raven riding a spiral of strong wind, feathers swirling, mystical occult card illustration, dark indigo night background with fresh spring green magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-raidho.png` | ᚱ 旅行 | `an old wooden cart wheel rolling fast along a winding road with speed lines, mystical occult card illustration, dark indigo night background with fresh spring green magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-gebo.png` | ᚷ 禮物 | `a glowing golden hook and chain pulling a wrapped gift box closer, mystical occult card illustration, dark indigo night background with fresh spring green magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-wunjo.png` | ᚹ 快樂 | `a joyful little banner fluttering in the breeze with heart shaped petals floating around, mystical occult card illustration, dark indigo night background with fresh spring green magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-mannaz.png` | ᛗ 人類 | `a magic standing mirror reflecting a shadowy twin silhouette, mystical occult card illustration, dark indigo night background with fresh spring green magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-eihwaz.png` | ᛇ 紅豆杉 | `an ancient yew tree with bright red berries and glowing crimson sap, mystical occult card illustration, dark indigo night background with soft lavender purple magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-ehwaz.png` | ᛖ 馬 | `a spectral white horse leaping through a round glowing portal, mystical occult card illustration, dark indigo night background with soft lavender purple magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-berkano.png` | ᛒ 樺樹 | `a young white birch tree surrounded by soft healing green and white light, mystical occult card illustration, dark indigo night background with soft lavender purple magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |
| `card-dagaz.png` | ᛞ 黎明 | `the first sunrise breaking through darkness over mountains, purifying beams of dawn light, mystical occult card illustration, dark indigo night background with soft lavender purple magical glow, ornate thin gold card frame, the upper center area left clean and empty, painterly fantasy game card art, cute but mysterious, no text, no letters, no symbols, no runes --niji 6 --ar 2:3` |

---

## 2. 怪物與 Boss(3D 建模用圖,每隻正面/側面/背面)

和守護獸一樣要做成 3D,所以照 `docs/3D建模用圖-prompt.md` 的規矩:**純白底、平均打光、全身入鏡、沒有任何特效**
(特效會被 image-to-3D 做成實心的尖刺和球)。發光、霧氣、精英怪的金光都由程式加。

風格是**Q版、可愛帶一點兇**(給國小生打的,不要恐怖)。拿東西的會擋住身體,所以武器一律**背在背上或掛在腰間**。

**固定結尾**(三張都接,只換視角那一句):

```
畫法:乾淨的賽璐璐上色,色塊分明,沒有筆觸質感。Q版遊戲怪物,可愛但帶一點兇。
打光是平均的棚拍光,沒有方向性陰影,沒有輪廓光。沒有發光、煙霧、粒子或任何特效。
純白色背景。全身入鏡,頭頂和腳底都不要碰到畫面邊緣。
```

**視角**(每隻生三張):
- `正面視角,角色面向鏡頭。` → `{代號}-front.png`
- `正側面視角,角色面向畫面左邊。` → `{代號}-side.png`
- `背面視角,角色背對鏡頭。` → `{代號}-back.png`

| 代號 | 名稱 | 出現 | 角色描述(接固定結尾 + 視角) |
|---|---|---|---|
| `wisp` | 霧魂 | 第 1 層起 | `一隻小小的霧魂怪物,身體像一顆倒過來的水滴,上面是圓圓的頭,下面收成一條捲起來的尾巴,沒有手腳。身體是淺薰衣草紫的實心色塊,尾巴尖端漸深成深紫色。一對白色的橢圓大眼睛,沒有嘴巴,表情調皮。` |
| `archer` | 骨弓手 | 第 1 層起 | `一個Q版的小骷髏弓箭手,三頭身,大圓頭骨,米白色骨頭。披著一件破舊的深褐色短斗篷,腰間繫皮帶。一把短木弓和箭筒背在背上。直立站姿,手往兩側斜下。眼窩裡是兩點小小的紅色。` |
| `bomber` | 爆裂菇 | 第 2 層起 | `一隻蘑菇怪物,橘紅色的大傘蓋上有白色圓點,傘蓋邊緣有幾道裂縫。米白色短胖的菇柄當身體,兩隻小短腳,沒有手。傘蓋下方是一張生氣的臉:皺眉、鼓起臉頰。` |
| `brute` | 岩甲蟲 | 第 3 層起 | `一隻大型甲蟲怪物,四隻腳低低地趴著,身體比例寬又矮。背上是一整片像岩石一樣粗糙的棕灰色甲殼,上面有裂紋和小塊青苔。頭前方有一對粗壯的弧形大顎,一對小小的黃色眼睛。` |
| `caster` | 咒術師 | 第 4 層起 | `一個戴大兜帽的小咒術師,三頭身,穿著拖到地上的青綠色長袍,袖口和下擺有金色滾邊。兜帽裡的臉是一片深色陰影,只露出兩點發亮的青色眼睛(畫成實色色塊,不發光)。腰間掛著一本皮革封面的厚書。` |
| `knight` | 霧影騎士 | 小 Boss(3、8、13…層) | `一位Q版的騎士,兩頭半身,全身紫黑色的厚重盔甲,肩甲很大。頭盔是密閉的,只有一道橫向細縫。背後一件破爛的深紫色披風。一把比身體還長的大劍背在背上。站姿穩重。` |
| `treant` | 深淵樹妖 | 大 Boss(5、15、25…層) | `一隻巨大的樹妖,身體是一棵粗壯的老樹,樹皮是深褐色帶苔綠色斑塊。頭頂是一團茂密的深綠色樹冠。兩條粗樹枝當手臂,往兩側伸開。腳是盤根錯節的樹根。樹幹正中央有一張由樹洞形成的臉:兩個深色眼洞、一張彎彎的嘴。` |
| `warden` | 混沌守門者 | 每 10 層兩階段 Boss | `一尊古老的石像巨人,身體由灰紫色的方塊石頭組成,石頭之間有細細的縫。胸口正中央鑲著一顆大大的紫色水晶。背後有一圈半圓形的石造拱門框架,像一扇門。頭是一塊方正的石頭,眼睛是兩道橫向的紫色刻痕。雙手是巨大的石拳。` |

> 混沌守門者的第二階段用同一個模型,程式會加紫色裂光、轉速變快,不用另外畫。

---

## 3. 遺物圖示(41 張,綠幕 1:1)

照 `docs/技能圖示生成prompt.md` 的綠幕做法(純綠 `#00FF00` 背景,去背是用算的)。稀有度的外框(銅/銀/金/幻彩)由程式畫,**圖裡不要畫框**。

**固定結尾**:
`, single fantasy game item icon centered, chunky simple shape readable at small size, thick dark outline, soft cel shading, slight top-left light, no frame, no border, no text, solid flat pure green #00FF00 background, no gradient, no shadow on background --niji 6 --ar 1:1`

| 檔名 | 遺物 | 主體(前面接這段,後面接固定結尾) |
|---|---|---|
| `relic-dawnStone.png` | 破曉生命石 | `a rose pink crystal heart-shaped gemstone glowing like dawn` |
| `relic-turtle.png` | 玄武龜甲 | `a dark green turtle shell plate with gold hexagon engravings` |
| `relic-eclipse.png` | 月蝕鏡片 | `a round dark lens showing a crescent eclipse, silver rim` |
| `relic-echoFlute.png` | 回聲骨笛 | `a carved white bone flute with small holes and a blue ribbon` |
| `relic-ashHeart.png` | 灰燼心臟 | `a charcoal black heart with glowing orange ember cracks` |
| `relic-dreamNet.png` | 琥珀捕夢網 | `a dreamcatcher with an amber bead center and feathers` |
| `relic-quiver.png` | 獵星者箭袋 | `a leather quiver with star-tipped arrows` |
| `relic-bell.png` | 銅鐘碎片 | `a broken piece of an ancient bronze bell with engraved lines` |
| `relic-mask.png` | 靜默面具 | `a plain white porcelain mask with a single finger-to-lips mark` |
| `relic-thunderRing.png` | 雷鳴指環 | `a silver ring set with a yellow lightning-shaped gem` |
| `relic-mirror.png` | 鏡面甲片 | `a polished mirror-like armor plate reflecting light` |
| `relic-frostCompass.png` | 寒霜羅盤 | `an icy blue compass with frost covering its edges` |
| `relic-greedPurse.png` | 貪婪錢袋 | `a bulging purple coin purse with gold coins spilling out` |
| `relic-warHorn.png` | 戰場號角 | `a curved horn war trumpet wrapped in red cloth` |
| `relic-candle.png` | 守夜燭台 | `a small brass candlestick holder with a calm blue flame` |
| `relic-odinEye.png` | 奧丁的殘缺眼罩 | `a worn leather eyepatch with a tiny golden rune stud` |
| `relic-norns.png` | 命運的三女神之線 | `a spindle wound with three threads of gold, silver and red` |
| `relic-ouroboros.png` | 銜尾蛇之環 | `a green serpent biting its own tail forming a perfect ring` |
| `relic-yggFruit.png` | 世界樹之果 | `a glowing golden apple with a small leaf, sacred tree fruit` |
| `relic-drum.png` | 英靈殿的戰鼓 | `a viking war drum with leather top and iron studs` |
| `relic-thorBelt.png` | 雷神索爾的腰帶 | `a thick leather belt with a big gold buckle and lightning marks` |
| `relic-freyaRobe.png` | 芙蕾雅的羽衣 | `a folded feather cloak in soft white and gold feathers` |
| `relic-cyclops.png` | 獨眼巨人的鍛錘 | `a heavy blacksmith hammer with a single eye carved on the head` |
| `relic-hourglass.png` | 命運之神的時間沙漏 | `an ornate gold hourglass with glowing blue sand` |
| `relic-urdWell.png` | 命運泉水的容器 | `a clay amphora vase with water shimmering at the top` |
| `relic-serpent.png` | 塵世巨蟒的鱗片 | `a single large teal sea serpent scale with iridescent sheen` |
| `relic-helVeil.png` | 死之國的黑紗 | `a floating translucent black veil with silver embroidered edges` |
| `relic-fehuCoin.png` | Fehu 豐饒金幣 | `a large gold coin engraved with cattle horns` |
| `relic-isaNotch.png` | Isa 永凍刻痕 | `an ice shard with a single deep straight notch carved in it` |
| `relic-hailCore.png` | Hagalaz 冰雹核心 | `a round hailstone with a glowing white core inside` |
| `relic-kenazWick.png` | Kenaz 火炬芯 | `a thick braided torch wick burning with a bright orange flame` |
| `relic-uruzHorn.png` | Uruz 野牛角 | `a single big curved wild ox horn with leather wrap` |
| `relic-iceFire.png` | 冰火雙生環 | `a ring half blue ice and half red fire swirling together` |
| `relic-stag.png` | 雷霆鹿角 | `a pair of deer antlers crackling with yellow lightning` |
| `relic-warBanner.png` | 諸神戰旗 | `a tattered war banner on a pole with a gold sun emblem` |
| `relic-raven.png` | 奧丁渡鴉羽 | `a single glossy black raven feather with a blue sheen` |
| `relic-cornucopia.png` | 豐饒之角 | `a horn of plenty overflowing with fruit and gold coins` |
| `relic-thorHammer.png` | 索爾的風暴雷錘 | `a short stout war hammer surrounded by small storm clouds` |
| `relic-runeStele.png` | 奧丁的盧恩石碑 | `an upright grey standing stone with carved glowing lines` |
| `relic-fimbul.png` | 芬布爾之冬的寒流 | `a swirling snowflake tornado in a small orb` |
| `relic-surtr.png` | 蘇爾特的烈焰巨劍 | `a huge flaming sword with a black blade and lava edge` |

> 表格上的 41 件是現在遊戲裡抽得到的;其餘的遺物做進遊戲時再補,格式一樣。

---

## 4. 開場動畫背景(7 張,16:9)

守護獸本身用的是孩子**自己那一隻**的圖,程式會疊上去,所以背景裡**不要畫任何角色**,中央下方留給守護獸站。

**固定結尾**:
`, cinematic storybook illustration, no characters, no people, no animals, empty space at the lower center, soft painterly fantasy style for children, mysterious but not scary, no text --niji 6 --ar 16:9`

| 檔名 | 用在 | 主體 |
|---|---|---|
| `intro-dark.png` | 第 1 張:地下室震動 | `a quiet school basement at night, old stone stairs going down, a faint purple glow shaking the dust` |
| `intro-rift.png` | 第 2 張:裂縫打開 | `a huge glowing purple crack splitting the basement floor, dark mist pouring out` |
| `intro-pet.png` | 第 3 張:守護獸擋在前面 | `a dark basement with a bright warm spotlight in the center, mist being pushed back to the edges` |
| `intro-transform.png` | 第 4 張(未成守護神獸):變身 | `a burst of golden and blue light rays exploding from the center, magic circles floating in the air` |
| `intro-rune.png` | 第 4 張(已是守護神獸):借符文 | `ancient carved runestones floating in a circle in the air, glowing softly, dark basement behind` |
| `intro-gate.png` | 第 5 張:地城開門 | `a giant ancient stone dungeon gate slowly opening, light and mist spilling out, rune circle on the floor` |
| `lobby.png` | 大廳主視覺 | `an ancient underground dungeon entrance seen from above stairs, glowing rune circle at the door, night sky and stars above` |

---

## 5. 地板材質(4 張,無縫拼接 1:1)

每 10 層換一組。這一組要拼起來不留縫,所以用 `--tile`,而且一定是**正上方俯視、沒有陰影**(陰影由 3D 光源算)。

**固定結尾**:
`, seamless tileable texture, straight top-down view, flat even lighting, no shadows, no objects, no perspective, game floor texture --v 6 --tile --ar 1:1`

| 檔名 | 層數 | 主體 |
|---|---|---|
| `floor-1.png` | 1–10 層 | `ancient dungeon floor of worn dusky purple stone tiles with thin lavender grout lines` |
| `floor-2.png` | 11–20 層 | `frozen dungeon floor of teal grey stone tiles covered with light frost patterns` |
| `floor-3.png` | 21–30 層 | `scorched dungeon floor of dark brown clay bricks with faint orange cracks` |
| `floor-4.png` | 31–40 層 | `blood moon dungeon floor of deep crimson stone slabs with dark red grout` |

---

## 6. 大招特寫(7 張,16:9)

放大招時從畫面中間閃過約 1 秒,所以要**構圖集中、一眼看懂**。

**固定結尾**:
`, dramatic magic spell splash art, centered composition, bold shapes, glowing energy, dark background, fantasy anime game ultimate skill cut-in, no characters, no text --niji 6 --ar 16:9`

| 檔名 | 大招 | 主體 |
|---|---|---|
| `ult-earthDomain.png` | 大地的絕對領地 | `a vast golden magic circle spreading over the earth, gold coins and stone walls rising` |
| `ult-blizzard.png` | 末日寒冬暴風雪 | `a colossal ice blue blizzard vortex freezing everything` |
| `ult-fateSpikes.png` | 命運突刺暴劫 | `countless crystal spikes erupting in a spiral, dice and stars flying` |
| `ult-ragnarok.png` | 諸神黃昏‧曜日斬 | `a giant flaming sun sword slash cutting across the sky` |
| `ult-berserk.png` | 戰神狂暴怒火 | `a roaring aura of crimson fire and spear shapes, raw battle fury` |
| `ult-stormSym.png` | 連鎖風暴交響曲 | `green wind tornadoes linked by chains of lightning like music notes` |
| `ult-nirvana.png` | 世界樹之涅槃 | `a giant glowing world tree blooming with healing light and petals` |

---

## 7. 流派徽章(4 張,綠幕 1:1)

大廳選流派的卡片上用。接「遺物圖示」那段固定結尾。

| 檔名 | 流派 | 主體 |
|---|---|---|
| `school-rune.png` | 盧恩符文 | `a round grey runestone medallion with carved lines and a blue glow` |
| `school-tarot.png` | 大阿爾克納 | `a single ornate tarot card standing upright with a golden star` |
| `school-iching.png` | 易經卜卦 | `a bronze bagua disc with yin yang in the middle` |
| `school-astro.png` | 西洋占星 | `a golden astrolabe with zodiac rings and a small sun` |

---

## 不用做圖的

- 子彈、爆炸、冰霜、雷電、地刺這些技能特效:程式即時算的粒子與光,換成圖反而會卡。
- HUD、血條、按鈕:介面用程式畫,才能跟著系統的深淺色主題變。
- 精英怪:同一個模型,程式加金色描邊和放大 1.3 倍。
