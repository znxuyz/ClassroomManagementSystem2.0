# 守護獸插畫 — Midjourney Prompt

`assets/pets/` 裡的守護獸插畫是用 Midjourney 畫的。這一份記下怎麼畫,
以後要補圖、重畫、加新的守護獸都照這裡做,畫出來才會是同一個風格。

> **注意**:最早那 32 張的原始 prompt 當時沒有存進 repo,這裡的版本是
> 照著現有成品**反推重寫**的(風格、比例、每一階的差別)。
> 想要跟舊圖最像,一定要搭配下面的「風格參考圖」一起用。

另外兩份相關的:
- 給 image-to-3D 建模用的乾淨版(白底、A-pose、沒特效):`docs/3D建模用圖-prompt.md`
- 技能圖示:`docs/技能圖示生成prompt.md`

---

## 怎麼用

1. **風格參考圖**:把 `assets/pets/bear-egg.png`、`bear-baby.png`、`bear-adult.png`、
   `bear-guardian.png` 存到電腦。在 Midjourney 畫**哪一階**,就把**同一階**的黑熊圖
   拖進輸入框,選 **Style reference**(等於 `--sref`),強度 `--sw 200` 左右。
   這樣蛋就像蛋、守護神獸就有一樣的特效感。
2. 把下面的「階段模板」複製出來,`{…}` 換成「物種表」那一列的內容,貼進 Midjourney。
3. 每一張挑一張滿意的,**存原圖就好,不用自己去背**,照檔名命名:
   `{物種代號}-{egg|baby|adult|guardian}.png`
4. 全部放一個資料夾,跑去背(綠幕 → 透明、縮成 512×512):

   ```bash
   python3 tools/clean-icon.py 你的資料夾/ -o assets/pets/ --key 00ff00 --key-tol 80 --core
   ```

   守護神獸那一階光暈多,加 `--keep-glow` 比較不會把光削掉。
   也可以直接把原圖丟給 Claude,它跑完會放好、接上系統。

### 為什麼用綠幕

Midjourney 不會輸出透明背景,叫它畫「透明」會把棋盤格畫進圖裡。
改成純綠 `#00FF00` 背景,去背就變成用算的。代價是**角色身上不能有綠色**
—— 物種表裡的配色都已經避開綠色。真的需要綠色的角色,改用洋紅底
(prompt 裡的 `#00FF00` 換成 `#FF00FF`,去背用 `--key ff00ff`)。

---

## 階段模板

每一階的身形、姿勢、特效量都固定,換的只有物種那幾句。

### 靈卵(egg)

```
A single magical creature egg, {EGG}, glossy smooth shell with soft highlights and a few tiny sparkles, resting upright on a small patch of golden-yellow dry grass, no creature visible. Cute anime game item art, soft cel shading with gentle gradients, clean lineart, centered with a small margin. Background: solid flat pure green #00FF00 chroma key, perfectly uniform, no gradient, no vignette, no shadow on the background, no checkerboard. The subject contains no green or lime colors. No text, no watermark, no frame. --niji 6 --ar 1:1 --sw 200
```

### 幼獸(baby)

```
A newborn baby {NAME}, {LOOK}, tiny round chubby body, oversized head, big shiny round eyes, rosy blush cheeks, sitting, soft and fluffy, sweet sleepy innocent expression. Cute chibi mascot, anime game character art, soft cel shading with gentle gradients, clean lineart, full body, centered with a small margin. Background: solid flat pure green #00FF00 chroma key, perfectly uniform, no gradient, no shadow on the background, no checkerboard. The subject contains no green or lime colors. No effects, no text, no watermark, no frame. --niji 6 --ar 1:1 --sw 200
```

### 成獸(adult)

```
A young adult {NAME}, {LOOK}, standing confidently, sturdy cute proportions, cheerful open-mouth smile, clear readable silhouette. Cute chibi mascot, anime game character art, soft cel shading with gentle gradients, clean lineart, full body, centered with a small margin. Background: solid flat pure green #00FF00 chroma key, perfectly uniform, no gradient, no shadow on the background, no checkerboard. The subject contains no green or lime colors. No magic effects, no text, no watermark, no frame. --niji 6 --ar 1:1 --sw 200
```

### 守護神獸(guardian)

```
The legendary guardian form of the {NAME}, {LOOK}, {GUARDIAN}, glowing golden ornaments and engraved gold armor accents, dynamic heroic action pose, swirling magic energy, light streaks and sparkles around the body, epic but still cute chibi proportions with big expressive eyes. Anime game splash art, vivid colors, cel shading with glow, clean lineart, full body, centered with a small margin. Background: solid flat pure green #00FF00 chroma key, perfectly uniform, no gradient, no checkerboard. The creature and effects contain no green or lime colors. No text, no watermark, no frame. --niji 6 --ar 1:1 --sw 200
```

---

## 物種表

### 台灣特有種(12 隻)

前 8 隻已經在系統裡(給補圖或重畫用),標「(新)」的 4 隻是新加的。

