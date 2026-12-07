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

### 已經在系統裡的八隻(台灣特有種)

給補圖或重畫用。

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

### 新增候選:中國神話

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `qilin` | 麒麟 | 🦌 | Chinese qilin, deer-like body covered in small golden-orange scales, one short antler-horn, flowing cream mane, flame-tipped tail, small hooves | ivory shell with gold auspicious-cloud (xiangyun) bands | red-and-gold ceremonial armor, holy golden clouds and soft flames |
| `fenghuang` | 鳳凰 | 🐦 | Chinese fenghuang phoenix chick, crimson and gold plumage, three-feather crest, long tail feathers with orange and violet eye-spots | red lacquer shell with gold flame-feather pattern | golden feather crown, rising sunfire wings |
| `pixiu` | 貔貅 | 🦁 | Chinese pixiu, plump lion-like body, two small curled horns, curly mane, stubby wings on the back, round belly, deep indigo fur with gold accents | black shell with a gold ancient-coin pattern | gold coins orbiting around it, gold chest armor |
| `ninetail` | 九尾狐 | 🦊 | Chinese nine-tailed fox, snow-white fur with pink-violet tips, fluffy tails (baby: 3 tails, adult: 6 tails, guardian: 9 tails) | pearl-white shell with violet fox-fire pattern | nine fanned-out tails, floating blue-violet foxfire orbs |

### 新增候選:希臘神話

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `pegasus` | 天馬 | 🐴 | Pegasus, white pony with feathered wings, sky-blue mane and tail, golden hooves | sky-blue shell with white feather pattern and a gold laurel band | Greek golden laurel crown, bronze chest plate, wind and starlight |
| `cerberus` | 地獄三頭犬 | 🐶 | Cerberus as a friendly puppy with three heads (one happy, one sleepy, one curious), charcoal-grey fur, purple eyes, studded collar, not scary | obsidian-black shell with three small purple flame marks | small bronze Greek helmets on all three heads, violet spirit flames |
| `griffin` | 獅鷲 | 🦅 | Griffin, eagle head and wings with golden-brown feathers, lion body with sandy fur, white feathered chest | golden-brown shell with a Greek meander key band | bronze Greek armor, golden sun-ray energy |
| `hippocampus` | 海馬駒 | 🐴 | Hippocampus, pony front half with fin-shaped mane, curled fish tail with deep-blue scales, coral-pink fins | pearlescent blue shell with a wave pattern | Poseidon trident emblem, swirling water and bubbles |

### 新增候選:歐美神話/傳說

| 代號 | 名稱 | emoji | {LOOK} | {EGG} | {GUARDIAN} |
|---|---|---|---|---|---|
| `unicorn` | 獨角獸 | 🦄 | Unicorn, white pony, spiral golden horn, pastel rainbow mane in pink, lavender and sky blue, golden hooves | pearl shell with a pastel rainbow swirl | silver knight barding, rainbow starlight |
| `dragon` | 西方龍 | 🐉 | European dragon, red scales, cream belly plates, bat-like wings, two small horns | crimson shell with a dark red scale texture | gold-trimmed knight armor, fire breath |
| `kraken` | 克拉肯 | 🐙 | Kraken as a cute round octopus, deep violet skin, pink suckers, eight curly tentacles | deep-sea indigo shell with glowing blue dots | gold anchor emblem, swirling ocean whirlpool |
| `jackalope` | 鹿角兔 | 🐇 | Jackalope, fluffy tan rabbit with small antelope antlers, white cotton tail | sandy shell with an antler-branch pattern | glowing silver antlers, moonlight and stardust |

候選共 12 種 × 4 階 = 48 張,可以挑一部分先做。**決定好要哪幾隻之後**,
系統要改的地方在 `js/01-constants.js`(`PET_SPECIES`、`STAGE_ICONS`)與
`assets/pets/README.md` 的檔名表;圖還沒上傳的會自動先用 emoji 顯示。