| 代號 | 名稱 | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|
| `bear` | 台灣黑熊 | Formosan black bear, glossy black fur, cream-white V-shaped chest mark, cream muzzle | dark midnight shell with a cream-and-orange zigzag band | golden crescent-moon emblem on the forehead, gold wrist rings, blue sapphire on the chest, icy blue energy swirl |
| `cat` | 石虎 | leopard cat, warm tawny fur with dark spots, white stripes on the forehead, round ears with white back spots | tawny shell with dark spot pattern | gold collar and ear cuffs, amber moonlight energy |
| `salmon` | 櫻花鉤吻鮭 | Formosan landlocked salmon, silver-blue body with rosy pink side stripe and dark oval parr marks | clear pearl-pink shell like a fish roe | golden fin ornaments, flowing river water and cherry blossom petals |
| `pheasant` | 帝雉 | Mikado pheasant, deep navy-blue plumage, white-barred long tail, bright red face patch | navy shell with white bar stripes | gold feather crown, misty mountain cloud energy |
| `magpie` | 台灣藍鵲 | Taiwan blue magpie, vivid cobalt-blue body, black head, red beak, very long white-tipped blue tail | cosmic blue-violet galaxy shell | violet starlight wings, galaxy energy |
| `pangolin` | 穿山甲 | pangolin, overlapping warm brown scales, pink face and belly, long curled tail | brown shell with scale pattern | golden scale armor, earth crystal energy |
| `deer` | 山羌 | Reeves's muntjac, small reddish-brown deer, short spike antlers, dark V lines on the face | reddish-brown shell with white leaf marks | golden antler crown, forest-spirit light (use warm gold, not green) |
| `macaque` | 台灣獼猴 | Formosan rock macaque, grey-brown fur, pink face, long tail | grey shell with a pink peach mark | golden headband, peach-blossom and cloud energy |
| `leopard` | 台灣雲豹(新) | Formosan clouded leopard, pale tawny-grey fur with large dark cloud-shaped blotches, very long thick tail, long upper fangs that look cute | pale grey shell with dark cloud-shaped blotches | silver moon collar, misty mountain cloud energy |
| `serow` | 台灣長鬃山羊(新) | Formosan serow, dark brown goat with short pointed black horns, shaggy mane on the neck, pale throat patch | dark brown shell with a rocky cliff pattern | golden horn caps, rocky cliff crystals and mountain wind |
| `spoonbill` | 黑面琵鷺(新) | black-faced spoonbill, white feathers, black spoon-shaped bill and black face, golden-yellow crest in breeding season | white shell with a black spoon-bill mark | golden crest crown, wetland water ripples and sunset glow |
| `dolphin` | 台灣白海豚(新) | Taiwanese humpback dolphin, pastel pink and white skin with small grey speckles, friendly smile | pink pearl shell with speckles | pearl tiara, sparkling ocean wave splash |

### 新增候選:中國神話(12 隻)

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `qilin` | 麒麟 | 🦌 | Chinese qilin, deer-like body covered in small golden-orange scales, one short antler-horn, flowing cream mane, flame-tipped tail, small hooves | ivory shell with gold auspicious-cloud (xiangyun) bands | red-and-gold ceremonial armor, holy golden clouds and soft flames |
| `fenghuang` | 鳳凰 | 🐦 | Chinese fenghuang phoenix chick, crimson and gold plumage, three-feather crest, long tail feathers with orange and violet eye-spots | red lacquer shell with gold flame-feather pattern | golden feather crown, rising sunfire wings |
| `pixiu` | 貔貅 | 🦁 | Chinese pixiu, plump lion-like body, two small curled horns, curly mane, stubby wings on the back, round belly, deep indigo fur with gold accents | black shell with a gold ancient-coin pattern | gold coins orbiting around it, gold chest armor |
| `ninetail` | 九尾狐 | 🦊 | Chinese nine-tailed fox, snow-white fur with pink-violet tips, fluffy tails (baby: 3 tails, adult: 6 tails, guardian: 9 tails) | pearl-white shell with violet fox-fire pattern | nine fanned-out tails, floating blue-violet foxfire orbs |
| `baize` | 白澤 | 🦁 | Chinese baize, wise white lion-goat creature, two curled pale-gold horns, flowing white mane, a small third-eye mark on the forehead, gentle scholarly look | white jade-like shell with a gold eye-shaped mark | floating ancient bamboo scrolls, golden wisdom light |
| `xiezhi` | 獬豸 | 🐐 | Chinese xiezhi, goat-like beast of justice, single straight horn, dark blue fur, cream beard and belly, determined eyes | dark blue shell with a gold single-horn emblem | golden judge's breastplate, shining horn, scales-of-justice light |
| `nian` | 年獸 | 🧧 | Chinese Nian beast, round red lion-like body, single short horn, fluffy golden mane, big toothy grin, not scary | red shell with gold paper-cut pattern | gold Lunar New Year ornaments, red lanterns and firecracker sparkles |
| `xuanwu` | 玄武 | 🐢 | Chinese xuanwu, small black-tortoise with a dark navy shell carved with gold patterns, a little friendly blue snake coiled around the shell | dark navy shell with a gold hexagon tortoise-shell pattern | golden shell armor, swirling dark-blue water and rune circle |
| `qinglong` | 青龍 | 🐲 | Chinese azure dragon, long serpentine body with sky-blue and deep-blue scales, cream belly, small antlers, flowing white whiskers and mane | azure shell with gold cloud scrolls | gold dragon pearl, swirling azure clouds and rain |
| `baihu` | 白虎 | 🐅 | Chinese white tiger cub, snow-white fur with soft grey stripes, the character 王 shaped stripes on the forehead, sky-blue eyes | white shell with grey tiger stripes | silver-gold general's armor, autumn west-wind and metal glints |
| `zhuque` | 朱雀 | 🔥 | Chinese vermilion bird, sleek vermilion-red plumage, golden flame-shaped tail plumes, a small star mark on the forehead | vermilion shell with gold flame and star pattern | southern star constellation, blazing vermilion flames |
| `kunpeng` | 鯤鵬 | 🐋 | Chinese kun-peng: baby is a small round deep-blue whale fish (kun), adult has fin-wings, guardian becomes a giant blue-gold roc bird (peng) | deep-ocean blue shell with wave pattern | huge blue-gold roc wings, sea and sky splitting wind |

### 新增候選:希臘神話(12 隻)

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `pegasus` | 天馬 | 🐴 | Pegasus, white pony with feathered wings, sky-blue mane and tail, golden hooves | sky-blue shell with white feather pattern and a gold laurel band | Greek golden laurel crown, bronze chest plate, wind and starlight |
| `cerberus` | 地獄三頭犬 | 🐶 | Cerberus as a friendly puppy with three heads (one happy, one sleepy, one curious), charcoal-grey fur, purple eyes, studded collar, not scary | obsidian-black shell with three small purple flame marks | small bronze Greek helmets on all three heads, violet spirit flames |
| `griffin` | 獅鷲 | 🦅 | Griffin, eagle head and wings with golden-brown feathers, lion body with sandy fur, white feathered chest | golden-brown shell with a Greek meander key band | bronze Greek armor, golden sun-ray energy |
| `hippocampus` | 海馬駒 | 🐴 | Hippocampus, pony front half with fin-shaped mane, curled fish tail with deep-blue scales, coral-pink fins | pearlescent blue shell with a wave pattern | Poseidon trident emblem, swirling water and bubbles |
| `chimera` | 奇美拉 | 🦁 | Chimera, cute lion cub body with orange mane, a tiny goat head on its back, a small purple snake as its tail, all three friendly | orange shell with three small marks (lion, goat, snake) | bronze Greek armor, three-colored flame aura (orange, white, purple) |
| `sphinx` | 斯芬克斯 | 🐱 | Sphinx as a sandy lion-cat with eagle wings, blue-and-gold striped headdress, calm clever eyes | sandy gold shell with a blue riddle-glyph band | golden headdress and collar, floating riddle runes, desert sun glow |
| `hydra` | 九頭蛇 | 🐍 | Hydra as a cute round-bodied water serpent with several small heads (baby: 2, adult: 3, guardian: 5), deep violet-blue scales | violet shell with a ripple pattern | bronze crowns on each head, swirling lake water |
| `goldenram` | 金羊 | 🐏 | Chrysomallos the golden ram, fluffy shimmering golden fleece, curled horns, small white feathered wings | shimmering gold fleece-textured shell | Greek laurel crown, radiant golden fleece light |
| `nemean` | 涅墨亞獅 | 🦁 | Nemean lion cub, golden fur that shines like metal, thick fluffy mane | gleaming golden shell | invincible golden pelt cloak, sun-bronze aura |
| `hind` | 刻律涅亞金角鹿 | 🦌 | Ceryneian hind, graceful fawn with golden antlers and bronze hooves, soft fawn coat with white spots | fawn shell with golden antler pattern | Artemis silver moon bow emblem, moonlight and wind |
| `stymphalian` | 斯廷法利斯銅鳥 | 🐦 | Stymphalian bird as a cute bronze-feathered bird, shiny metallic bronze plumage, sharp feather tips, friendly | bronze metallic shell with feather pattern | bronze feather storm, metal sparks |
| `argus` | 赫拉的孔雀 | 🦚 | Hera's peacock chick, royal blue body, long tail with eye-spots in violet, gold and blue (no green) | royal blue shell with peacock eye-spots | fanned peacock tail with glowing eyes, Hera's gold diadem |

### 新增候選:歐美神話/傳說(12 隻)

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `unicorn` | 獨角獸 | 🦄 | Unicorn, white pony, spiral golden horn, pastel rainbow mane in pink, lavender and sky blue, golden hooves | pearl shell with a pastel rainbow swirl | silver knight barding, rainbow starlight |
| `dragon` | 西方龍 | 🐉 | European dragon, red scales, cream belly plates, bat-like wings, two small horns | crimson shell with a dark red scale texture | gold-trimmed knight armor, fire breath |
| `kraken` | 克拉肯 | 🐙 | Kraken as a cute round octopus, deep violet skin, pink suckers, eight curly tentacles | deep-sea indigo shell with glowing blue dots | gold anchor emblem, swirling ocean whirlpool |
| `jackalope` | 鹿角兔 | 🐇 | Jackalope, fluffy tan rabbit with small antelope antlers, white cotton tail | sandy shell with an antler-branch pattern | glowing silver antlers, moonlight and stardust |
| `nessie` | 尼斯水怪 | 🦕 | Loch Ness monster, cute plesiosaur with long neck, dusty blue-grey skin, lighter belly, little flippers | misty blue-grey shell with lake ripple lines | tartan sash with gold brooch, swirling misty lake water |
| `carbuncle` | 卡邦克爾 | 💎 | Carbuncle, small fox-squirrel creature with lavender-cream fur, long fluffy tail, a bright red gem on its forehead | cream shell with a red gem set in the middle | the forehead gem glowing, ruby light and floating crystal shards |
| `bigfoot` | 大腳怪 | 🦍 | Bigfoot (Sasquatch), shaggy brown fur, huge furry feet, gentle shy smile, empty hands | brown shell with a giant footprint mark | gold leaf-shaped (not green) forest ornaments, autumn leaves swirling in orange and gold |
| `cockatrice` | 雞蛇 | 🐓 | Cockatrice, rooster chick with red comb, orange-gold feathers, small bat-like wings, curly purple serpent tail | orange shell with a red comb crest pattern | knight crest helmet, sunrise light and feather sparks |
| `faerie` | 精靈龍 | 🧚 | faerie dragon, tiny pastel lilac dragon with butterfly wings, sparkly antennae | lilac shell with butterfly wing pattern | glittering fairy dust and a flower-petal crown |
| `selkie` | 塞爾凱 | 🦭 | selkie, cute grey seal pup with big dark eyes, a shimmering silver seal-skin cape | grey shell with sea-foam pattern | moonlit sea, silver seal-skin cape glowing |
| `gargoyle` | 石像鬼 | 🗿 | gargoyle, cute small stone-grey winged imp with tiny horns, perched like a statue, friendly | stone-grey shell with carved cathedral pattern | stained-glass light rays, stone wings opening |
| `kelpie` | 凱爾派 | 🐴 | kelpie, water horse with deep indigo coat, flowing water-like mane in blue and white | indigo shell with water ripple | rushing loch water and mist |

### 新增候選:克蘇魯神話(12 隻)

給學生用的,**一律畫成可愛、不嚇人**的版本:大眼睛、圓滾滾、表情友善。
每一隻的 {LOOK} 都已經帶了 `cute, friendly, not scary`,不要拿掉。
克蘇魯一般畫成綠色,這裡改成藍紫色(綠幕會把綠色挖掉)。

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `cthulhu` | 克蘇魯 | 🐙 | baby Cthulhu, cute and friendly not scary, round teal-blue head with short face tentacles, tiny bat-like purple wings, chubby body, big sparkly eyes | deep teal shell with a small tentacle sigil | ancient gold crown and runic ornaments, deep-sea whirlpool and starry abyss glow |
| `shoggoth` | 修格斯 | 🫧 | Shoggoth as a cute friendly blob slime, iridescent black-purple jelly body with rainbow sheen, many little round blinking eyes, happy | glossy black shell with rainbow oil-slick swirl | gold rings floating around it, rainbow bubble energy |
| `deepone` | 深潛者 | 🐟 | Deep One as a cute friendly little fish-folk, blue-grey scales, big round fish eyes, fin ears, webbed hands, gill frills, not scary | pearly blue shell with scale pattern | coral-gold tiara and shell armor, rising bubbles and ocean light |
| `migo` | 米戈 | 🦀 | Mi-Go as a cute friendly fungus-crab alien, pink-coral shell body, mushroom-cap head that glows softly, translucent membrane wings, small pincers, not scary | pink speckled shell with a mushroom spot pattern | silver space gear, floating crystal cylinders, cosmic glow |
| `elderthing` | 古老者 | ⭐ | Elder Thing as a cute friendly barrel-shaped creature, lavender-grey ridged body, starfish-shaped head with little eyes on each tip, folded fan wings, not scary | lavender shell with a five-pointed star crest | Antarctic ice-crystal armor, aurora light in blue and violet |
| `nightgaunt` | 夜魘 | 🦇 | Nightgaunt as a cute friendly shadow bat-imp, smooth black body, small curved horns, bat wings, tail, a smiling face with two glowing round eyes (not faceless), not scary | matte black shell with two tiny glowing eye dots | silver crescent moon emblem, night clouds and starlight |
| `yith` | 伊斯人 | 🐚 | Great Race of Yith as a cute friendly cone-shaped creature, cream ridged cone body, two little claw arms, one stalk with a big round eye, a small trumpet-flower tail stalk, not scary | cream cone-striped shell | floating golden clocks and time-spiral runes |
| `ulthar` | 烏撒之貓 | 🐈 | Cat of Ulthar, mysterious elegant black cat with a white star on the chest, glowing amber eyes, cute and friendly | black shell with a white star and moon pattern | moonlit dreamlands aura, floating star lanterns, silver collar with a moonstone |
| `hastur` | 哈斯塔 | 👑 | Hastur as a cute little creature wearing a big tattered yellow hooded cloak, only two glowing eyes and small tentacles peeking out, friendly not scary | yellow shell with the yellow sign symbol | golden yellow cloak flowing, mysterious star Aldebaran glow |
| `byakhee` | 拜亞基 | 🦇 | Byakhee as a cute friendly winged star creature, mix of bat and bird, purple-grey body, star-shaped wing tips, not scary | purple-grey shell with star dots | flying across a starry void, cosmic wind |
| `tindalos` | 廷達羅斯獵犬 | 🐕 | Hound of Tindalos as a cute angular crystal puppy, sharp geometric body made of blue-violet crystal facets, friendly, not scary | angular crystal shell | time-angle portal and geometric light |
| `zoog` | 祖格 | 🐭 | Zoog, tiny brown mouse-like dreamlands creature with a little tentacle snout, big curious eyes, lives in hollow trees | small brown shell with a tree-hollow pattern | enchanted dream forest mushrooms (not green) and moonlight |

### 新增候選:北歐神話(12 隻)

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `fenrir` | 芬里爾 | 🐺 | Fenrir as a fluffy wolf pup, silver-grey fur, icy blue eyes, a broken rune-chain bracelet on one paw | silver-grey shell with a Norse rune band | Viking gold armor with knotwork, icy blue rune energy |
| `sleipnir` | 斯雷普尼爾 | 🐴 | Sleipnir, Odin's pony with eight short legs, dapple-grey coat, braided white mane with gold beads | dapple-grey shell with an eight-spoke rune wheel | gold Viking barding, storm-cloud and lightning speed lines |
| `jormungandr` | 耶夢加得 | 🐍 | Jörmungandr as a cute sea serpent, deep blue scales, light-blue belly, small fin crest, coiled into a ring biting its own tail playfully | deep blue shell with a serpent-ring pattern | gold knotwork crown, giant ocean wave ring around it |
| `ratatoskr` | 拉塔托斯克 | 🐿️ | Ratatoskr, energetic red squirrel, huge fluffy tail, a tiny rune scroll satchel, mischievous grin | red-brown shell with a tiny acorn and branch pattern | glowing golden world-tree branch emblem (not green), message runes flying around |
| `huginn` | 胡金與穆寧 | 🐦‍⬛ | Huginn and Muninn as two tiny chubby black ravens sitting side by side as one character, glossy blue-black feathers, one wears a gold thought rune, one a memory rune | glossy black shell with two gold rune marks | gold Viking helmets, swirling rune circle and silver light |
| `tanngrisnir` | 索爾的山羊 | 🐐 | Thor's goat, fluffy white goat kid, curled bronze horns, a tiny hammer pendant | white shell with a small hammer emblem | Thor-style winged helmet, crackling blue lightning |
| `nidhogg` | 尼德霍格 | 🐉 | Níðhöggr as a cute dark dragon, deep purple scales, small curved horns, bat wings, gnawing a root playfully, not scary | dark purple shell with a root pattern | gold knotwork armor, purple underworld mist |
| `eikthyrnir` | 埃克休尼爾 | 🦌 | Eikþyrnir, majestic white stag fawn, branching antlers with little water droplets dripping from the tips, soft blue spots | white shell with antler and water-drop pattern | glowing silver antlers, flowing waterfall streams from the antlers |
| `gullinbursti` | 古林博斯帝 | 🐗 | Gullinbursti, cute golden boar piglet with glowing golden bristles | shining golden bristle-textured shell | golden bristles lighting the night, Viking gold harness |
| `freyjacats` | 芙蕾雅的貓 | 🐈 | Freyja's two fluffy forest cats as one character, one grey-blue and one cream, lynx-tufted ears | fluffy cream shell with two paw prints | Freyja's golden chariot harness, amber and gold sparkles |
| `audhumla` | 奧德姆拉 | 🐄 | Auðumbla, the primordial cow as a cute calf, white with pale blue patches, licking a block of salt ice | icy white shell with pale blue spots | glacier ice and milky rivers of light |
| `vidofnir` | 維德佛尼爾 | 🐓 | Víðópnir, golden rooster chick on the world tree, gleaming gold feathers | golden shell with a branch pattern | radiant golden feathers lighting the sky |

### 新增候選:古生物(12 隻)

恐龍常畫成綠色,這裡全部指定成別的顏色,不要改回綠色。

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `trex` | 暴龍 | 🦖 | baby Tyrannosaurus rex, orange-red with darker stripes, cream belly, tiny arms, big head, toothy happy grin | orange shell with a dinosaur footprint | gold armored plates, volcanic fire and roaring shockwave |
| `triceratops` | 三角龍 | 🦕 | baby Triceratops, sky-blue skin, cream frill with pink spots, three short horns | sky-blue shell with frill-shaped crest | gold-rimmed frill, ground-shaking dust and crystal shards |
| `stegosaurus` | 劍龍 | 🦕 | baby Stegosaurus, lavender-purple skin, rows of pink and orange back plates, spiky tail | lavender shell with plate-ridge pattern | glowing back plates, gold tail spikes, energy pulse |
| `pteranodon` | 無齒翼龍 | 🦅 | baby Pteranodon, coral-orange wings, long head crest, pale yellow belly | coral shell with a wing outline | gold crest ornament, sky wind streaks and clouds |
| `ankylosaurus` | 甲龍 | 🛡️ | baby Ankylosaurus, sandy-brown armored back with round studs, club tail | sandy shell with armor stud pattern | gold armor shell, mighty tail club with rock shockwave |
| `mammoth` | 長毛象 | 🦣 | baby woolly mammoth, shaggy reddish-brown fur, small curled ivory tusks, fluffy ears | brown shaggy-textured shell with ice frost | gold tusk caps, ice-age snowstorm and frost crystals |
| `smilodon` | 劍齒虎 | 🐯 | baby Smilodon, tawny fur, two long cute saber teeth, short tail | tawny shell with two fang marks | gold collar, amber ice-age energy |
| `ammonite` | 菊石 | 🐚 | cute ammonite, spiral shell in pearly pink and gold, little squid face with tentacles peeking out | pearl spiral-patterned shell | glowing golden spiral, ancient sea bubbles |
| `brachiosaurus` | 腕龍 | 🦕 | baby Brachiosaurus, long neck, soft sky-blue skin with cream spots | sky-blue shell with long-neck silhouette | towering cloud-high neck, gold armor bands |
| `velociraptor` | 迅猛龍 | 🦖 | baby Velociraptor with fluffy feathers, orange and cream plumage, sickle claw | orange shell with claw-scratch marks | speed lines and gold feather armor |
| `megalodon` | 巨齒鯊 | 🦈 | baby Megalodon, round chubby shark, steel-blue body, white belly, big toothy grin | steel-blue shell with a shark-tooth mark | giant ocean wave, gold fin armor |
| `dodo` | 渡渡鳥 | 🐦 | dodo, round grey-blue bird, big hooked yellow beak, tiny wings, curly tail feathers | grey-blue shell with a dodo footprint | island sunrise and golden feather crown |

### 新增候選:元素精靈(12 隻)

每一隻都是「動物形的精靈」,和其他系一樣是動物。風元素常畫成綠色,這裡改成白色和天藍色。

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `salamander` | 火精靈 | 🔥 | fire spirit salamander, orange-red lizard, flame-shaped mane and tail tip, warm yellow eyes | red-orange shell with a flame crest | blazing fire crown, swirling flame ring |
| `undine` | 水精靈 | 💧 | water spirit, translucent blue water-jelly seal pup, fin ears, bubbles inside its body | clear blue water-drop shaped shell | pearl tiara, spiraling water streams |
| `sylph` | 風精靈 | 🌬️ | wind spirit, fluffy white flying ferret, long cloud-like tail, sky-blue swirl markings | white shell with sky-blue swirl | feather-wing cape, whirlwind and floating feathers |
| `gnome` | 土精靈 | 🪨 | earth spirit, small round rock armadillo, warm brown stone shell, glowing amber crystals on its back | brown stone shell with amber crystal | gold rock armor, rising crystal pillars |
| `raiju` | 雷精靈 | ⚡ | thunder spirit, yellow-and-purple electric wolf pup, lightning-bolt tail | yellow shell with purple lightning cracks | crackling lightning mane, thunder clouds |
| `frost` | 冰精靈 | ❄️ | ice spirit, snow-white arctic fox, ice crystal antlers, pale blue eyes | icy translucent shell with snowflake pattern | ice crystal crown, snowstorm and glittering frost |
| `lumen` | 光精靈 | ✨ | light spirit, fluffy golden-white owl chick, small halo above the head | glowing white-gold shell with a sun mark | radiant halo wings, beams of holy light |
| `umbra` | 闇精靈 | 🌑 | dark spirit, sleek purple-black shadow cat, crescent moon marks, violet eyes, friendly | matte purple-black shell with a crescent moon | shadow cape, floating violet moons and stars |
| `steel` | 鋼精靈 | 🛡️ | steel spirit, silver metallic hedgehog with shiny metal quills, gear-shaped pupils | silver metallic shell with gear pattern | steel armor, spinning gears and metal sparks |
| `cosmo` | 星精靈 | 🌌 | star spirit, baby whale floating in the air, dark navy body full of galaxies and stars | galaxy shell | swirling galaxy and shooting stars |
| `dream` | 夢精靈 | 💭 | dream spirit, pastel pink-and-lilac baby tapir (baku), sleepy eyes, floating on a small cloud | pastel cloud-patterned shell | floating dream bubbles and moon |
| `venom` | 毒精靈 | 🐸 | poison spirit, cute violet poison dart frog with bright blue spots, friendly | violet shell with blue spots | bubbling violet potion mist |

### 新增候選:星座守護獸(12 隻)

12 個星座全做,所以這一系是 12 隻。雙子、處女、天秤、射手、水瓶本來是人或物品,這裡都改成動物。

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `aries` | 牡羊座 | 🐏 | Aries lamb, fluffy cream wool, golden curly horns, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Aries constellation in gold dots | gold ram-horn spirals, zodiac constellation circle glowing behind |
| `taurus` | 金牛座 | 🐂 | Taurus calf, soft white-and-lilac coat, small gold horns, flower-shaped nose ring of stars, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Taurus constellation in gold dots | a gold bull-horn crown, zodiac constellation circle glowing behind |
| `gemini` | 雙子座 | 🐱 | Gemini twin kittens hugging as one character, one silver-white and one gold, mirrored poses, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Gemini constellation in gold dots | twin star halos, zodiac constellation circle glowing behind |
| `cancer` | 巨蟹座 | 🦀 | Cancer crab, pearly coral-pink shell, big round eyes on stalks, small claws, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Cancer constellation in gold dots | a silver moon-shell armor, zodiac constellation circle glowing behind |
| `leo` | 獅子座 | 🦁 | Leo lion cub, golden fur, fluffy sun-like mane, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Leo constellation in gold dots | a radiant sun-gold mane crown, zodiac constellation circle glowing behind |
| `virgo` | 處女座 | 🕊️ | Virgo white dove, soft white feathers, a little crown of golden wheat, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Virgo constellation in gold dots | golden wheat-ear wings, zodiac constellation circle glowing behind |
| `libra` | 天秤座 | 🦉 | Libra snowy owl, round fluffy white body, a tiny golden balance-scale pendant, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Libra constellation in gold dots | floating golden balance scales, zodiac constellation circle glowing behind |
| `scorpio` | 天蠍座 | 🦂 | Scorpio as a cute round scorpion, glossy deep-violet shell, heart-shaped tail tip, friendly, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Scorpio constellation in gold dots | a ruby star heart and violet star trail, zodiac constellation circle glowing behind |
| `sagittarius` | 射手座 | 🐴 | Sagittarius foal, chestnut pony with a tiny star bow and arrow quiver on its back, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Sagittarius constellation in gold dots | a gold star bow shooting a comet arrow, zodiac constellation circle glowing behind |
| `capricorn` | 摩羯座 | 🐐 | Capricorn sea-goat, goat front with small curled horns and a curled fish tail, steel-blue and silver, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Capricorn constellation in gold dots | a sea-foam and starlight crown, zodiac constellation circle glowing behind |
| `aquarius` | 水瓶座 | 🦦 | Aquarius sea otter, holding a small starry water jar pouring sparkling water, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Aquarius constellation in gold dots | a flowing starry water stream circle, zodiac constellation circle glowing behind |
| `pisces` | 雙魚座 | 🐟 | Pisces two little koi-like fish, one coral-pink one sky-blue, linked by a ribbon of stars, as one character, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body | navy shell with the Pisces constellation in gold dots | two swirling starry water rings, zodiac constellation circle glowing behind |

### 新增候選:花之精靈(12 隻)

花一定有葉子,綠幕會把葉子挖掉,所以**這一系改用洋紅背景畫**:模板裡的 `#00FF00` 換成 `#FF00FF`、`no green or lime colors` 換成 `no magenta or fuchsia colors`,去背用 `--key ff00ff`。{LOOK} 裡也已經寫了 `no leaves`,最好連葉子都不要畫。粉紅色的花沒問題,只是不要畫成螢光洋紅。

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `blossom` | 櫻花兔 | 🌸 | cherry blossom bunny, white fur with pale pink ears, a crown of pink cherry blossoms, petals on its tail, no leaves | pale pink shell with cherry blossom petals | pink cherry blossom storm, golden flower ornaments |
| `bellflower` | 桔梗貓 | 🪻 | bellflower kitten, lilac-blue fur, star-shaped violet-blue bellflowers as ear decorations, no leaves | lilac shell with a star-shaped bellflower | floating bellflower lanterns, golden flower ornaments |
| `sunflower` | 向日葵倉鼠 | 🌻 | sunflower hamster, golden-orange fur, a sunflower blossom on its head, round cheeks full of seeds, no leaves | yellow shell with sunflower petal pattern | giant sunflower halo and warm sunshine, golden flower ornaments |
| `lavender` | 薰衣草羊 | 💜 | lavender lamb, fluffy pale purple wool, sprigs of lavender flowers tucked in the wool, no leaves | pale purple shell with lavender sprig pattern | drifting lavender petals and soft purple mist, golden flower ornaments |
| `rose` | 玫瑰狐 | 🌹 | rose fox, soft pastel pink fur, a pink rose behind one ear, tail tip like rose petals, no leaves | soft pink shell with a rose spiral | swirling rose petals and a rose-gold tiara, golden flower ornaments |
| `lotus` | 睡蓮鴨 | 🪷 | lotus duckling, white fluffy duckling sitting inside a pale pink lotus flower, no leaves | pale pink lotus-bud shaped egg | blooming lotus throne on rippling water, golden flower ornaments |
| `hydrangea` | 繡球蝸牛 | 💠 | hydrangea snail, cute snail whose shell is a ball of blue and lilac hydrangea flowers, raindrops, no leaves | blue-lilac shell like a hydrangea ball | gentle rain sparkles and a rainbow, golden flower ornaments |
| `plum` | 梅花鶴 | 🪶 | plum blossom crane chick, white feathers, red crown, a sprig of red-and-white plum blossoms, no leaves | white shell with red plum blossom pattern | plum blossoms and falling snowflakes, golden flower ornaments |
| `tulip` | 鬱金香刺蝟 | 🌷 | tulip hedgehog, soft pink spines shaped like tulip petals, a red tulip on its back, no leaves | pink shell with tulip petals | tulip field of red pink and yellow, golden flower ornaments |
| `lily` | 百合天鵝 | 🤍 | lily cygnet, white fluffy baby swan with a white lily on its head, no leaves | white shell with lily petal pattern | lily blossoms and a glowing lake, golden flower ornaments |
| `dandelion` | 蒲公英小雞 | 🐥 | dandelion chick, round yellow chick with a fluffy white dandelion-seed puff on its head, no leaves | yellow shell with dandelion seed puffs | dandelion seeds floating in the wind, golden flower ornaments |
| `morningglory` | 牽牛花蜂鳥 | 🐦 | morning glory hummingbird, violet and blue feathers (no green), a blue-violet morning glory flower hat, no leaves | blue-violet shell with morning glory pattern | morning glory blooms and dawn light, golden flower ornaments |

### 新增候選:甜點精靈(12 隻)

抹茶、開心果這類綠色的甜點不要用。

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `macaron` | 馬卡龍兔 | 🐰 | macaron bunny, pastel pink and lavender body like stacked macarons, cream filling stripe, tiny bow | pastel pink macaron-textured shell | floating rainbow macarons and sugar sparkles |
| `shortcake` | 草莓蛋糕貓 | 🍰 | strawberry shortcake kitten, cream-white fur like whipped cream, a strawberry on its head, pink sponge-cake stripes | cream shell with strawberry slices | a giant strawberry crown and whipped-cream swirls |
| `pudding` | 布丁熊 | 🍮 | custard pudding bear cub, wobbly golden-yellow body, caramel-brown top like caramel sauce, a cherry on its head | golden shell with caramel drips | caramel waterfall and a cherry crown |
| `marshmallow` | 棉花糖羊 | ☁️ | marshmallow lamb, puffy soft pink-and-white marshmallow wool, toasted light-brown hooves | puffy white shell like a marshmallow | floating marshmallow clouds and pastel stars |
| `donut` | 甜甜圈狐 | 🍩 | donut fox, golden fur, a pink-frosted donut ring as a collar with rainbow sprinkles | pink frosted shell with rainbow sprinkles | orbiting donuts and sprinkle confetti |
| `icecream` | 冰淇淋鹿 | 🍦 | ice cream fawn, pastel strawberry-and-vanilla fur, waffle-cone pattern on its legs, antlers like ice cream scoops | waffle-cone patterned shell with a scoop on top | swirling soft-serve and sparkly sugar crystals |
| `chocolate` | 巧克力松鼠 | 🍫 | chocolate squirrel, cocoa-brown fur, white-chocolate belly, tail like a chocolate swirl | chocolate-brown shell with a chocolate bar grid | melting chocolate river and golden cocoa beans |
| `bobatea` | 珍珠奶茶企鵝 | 🧋 | bubble milk tea penguin, milk-tea brown body, cream belly, black tapioca pearl buttons, little straw hat | milk-tea brown shell with black pearl dots | floating tapioca pearls and a giant boba cup throne |
| `cupcake` | 杯子蛋糕小狗 | 🧁 | cupcake puppy, cream fur, pastel pink frosting swirl on its head, cupcake-liner pattern on its body, sprinkles | cupcake-liner shell with frosting top | giant frosting swirl and sprinkles rain |
| `taiyaki` | 鯛魚燒 | 🐟 | taiyaki fish, golden-brown fish-shaped waffle character with red bean filling peeking out, cute face | golden-brown fish waffle-textured shell | floating taiyaki and warm steam |
| `daifuku` | 草莓大福倉鼠 | 🍓 | strawberry daifuku hamster, soft white mochi-like body, a strawberry on its head, red bean pattern | white mochi shell with a strawberry | strawberry crown and soft mochi clouds |
| `kakigori` | 刨冰北極熊 | 🍧 | shaved ice polar bear cub, fluffy white fur like shaved ice, strawberry syrup pink and blue syrup on its head | shaved ice shell with pink and blue syrup | snowflake ice crystals and summer sparkles |

每一系都是 12 隻:十一系共 132 種 × 4 階 = 528 張,扣掉已經有的 32 張,還要畫 496 張,可以一系一系做。**決定好要哪幾隻之後**,
系統要改的地方在 `js/01-constants.js`(`PET_SPECIES`、`STAGE_ICONS`)與
`assets/pets/README.md` 的檔名表;圖還沒上傳的會自動先用 emoji 顯示。
