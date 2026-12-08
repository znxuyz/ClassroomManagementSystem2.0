# 守護獸插畫 — Midjourney Prompt

**每一段直接整段複製、貼進 Midjourney 就能用**(和最早那 32 張同一個格式:白底、`--niji 6`、1:1)。
每一隻四段:靈卵 → 幼獸 → 成獸 → 守護神獸,下面標的是存檔要用的檔名。

## 怎麼用

1. 複製一段 → 貼進 Midjourney → 挑一張滿意的存下來,**檔名照標示**(例如 `bear-egg.png`)。
2. 不用自己去背。一系做完,把原圖整包丟給 Claude,它會去背、縮成 512×512、放進 `assets/pets/`、接上系統。
3. 想要跟舊圖更像:把同一階的舊圖(例如 `assets/pets/bear-guardian.png`)拖進 Midjourney 當 Style reference。

> 白色系的角色(白虎、獨角獸、天馬、白鴿…)在白底上去背比較難,邊緣可能要手動修 —— 一樣丟給 Claude 處理就好。

## 關於原本那 8 隻

原本 8 隻的 prompt 是老師當初的 Excel 原文。Excel 裡有幾格是複製貼上時貼錯的
(例如帝雉的靈卵貼成了鮭魚),這幾格照同一個格式重寫了:
石虎・成獸、櫻花鉤吻鮭・成獸、櫻花鉤吻鮭・守護神獸、帝雉・靈卵、帝雉・幼獸、帝雉・守護神獸、台灣藍鵲・靈卵、台灣藍鵲・守護神獸、山羌・幼獸、台灣獼猴・守護神獸。

## 目錄(十一系,每系 12 隻,共 132 隻)

- 台灣特有種:台灣黑熊、石虎、櫻花鉤吻鮭、帝雉、台灣藍鵲、穿山甲、山羌、台灣獼猴、台灣雲豹、台灣長鬃山羊、黑面琵鷺、台灣白海豚
- 中國神話:麒麟、鳳凰、貔貅、九尾狐、白澤、獬豸、年獸、玄武、青龍、白虎、朱雀、鯤鵬
- 希臘神話:天馬、地獄三頭犬、獅鷲、海馬駒、奇美拉、斯芬克斯、九頭蛇、金羊、涅墨亞獅、刻律涅亞金角鹿、斯廷法利斯銅鳥、赫拉的孔雀
- 歐美神話/傳說:獨角獸、西方龍、克拉肯、鹿角兔、尼斯水怪、卡邦克爾、大腳怪、雞蛇、精靈龍、塞爾凱、石像鬼、凱爾派
- 克蘇魯神話:克蘇魯、修格斯、深潛者、米戈、古老者、夜魘、伊斯人、烏撒之貓、哈斯塔、拜亞基、廷達羅斯獵犬、祖格
- 北歐神話:芬里爾、斯雷普尼爾、耶夢加得、拉塔托斯克、胡金與穆寧、索爾的山羊、尼德霍格、埃克休尼爾、古林博斯帝、芙蕾雅的貓、奧德姆拉、維德佛尼爾
- 古生物:暴龍、三角龍、劍龍、無齒翼龍、甲龍、長毛象、劍齒虎、菊石、腕龍、迅猛龍、巨齒鯊、渡渡鳥
- 元素精靈:火精靈、水精靈、風精靈、土精靈、雷精靈、冰精靈、光精靈、闇精靈、鋼精靈、星精靈、夢精靈、毒精靈
- 星座守護獸:牡羊座、金牛座、雙子座、巨蟹座、獅子座、處女座、天秤座、天蠍座、射手座、摩羯座、水瓶座、雙魚座
- 花之精靈:櫻花兔、桔梗貓、向日葵倉鼠、薰衣草羊、玫瑰狐、睡蓮鴨、繡球蝸牛、梅花鶴、鬱金香刺蝟、百合天鵝、蒲公英小雞、牽牛花蜂鳥
- 甜點精靈:馬卡龍兔、草莓蛋糕貓、布丁熊、棉花糖羊、甜甜圈狐、冰淇淋鹿、巧克力松鼠、珍珠奶茶企鵝、杯子蛋糕小狗、鯛魚燒、草莓大福倉鼠、刨冰北極熊

相關文件:3D 建模用的乾淨版圖 → `docs/3D建模用圖-prompt.md`;技能圖示 → `docs/技能圖示生成prompt.md`。

---

## 台灣特有種

### 台灣黑熊 `bear` (已在系統裡)

**靈卵** → `bear-egg.png`

```
shiny rounded egg, jet black base, bold cream-white V-shaped pattern on shell surface, tiny golden speckles, jet black with cream-white V-chest mark, warm honey-brown accents, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `bear-baby.png`

```
tiny baby black bear cub, jet black fluffy fur, cream V-shaped patch on round little chest, sitting with paws up, jet black with cream-white V-chest mark, warm honey-brown accents, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `bear-adult.png`

```
chibi Formosan black bear, muscular but round, glossy black fur, prominent cream V-chest marking, standing proudly, jet black with cream-white V-chest mark, warm honey-brown accents, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `bear-guardian.png`

```
chibi mythical Formosan black bear guardian, cream V-mark blazing with golden light, amber energy vortex swirling, tiny floating mountain rocks orbit around it, jet black with cream-white V-chest mark, warm honey-brown accents, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 石虎 `cat` (已在系統裡)

**靈卵** → `cat-egg.png`

```
shiny rounded egg, warm tawny golden base, dark brown rosette spots pattern across shell, two darker stripes near top, warm tawny golden fur, dark brown rosette spots,, cream belly, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --v 7
```

**幼獸** → `cat-baby.png`

```
tiny baby leopard cat kitten, tawny golden fur with dark spot markings, huge bright green sparkling eyes, white whiskers, curled fluffy tail, warm tawny golden fur, dark brown rosette spots, bright emerald green eyes, cream belly, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `cat-adult.png`

```
chibi leopard cat, sleek tawny golden coat with dark rosette spots, white stripes on forehead, round ears with white back spots, alert hunter stance, warm tawny golden fur, dark brown rosette spots, bright emerald green eyes, cream belly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `cat-guardian.png`

```
chibi mystical leopard cat spirit, rosette spots glowing jade-green, emerald energy flames surrounding body, phantom cat silhouette made of moonlight behind it, warm tawny golden fur, dark brown rosette spots, bright emerald green eyes, cream belly, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 櫻花鉤吻鮭 `salmon` (已在系統裡)

**靈卵** → `salmon-egg.png`

```
shiny spherical salmon egg, soft pearlescent pink-silver gradient surface, gentle dewdrop sparkle highlight, silver-blue body, soft pink coral oval parr marks along sides, pearl-white belly, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `salmon-baby.png`

```
tiny chibi salmon fish, silver-blue body, row of pink-coral oval spots on sides, big round eye, little forked tail, cute swimming pose, silver-blue body, soft pink coral oval parr marks along sides, pearl-white belly, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `salmon-adult.png`

```
chibi Formosan landlocked salmon, sleek silver-blue body, rosy pink side stripe, leaping out of clear stream water, silver-blue body, soft pink coral oval parr marks along sides, pearl-white belly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `salmon-guardian.png`

```
chibi mythical salmon guardian, glowing rosy-silver scales, cherry blossom petals and crystal clear water streams swirling around it, glacier ice shards orbit, silver-blue body, soft pink coral oval parr marks along sides, pearl-white belly, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 帝雉 `pheasant` (已在系統裡)

**靈卵** → `pheasant-egg.png`

```
shiny rounded egg, deep midnight purple-blue iridescent base, crisp white bar stripes across shell, tiny crimson accent, deep midnight purple-blue iridescent plumage, crisp white wing bars, crimson red face patch, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `pheasant-baby.png`

```
tiny baby mikado pheasant chick, fluffy dark purple-blue down, tiny crimson face patch, little white wing bars, sitting, deep midnight purple-blue iridescent plumage, crisp white wing bars, crimson red face patch, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `pheasant-adult.png`

```
chibi mikado pheasant, stunning purple-blue iridescent plumage, bold white wing bars, crimson face, long elegant tail, regal cute pose, deep midnight purple-blue iridescent plumage, crisp white wing bars, crimson red face patch, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `pheasant-guardian.png`

```
chibi mythical mikado pheasant guardian, iridescent plumage blazing with violet light, long tail feathers trailing mountain mist and clouds, golden feather crown, deep midnight purple-blue iridescent plumage, crisp white wing bars, crimson red face patch, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 台灣藍鵲 `magpie` (已在系統裡)

**靈卵** → `magpie-egg.png`

```
shiny rounded egg, cosmic cobalt-blue and violet galaxy shell, tiny white star specks, a thin black band near the top, vivid cobalt blue body, jet black head, bright crimson-red beak and legs, long sweeping blue-white tail, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `magpie-baby.png`

```
tiny fledgling blue magpie chick, vibrant cobalt feathers, jet black little head, tiny orange-red beak, comically long tail already growing, perched cutely, vivid cobalt blue body, jet black head, bright crimson-red beak and legs, long sweeping blue-white tail, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `magpie-adult.png`

```
chibi Taiwan blue magpie, brilliant cobalt blue body, black head, bright red beak, dramatically long sweeping tail, proud perched pose, vivid cobalt blue body, jet black head, bright crimson-red beak and legs, long sweeping blue-white tail, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `magpie-guardian.png`

```
chibi mythical Taiwan blue magpie guardian, cobalt wings blazing with violet starlight, long tail trailing galaxy streams, tiny glowing spirit birds flying around it, vivid cobalt blue body, jet black head, bright crimson-red beak and legs, long sweeping blue-white tail, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 穿山甲 `pangolin` (已在系統裡)

**靈卵** → `pangolin-egg.png`

```
shiny rounded egg with heavily embossed scale-like overlapping pattern across entire surface, warm tan-bronze tones, matte armor texture, warm tan-bronze overlapping armor scales, darker brown underside, small gentle dark eyes, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `pangolin-baby.png`

```
tiny baby pangolin curled into a round ball shape, soft tan-bronze scales just hardening, one big dark eye peeking out, tiny pink snout visible, warm tan-bronze overlapping armor scales, darker brown underside, small gentle dark eyes, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `pangolin-adult.png`

```
chibi pangolin walking upright on hind legs, full warm tan-bronze overlapping scale armor, long scaled tail, gentle dark eyes, curious expression, warm tan-bronze overlapping armor scales, darker brown underside, small gentle dark eyes, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `pangolin-guardian.png`

```
chibi pangolin earth titan, scales glowing bronze and gold, ancient glowing runes on each scale, earth energy erupting around curled form, golden ore and crystal fragments orbit it, warm tan-bronze overlapping armor scales, darker brown underside, small gentle dark eyes, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 山羌 `deer` (已在系統裡)

**靈卵** → `deer-egg.png`

```
A shiny oval egg with a warm chestnut red base, a wide end with a dark chocolate V-shaped marking, a smooth and glossy surface, rich chestnut red fuzz, a white belly and throat, small antlers, and cute decorative egg. It has no face, eyes, mouth, or expression; the smooth and glossy surface features a species pattern with soft pastel gradients; a rounded bottom; tiny glitter dots on the top; a clean white background; and a sticker art style. --v 7
```

**幼獸** → `deer-baby.png`

```
tiny baby Reeves's muntjac fawn, soft chestnut fur with faint white spots, tiny antler nubs, big gentle eyes, sitting curled up, rich chestnut-red fur, dark chocolate V-shaped face markings, white belly and throat, small antlers, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `deer-adult.png`

```
chibi Reeves's muntjac deer, sleek chestnut coat, dark V face markings, small upright antlers, big gentle eyes, graceful alert stance, rich chestnut-red fur, dark chocolate V-shaped face markings, white belly and throat, small antlers, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `deer-guardian.png`

```
chibi forest spirit muntjac, antlers grown into glowing golden branch crown, chestnut fur shimmering amber, fireflies and flowers bloom around hooves, jade energy streams trail behind, rich chestnut-red fur, dark chocolate V-shaped face markings, white belly and throat, small antlers, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 台灣獼猴 `macaque` (已在系統裡)

**靈卵** → `macaque-egg.png`

```
shiny rounded egg, warm grey-brown base, soft salmon-pink blush on top half, gentle speckle pattern, warm grey-brown fur, distinctive soft salmon-pink face and ears, intelligent dark brown eyes, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `macaque-baby.png`

```
tiny infant macaque chibi, grey-brown fluffy fur, big distinctive pink face, huge sparkling dark eyes, tiny grasping pink hands, clinging pose, warm grey-brown fur, distinctive soft salmon-pink face and ears, intelligent dark brown eyes, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `macaque-adult.png`

```
chibi Formosan macaque, compact round build, warm grey-brown fur, unmistakable pink face, bright intelligent eyes, seated thoughtful pose holding a little fruit, warm grey-brown fur, distinctive soft salmon-pink face and ears, intelligent dark brown eyes, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `macaque-guardian.png`

```
chibi mythical Formosan macaque guardian, golden headband glowing, standing on a floating cloud, peach blossoms and golden peaches orbit around it, warm sunlight energy, warm grey-brown fur, distinctive soft salmon-pink face and ears, intelligent dark brown eyes, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 台灣雲豹 `leopard` 

**靈卵** → `leopard-egg.png`

```
shiny rounded egg, pale grey shell with dark cloud-shaped blotches, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `leopard-baby.png`

```
tiny baby Formosan clouded leopard, pale tawny-grey fur with large dark cloud-shaped blotches, very long thick tail, long upper fangs that look cute, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `leopard-adult.png`

```
chibi Formosan clouded leopard, pale tawny-grey fur with large dark cloud-shaped blotches, very long thick tail, long upper fangs that look cute, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `leopard-guardian.png`

```
chibi mythical Formosan clouded leopard, pale tawny-grey fur with large dark cloud-shaped blotches, very long thick tail, long upper fangs that look cute, silver moon collar, misty mountain cloud energy, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 台灣長鬃山羊 `serow` 

**靈卵** → `serow-egg.png`

```
shiny rounded egg, dark brown shell with a rocky cliff pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `serow-baby.png`

```
tiny baby Formosan serow, dark brown goat with short pointed black horns, shaggy mane on the neck, pale throat patch, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `serow-adult.png`

```
chibi Formosan serow, dark brown goat with short pointed black horns, shaggy mane on the neck, pale throat patch, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `serow-guardian.png`

```
chibi mythical Formosan serow, dark brown goat with short pointed black horns, shaggy mane on the neck, pale throat patch, golden horn caps, rocky cliff crystals and mountain wind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 黑面琵鷺 `spoonbill` 

**靈卵** → `spoonbill-egg.png`

```
shiny rounded egg, white shell with a black spoon-bill mark, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `spoonbill-baby.png`

```
tiny baby black-faced spoonbill, white feathers, black spoon-shaped bill and black face, golden-yellow crest in breeding season, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `spoonbill-adult.png`

```
chibi black-faced spoonbill, white feathers, black spoon-shaped bill and black face, golden-yellow crest in breeding season, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `spoonbill-guardian.png`

```
chibi mythical black-faced spoonbill, white feathers, black spoon-shaped bill and black face, golden-yellow crest in breeding season, golden crest crown, wetland water ripples and sunset glow, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 台灣白海豚 `dolphin` 

**靈卵** → `dolphin-egg.png`

```
shiny rounded egg, pink pearl shell with speckles, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `dolphin-baby.png`

```
tiny baby Taiwanese humpback dolphin, pastel pink and white skin with small grey speckles, friendly smile, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `dolphin-adult.png`

```
chibi Taiwanese humpback dolphin, pastel pink and white skin with small grey speckles, friendly smile, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `dolphin-guardian.png`

```
chibi mythical Taiwanese humpback dolphin, pastel pink and white skin with small grey speckles, friendly smile, pearl tiara, sparkling ocean wave splash, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 中國神話

### 麒麟 `qilin` 

**靈卵** → `qilin-egg.png`

```
shiny rounded egg, ivory shell with gold auspicious-cloud (xiangyun) bands, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `qilin-baby.png`

```
tiny baby Chinese qilin, deer-like body covered in small golden-orange scales, one short antler-horn, flowing cream mane, flame-tipped tail, small hooves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `qilin-adult.png`

```
chibi Chinese qilin, deer-like body covered in small golden-orange scales, one short antler-horn, flowing cream mane, flame-tipped tail, small hooves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `qilin-guardian.png`

```
chibi mythical Chinese qilin, deer-like body covered in small golden-orange scales, one short antler-horn, flowing cream mane, flame-tipped tail, small hooves, red-and-gold ceremonial armor, holy golden clouds and soft flames, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 鳳凰 `fenghuang` 

**靈卵** → `fenghuang-egg.png`

```
shiny rounded egg, red lacquer shell with gold flame-feather pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `fenghuang-baby.png`

```
tiny baby Chinese fenghuang phoenix chick, crimson and gold plumage, three-feather crest, long tail feathers with orange and violet eye-spots, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `fenghuang-adult.png`

```
chibi Chinese fenghuang phoenix chick, crimson and gold plumage, three-feather crest, long tail feathers with orange and violet eye-spots, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `fenghuang-guardian.png`

```
chibi mythical Chinese fenghuang phoenix chick, crimson and gold plumage, three-feather crest, long tail feathers with orange and violet eye-spots, golden feather crown, rising sunfire wings, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 貔貅 `pixiu` 

**靈卵** → `pixiu-egg.png`

```
shiny rounded egg, black shell with a gold ancient-coin pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `pixiu-baby.png`

```
tiny baby Chinese pixiu, plump lion-like body, two small curled horns, curly mane, stubby wings on the back, round belly, deep indigo fur with gold accents, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `pixiu-adult.png`

```
chibi Chinese pixiu, plump lion-like body, two small curled horns, curly mane, stubby wings on the back, round belly, deep indigo fur with gold accents, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `pixiu-guardian.png`

```
chibi mythical Chinese pixiu, plump lion-like body, two small curled horns, curly mane, stubby wings on the back, round belly, deep indigo fur with gold accents, gold coins orbiting around it, gold chest armor, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 九尾狐 `ninetail` 

**靈卵** → `ninetail-egg.png`

```
shiny rounded egg, pearl-white shell with violet fox-fire pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `ninetail-baby.png`

```
tiny baby Chinese nine-tailed fox, snow-white fur with pink-violet tips, 3 fluffy tails, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `ninetail-adult.png`

```
chibi Chinese nine-tailed fox, snow-white fur with pink-violet tips, 6 fluffy tails, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `ninetail-guardian.png`

```
chibi mythical Chinese nine-tailed fox, snow-white fur with pink-violet tips, 9 fluffy tails, nine fanned-out tails, floating blue-violet foxfire orbs, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 白澤 `baize` 

**靈卵** → `baize-egg.png`

```
shiny rounded egg, white jade-like shell with a gold eye-shaped mark, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `baize-baby.png`

```
tiny baby Chinese baize, wise white lion-goat creature, two curled pale-gold horns, flowing white mane, a small third-eye mark on the forehead, gentle scholarly look, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `baize-adult.png`

```
chibi Chinese baize, wise white lion-goat creature, two curled pale-gold horns, flowing white mane, a small third-eye mark on the forehead, gentle scholarly look, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `baize-guardian.png`

```
chibi mythical Chinese baize, wise white lion-goat creature, two curled pale-gold horns, flowing white mane, a small third-eye mark on the forehead, gentle scholarly look, floating ancient bamboo scrolls, golden wisdom light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 獬豸 `xiezhi` 

**靈卵** → `xiezhi-egg.png`

```
shiny rounded egg, dark blue shell with a gold single-horn emblem, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `xiezhi-baby.png`

```
tiny baby Chinese xiezhi, goat-like beast of justice, single straight horn, dark blue fur, cream beard and belly, determined eyes, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `xiezhi-adult.png`

```
chibi Chinese xiezhi, goat-like beast of justice, single straight horn, dark blue fur, cream beard and belly, determined eyes, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `xiezhi-guardian.png`

```
chibi mythical Chinese xiezhi, goat-like beast of justice, single straight horn, dark blue fur, cream beard and belly, determined eyes, golden judge's breastplate, shining horn, scales-of-justice light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 年獸 `nian` 

**靈卵** → `nian-egg.png`

```
shiny rounded egg, red shell with gold paper-cut pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `nian-baby.png`

```
tiny baby Chinese Nian beast, round red lion-like body, single short horn, fluffy golden mane, big toothy grin, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `nian-adult.png`

```
chibi Chinese Nian beast, round red lion-like body, single short horn, fluffy golden mane, big toothy grin, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `nian-guardian.png`

```
chibi mythical Chinese Nian beast, round red lion-like body, single short horn, fluffy golden mane, big toothy grin, not scary, gold Lunar New Year ornaments, red lanterns and firecracker sparkles, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 玄武 `xuanwu` 

**靈卵** → `xuanwu-egg.png`

```
shiny rounded egg, dark navy shell with a gold hexagon tortoise-shell pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `xuanwu-baby.png`

```
tiny baby Chinese xuanwu, small black-tortoise with a dark navy shell carved with gold patterns, a little friendly blue snake coiled around the shell, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `xuanwu-adult.png`

```
chibi Chinese xuanwu, small black-tortoise with a dark navy shell carved with gold patterns, a little friendly blue snake coiled around the shell, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `xuanwu-guardian.png`

```
chibi mythical Chinese xuanwu, small black-tortoise with a dark navy shell carved with gold patterns, a little friendly blue snake coiled around the shell, golden shell armor, swirling dark-blue water and rune circle, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 青龍 `qinglong` 

**靈卵** → `qinglong-egg.png`

```
shiny rounded egg, azure shell with gold cloud scrolls, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `qinglong-baby.png`

```
tiny baby Chinese azure dragon, long serpentine body with sky-blue and deep-blue scales, cream belly, small antlers, flowing white whiskers and mane, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `qinglong-adult.png`

```
chibi Chinese azure dragon, long serpentine body with sky-blue and deep-blue scales, cream belly, small antlers, flowing white whiskers and mane, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `qinglong-guardian.png`

```
chibi mythical Chinese azure dragon, long serpentine body with sky-blue and deep-blue scales, cream belly, small antlers, flowing white whiskers and mane, gold dragon pearl, swirling azure clouds and rain, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 白虎 `baihu` 

**靈卵** → `baihu-egg.png`

```
shiny rounded egg, white shell with grey tiger stripes, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `baihu-baby.png`

```
tiny baby Chinese white tiger cub, snow-white fur with soft grey stripes, the character 王 shaped stripes on the forehead, sky-blue eyes, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `baihu-adult.png`

```
chibi Chinese white tiger cub, snow-white fur with soft grey stripes, the character 王 shaped stripes on the forehead, sky-blue eyes, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `baihu-guardian.png`

```
chibi mythical Chinese white tiger cub, snow-white fur with soft grey stripes, the character 王 shaped stripes on the forehead, sky-blue eyes, silver-gold general's armor, autumn west-wind and metal glints, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 朱雀 `zhuque` 

**靈卵** → `zhuque-egg.png`

```
shiny rounded egg, vermilion shell with gold flame and star pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `zhuque-baby.png`

```
tiny baby Chinese vermilion bird, sleek vermilion-red plumage, golden flame-shaped tail plumes, a small star mark on the forehead, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `zhuque-adult.png`

```
chibi Chinese vermilion bird, sleek vermilion-red plumage, golden flame-shaped tail plumes, a small star mark on the forehead, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `zhuque-guardian.png`

```
chibi mythical Chinese vermilion bird, sleek vermilion-red plumage, golden flame-shaped tail plumes, a small star mark on the forehead, southern star constellation, blazing vermilion flames, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 鯤鵬 `kunpeng` 

**靈卵** → `kunpeng-egg.png`

```
shiny rounded egg, deep-ocean blue shell with wave pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `kunpeng-baby.png`

```
tiny baby Chinese kun-peng: baby is a small round deep-blue whale fish (kun), adult has fin-wings, guardian becomes a giant blue-gold roc bird (peng), sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `kunpeng-adult.png`

```
chibi Chinese kun-peng: baby is a small round deep-blue whale fish (kun), adult has fin-wings, guardian becomes a giant blue-gold roc bird (peng), standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `kunpeng-guardian.png`

```
chibi mythical Chinese kun-peng: baby is a small round deep-blue whale fish (kun), adult has fin-wings, guardian becomes a giant blue-gold roc bird (peng), huge blue-gold roc wings, sea and sky splitting wind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 希臘神話

### 天馬 `pegasus` 

**靈卵** → `pegasus-egg.png`

```
shiny rounded egg, sky-blue shell with white feather pattern and a gold laurel band, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `pegasus-baby.png`

```
tiny baby Pegasus, white pony with feathered wings, sky-blue mane and tail, golden hooves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `pegasus-adult.png`

```
chibi Pegasus, white pony with feathered wings, sky-blue mane and tail, golden hooves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `pegasus-guardian.png`

```
chibi mythical Pegasus, white pony with feathered wings, sky-blue mane and tail, golden hooves, Greek golden laurel crown, bronze chest plate, wind and starlight, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 地獄三頭犬 `cerberus` 

**靈卵** → `cerberus-egg.png`

```
shiny rounded egg, obsidian-black shell with three small purple flame marks, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `cerberus-baby.png`

```
tiny baby Cerberus as a friendly puppy with three heads (one happy, one sleepy, one curious), charcoal-grey fur, purple eyes, studded collar, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `cerberus-adult.png`

```
chibi Cerberus as a friendly puppy with three heads (one happy, one sleepy, one curious), charcoal-grey fur, purple eyes, studded collar, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `cerberus-guardian.png`

```
chibi mythical Cerberus as a friendly puppy with three heads (one happy, one sleepy, one curious), charcoal-grey fur, purple eyes, studded collar, not scary, small bronze Greek helmets on all three heads, violet spirit flames, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 獅鷲 `griffin` 

**靈卵** → `griffin-egg.png`

```
shiny rounded egg, golden-brown shell with a Greek meander key band, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `griffin-baby.png`

```
tiny baby Griffin, eagle head and wings with golden-brown feathers, lion body with sandy fur, white feathered chest, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `griffin-adult.png`

```
chibi Griffin, eagle head and wings with golden-brown feathers, lion body with sandy fur, white feathered chest, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `griffin-guardian.png`

```
chibi mythical Griffin, eagle head and wings with golden-brown feathers, lion body with sandy fur, white feathered chest, bronze Greek armor, golden sun-ray energy, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 海馬駒 `hippocampus` 

**靈卵** → `hippocampus-egg.png`

```
shiny rounded egg, pearlescent blue shell with a wave pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `hippocampus-baby.png`

```
tiny baby Hippocampus, pony front half with fin-shaped mane, curled fish tail with deep-blue scales, coral-pink fins, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `hippocampus-adult.png`

```
chibi Hippocampus, pony front half with fin-shaped mane, curled fish tail with deep-blue scales, coral-pink fins, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `hippocampus-guardian.png`

```
chibi mythical Hippocampus, pony front half with fin-shaped mane, curled fish tail with deep-blue scales, coral-pink fins, Poseidon trident emblem, swirling water and bubbles, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 奇美拉 `chimera` 

**靈卵** → `chimera-egg.png`

```
shiny rounded egg, orange shell with three small marks (lion, goat, snake), cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `chimera-baby.png`

```
tiny baby Chimera, cute lion cub body with orange mane, a tiny goat head on its back, a small purple snake as its tail, all three friendly, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `chimera-adult.png`

```
chibi Chimera, cute lion cub body with orange mane, a tiny goat head on its back, a small purple snake as its tail, all three friendly, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `chimera-guardian.png`

```
chibi mythical Chimera, cute lion cub body with orange mane, a tiny goat head on its back, a small purple snake as its tail, all three friendly, bronze Greek armor, three-colored flame aura (orange, white, purple), cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 斯芬克斯 `sphinx` 

**靈卵** → `sphinx-egg.png`

```
shiny rounded egg, sandy gold shell with a blue riddle-glyph band, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `sphinx-baby.png`

```
tiny baby Sphinx as a sandy lion-cat with eagle wings, blue-and-gold striped headdress, calm clever eyes, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `sphinx-adult.png`

```
chibi Sphinx as a sandy lion-cat with eagle wings, blue-and-gold striped headdress, calm clever eyes, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `sphinx-guardian.png`

```
chibi mythical Sphinx as a sandy lion-cat with eagle wings, blue-and-gold striped headdress, calm clever eyes, golden headdress and collar, floating riddle runes, desert sun glow, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 九頭蛇 `hydra` 

**靈卵** → `hydra-egg.png`

```
shiny rounded egg, violet shell with a ripple pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `hydra-baby.png`

```
tiny baby Hydra as a cute round-bodied water serpent with 2 small heads, deep violet-blue scales, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `hydra-adult.png`

```
chibi Hydra as a cute round-bodied water serpent with 3 small heads, deep violet-blue scales, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `hydra-guardian.png`

```
chibi mythical Hydra as a cute round-bodied water serpent with 5 small heads, deep violet-blue scales, bronze crowns on each head, swirling lake water, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 金羊 `goldenram` 

**靈卵** → `goldenram-egg.png`

```
shiny rounded egg, shimmering gold fleece-textured shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `goldenram-baby.png`

```
tiny baby Chrysomallos the golden ram, fluffy shimmering golden fleece, curled horns, small white feathered wings, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `goldenram-adult.png`

```
chibi Chrysomallos the golden ram, fluffy shimmering golden fleece, curled horns, small white feathered wings, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `goldenram-guardian.png`

```
chibi mythical Chrysomallos the golden ram, fluffy shimmering golden fleece, curled horns, small white feathered wings, Greek laurel crown, radiant golden fleece light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 涅墨亞獅 `nemean` 

**靈卵** → `nemean-egg.png`

```
shiny rounded egg, gleaming golden shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `nemean-baby.png`

```
tiny baby Nemean lion cub, golden fur that shines like metal, thick fluffy mane, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `nemean-adult.png`

```
chibi Nemean lion cub, golden fur that shines like metal, thick fluffy mane, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `nemean-guardian.png`

```
chibi mythical Nemean lion cub, golden fur that shines like metal, thick fluffy mane, invincible golden pelt cloak, sun-bronze aura, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 刻律涅亞金角鹿 `hind` 

**靈卵** → `hind-egg.png`

```
shiny rounded egg, fawn shell with golden antler pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `hind-baby.png`

```
tiny baby Ceryneian hind, graceful fawn with golden antlers and bronze hooves, soft fawn coat with white spots, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `hind-adult.png`

```
chibi Ceryneian hind, graceful fawn with golden antlers and bronze hooves, soft fawn coat with white spots, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `hind-guardian.png`

```
chibi mythical Ceryneian hind, graceful fawn with golden antlers and bronze hooves, soft fawn coat with white spots, Artemis silver moon bow emblem, moonlight and wind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 斯廷法利斯銅鳥 `stymphalian` 

**靈卵** → `stymphalian-egg.png`

```
shiny rounded egg, bronze metallic shell with feather pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `stymphalian-baby.png`

```
tiny baby Stymphalian bird as a cute bronze-feathered bird, shiny metallic bronze plumage, sharp feather tips, friendly, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `stymphalian-adult.png`

```
chibi Stymphalian bird as a cute bronze-feathered bird, shiny metallic bronze plumage, sharp feather tips, friendly, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `stymphalian-guardian.png`

```
chibi mythical Stymphalian bird as a cute bronze-feathered bird, shiny metallic bronze plumage, sharp feather tips, friendly, bronze feather storm, metal sparks, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 赫拉的孔雀 `argus` 

**靈卵** → `argus-egg.png`

```
shiny rounded egg, royal blue shell with peacock eye-spots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `argus-baby.png`

```
tiny baby Hera's peacock chick, royal blue body, long tail with eye-spots in violet, gold and blue (no green), sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `argus-adult.png`

```
chibi Hera's peacock chick, royal blue body, long tail with eye-spots in violet, gold and blue (no green), standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `argus-guardian.png`

```
chibi mythical Hera's peacock chick, royal blue body, long tail with eye-spots in violet, gold and blue (no green), fanned peacock tail with glowing eyes, Hera's gold diadem, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 歐美神話/傳說

### 獨角獸 `unicorn` 

**靈卵** → `unicorn-egg.png`

```
shiny rounded egg, pearl shell with a pastel rainbow swirl, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `unicorn-baby.png`

```
tiny baby Unicorn, white pony, spiral golden horn, pastel rainbow mane in pink, lavender and sky blue, golden hooves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `unicorn-adult.png`

```
chibi Unicorn, white pony, spiral golden horn, pastel rainbow mane in pink, lavender and sky blue, golden hooves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `unicorn-guardian.png`

```
chibi mythical Unicorn, white pony, spiral golden horn, pastel rainbow mane in pink, lavender and sky blue, golden hooves, silver knight barding, rainbow starlight, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 西方龍 `dragon` 

**靈卵** → `dragon-egg.png`

```
shiny rounded egg, crimson shell with a dark red scale texture, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `dragon-baby.png`

```
tiny baby European dragon, red scales, cream belly plates, bat-like wings, two small horns, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `dragon-adult.png`

```
chibi European dragon, red scales, cream belly plates, bat-like wings, two small horns, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `dragon-guardian.png`

```
chibi mythical European dragon, red scales, cream belly plates, bat-like wings, two small horns, gold-trimmed knight armor, fire breath, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 克拉肯 `kraken` 

**靈卵** → `kraken-egg.png`

```
shiny rounded egg, deep-sea indigo shell with glowing blue dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `kraken-baby.png`

```
tiny baby Kraken as a cute round octopus, deep violet skin, pink suckers, eight curly tentacles, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `kraken-adult.png`

```
chibi Kraken as a cute round octopus, deep violet skin, pink suckers, eight curly tentacles, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `kraken-guardian.png`

```
chibi mythical Kraken as a cute round octopus, deep violet skin, pink suckers, eight curly tentacles, gold anchor emblem, swirling ocean whirlpool, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 鹿角兔 `jackalope` 

**靈卵** → `jackalope-egg.png`

```
shiny rounded egg, sandy shell with an antler-branch pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `jackalope-baby.png`

```
tiny baby Jackalope, fluffy tan rabbit with small antelope antlers, white cotton tail, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `jackalope-adult.png`

```
chibi Jackalope, fluffy tan rabbit with small antelope antlers, white cotton tail, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `jackalope-guardian.png`

```
chibi mythical Jackalope, fluffy tan rabbit with small antelope antlers, white cotton tail, glowing silver antlers, moonlight and stardust, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 尼斯水怪 `nessie` 

**靈卵** → `nessie-egg.png`

```
shiny rounded egg, misty blue-grey shell with lake ripple lines, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `nessie-baby.png`

```
tiny baby Loch Ness monster, cute plesiosaur with long neck, dusty blue-grey skin, lighter belly, little flippers, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `nessie-adult.png`

```
chibi Loch Ness monster, cute plesiosaur with long neck, dusty blue-grey skin, lighter belly, little flippers, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `nessie-guardian.png`

```
chibi mythical Loch Ness monster, cute plesiosaur with long neck, dusty blue-grey skin, lighter belly, little flippers, tartan sash with gold brooch, swirling misty lake water, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 卡邦克爾 `carbuncle` 

**靈卵** → `carbuncle-egg.png`

```
shiny rounded egg, cream shell with a red gem set in the middle, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `carbuncle-baby.png`

```
tiny baby Carbuncle, small fox-squirrel creature with lavender-cream fur, long fluffy tail, a bright red gem on its forehead, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `carbuncle-adult.png`

```
chibi Carbuncle, small fox-squirrel creature with lavender-cream fur, long fluffy tail, a bright red gem on its forehead, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `carbuncle-guardian.png`

```
chibi mythical Carbuncle, small fox-squirrel creature with lavender-cream fur, long fluffy tail, a bright red gem on its forehead, the forehead gem glowing, ruby light and floating crystal shards, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 大腳怪 `bigfoot` 

**靈卵** → `bigfoot-egg.png`

```
shiny rounded egg, brown shell with a giant footprint mark, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `bigfoot-baby.png`

```
tiny baby Bigfoot (Sasquatch), shaggy brown fur, huge furry feet, gentle shy smile, empty hands, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `bigfoot-adult.png`

```
chibi Bigfoot (Sasquatch), shaggy brown fur, huge furry feet, gentle shy smile, empty hands, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `bigfoot-guardian.png`

```
chibi mythical Bigfoot (Sasquatch), shaggy brown fur, huge furry feet, gentle shy smile, empty hands, gold leaf-shaped (not green) forest ornaments, autumn leaves swirling in orange and gold, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 雞蛇 `cockatrice` 

**靈卵** → `cockatrice-egg.png`

```
shiny rounded egg, orange shell with a red comb crest pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `cockatrice-baby.png`

```
tiny baby Cockatrice, rooster chick with red comb, orange-gold feathers, small bat-like wings, curly purple serpent tail, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `cockatrice-adult.png`

```
chibi Cockatrice, rooster chick with red comb, orange-gold feathers, small bat-like wings, curly purple serpent tail, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `cockatrice-guardian.png`

```
chibi mythical Cockatrice, rooster chick with red comb, orange-gold feathers, small bat-like wings, curly purple serpent tail, knight crest helmet, sunrise light and feather sparks, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 精靈龍 `faerie` 

**靈卵** → `faerie-egg.png`

```
shiny rounded egg, lilac shell with butterfly wing pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `faerie-baby.png`

```
tiny baby faerie dragon, tiny pastel lilac dragon with butterfly wings, sparkly antennae, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `faerie-adult.png`

```
chibi faerie dragon, tiny pastel lilac dragon with butterfly wings, sparkly antennae, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `faerie-guardian.png`

```
chibi mythical faerie dragon, tiny pastel lilac dragon with butterfly wings, sparkly antennae, glittering fairy dust and a flower-petal crown, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 塞爾凱 `selkie` 

**靈卵** → `selkie-egg.png`

```
shiny rounded egg, grey shell with sea-foam pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `selkie-baby.png`

```
tiny baby selkie, cute grey seal pup with big dark eyes, a shimmering silver seal-skin cape, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `selkie-adult.png`

```
chibi selkie, cute grey seal pup with big dark eyes, a shimmering silver seal-skin cape, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `selkie-guardian.png`

```
chibi mythical selkie, cute grey seal pup with big dark eyes, a shimmering silver seal-skin cape, moonlit sea, silver seal-skin cape glowing, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 石像鬼 `gargoyle` 

**靈卵** → `gargoyle-egg.png`

```
shiny rounded egg, stone-grey shell with carved cathedral pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `gargoyle-baby.png`

```
tiny baby gargoyle, cute small stone-grey winged imp with tiny horns, perched like a statue, friendly, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `gargoyle-adult.png`

```
chibi gargoyle, cute small stone-grey winged imp with tiny horns, perched like a statue, friendly, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `gargoyle-guardian.png`

```
chibi mythical gargoyle, cute small stone-grey winged imp with tiny horns, perched like a statue, friendly, stained-glass light rays, stone wings opening, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 凱爾派 `kelpie` 

**靈卵** → `kelpie-egg.png`

```
shiny rounded egg, indigo shell with water ripple, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `kelpie-baby.png`

```
tiny baby kelpie, water horse with deep indigo coat, flowing water-like mane in blue and white, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `kelpie-adult.png`

```
chibi kelpie, water horse with deep indigo coat, flowing water-like mane in blue and white, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `kelpie-guardian.png`

```
chibi mythical kelpie, water horse with deep indigo coat, flowing water-like mane in blue and white, rushing loch water and mist, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 克蘇魯神話

### 克蘇魯 `cthulhu` 

**靈卵** → `cthulhu-egg.png`

```
shiny rounded egg, deep teal shell with a small tentacle sigil, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `cthulhu-baby.png`

```
tiny baby baby Cthulhu, cute and friendly not scary, round teal-blue head with short face tentacles, tiny bat-like purple wings, chubby body, big sparkly eyes, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `cthulhu-adult.png`

```
chibi baby Cthulhu, cute and friendly not scary, round teal-blue head with short face tentacles, tiny bat-like purple wings, chubby body, big sparkly eyes, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `cthulhu-guardian.png`

```
chibi mythical baby Cthulhu, cute and friendly not scary, round teal-blue head with short face tentacles, tiny bat-like purple wings, chubby body, big sparkly eyes, ancient gold crown and runic ornaments, deep-sea whirlpool and starry abyss glow, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 修格斯 `shoggoth` 

**靈卵** → `shoggoth-egg.png`

```
shiny rounded egg, glossy black shell with rainbow oil-slick swirl, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `shoggoth-baby.png`

```
tiny baby Shoggoth as a cute friendly blob slime, iridescent black-purple jelly body with rainbow sheen, many little round blinking eyes, happy, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `shoggoth-adult.png`

```
chibi Shoggoth as a cute friendly blob slime, iridescent black-purple jelly body with rainbow sheen, many little round blinking eyes, happy, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `shoggoth-guardian.png`

```
chibi mythical Shoggoth as a cute friendly blob slime, iridescent black-purple jelly body with rainbow sheen, many little round blinking eyes, happy, gold rings floating around it, rainbow bubble energy, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 深潛者 `deepone` 

**靈卵** → `deepone-egg.png`

```
shiny rounded egg, pearly blue shell with scale pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `deepone-baby.png`

```
tiny baby Deep One as a cute friendly little fish-folk, blue-grey scales, big round fish eyes, fin ears, webbed hands, gill frills, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `deepone-adult.png`

```
chibi Deep One as a cute friendly little fish-folk, blue-grey scales, big round fish eyes, fin ears, webbed hands, gill frills, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `deepone-guardian.png`

```
chibi mythical Deep One as a cute friendly little fish-folk, blue-grey scales, big round fish eyes, fin ears, webbed hands, gill frills, not scary, coral-gold tiara and shell armor, rising bubbles and ocean light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 米戈 `migo` 

**靈卵** → `migo-egg.png`

```
shiny rounded egg, pink speckled shell with a mushroom spot pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `migo-baby.png`

```
tiny baby Mi-Go as a cute friendly fungus-crab alien, pink-coral shell body, mushroom-cap head that glows softly, translucent membrane wings, small pincers, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `migo-adult.png`

```
chibi Mi-Go as a cute friendly fungus-crab alien, pink-coral shell body, mushroom-cap head that glows softly, translucent membrane wings, small pincers, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `migo-guardian.png`

```
chibi mythical Mi-Go as a cute friendly fungus-crab alien, pink-coral shell body, mushroom-cap head that glows softly, translucent membrane wings, small pincers, not scary, silver space gear, floating crystal cylinders, cosmic glow, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 古老者 `elderthing` 

**靈卵** → `elderthing-egg.png`

```
shiny rounded egg, lavender shell with a five-pointed star crest, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `elderthing-baby.png`

```
tiny baby Elder Thing as a cute friendly barrel-shaped creature, lavender-grey ridged body, starfish-shaped head with little eyes on each tip, folded fan wings, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `elderthing-adult.png`

```
chibi Elder Thing as a cute friendly barrel-shaped creature, lavender-grey ridged body, starfish-shaped head with little eyes on each tip, folded fan wings, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `elderthing-guardian.png`

```
chibi mythical Elder Thing as a cute friendly barrel-shaped creature, lavender-grey ridged body, starfish-shaped head with little eyes on each tip, folded fan wings, not scary, Antarctic ice-crystal armor, aurora light in blue and violet, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 夜魘 `nightgaunt` 

**靈卵** → `nightgaunt-egg.png`

```
shiny rounded egg, matte black shell with two tiny glowing eye dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `nightgaunt-baby.png`

```
tiny baby Nightgaunt as a cute friendly shadow bat-imp, smooth black body, small curved horns, bat wings, tail, a smiling face with two glowing round eyes (not faceless), not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `nightgaunt-adult.png`

```
chibi Nightgaunt as a cute friendly shadow bat-imp, smooth black body, small curved horns, bat wings, tail, a smiling face with two glowing round eyes (not faceless), not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `nightgaunt-guardian.png`

```
chibi mythical Nightgaunt as a cute friendly shadow bat-imp, smooth black body, small curved horns, bat wings, tail, a smiling face with two glowing round eyes (not faceless), not scary, silver crescent moon emblem, night clouds and starlight, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 伊斯人 `yith` 

**靈卵** → `yith-egg.png`

```
shiny rounded egg, cream cone-striped shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `yith-baby.png`

```
tiny baby Great Race of Yith as a cute friendly cone-shaped creature, cream ridged cone body, two little claw arms, one stalk with a big round eye, a small trumpet-flower tail stalk, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `yith-adult.png`

```
chibi Great Race of Yith as a cute friendly cone-shaped creature, cream ridged cone body, two little claw arms, one stalk with a big round eye, a small trumpet-flower tail stalk, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `yith-guardian.png`

```
chibi mythical Great Race of Yith as a cute friendly cone-shaped creature, cream ridged cone body, two little claw arms, one stalk with a big round eye, a small trumpet-flower tail stalk, not scary, floating golden clocks and time-spiral runes, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 烏撒之貓 `ulthar` 

**靈卵** → `ulthar-egg.png`

```
shiny rounded egg, black shell with a white star and moon pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `ulthar-baby.png`

```
tiny baby Cat of Ulthar, mysterious elegant black cat with a white star on the chest, glowing amber eyes, cute and friendly, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `ulthar-adult.png`

```
chibi Cat of Ulthar, mysterious elegant black cat with a white star on the chest, glowing amber eyes, cute and friendly, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `ulthar-guardian.png`

```
chibi mythical Cat of Ulthar, mysterious elegant black cat with a white star on the chest, glowing amber eyes, cute and friendly, moonlit dreamlands aura, floating star lanterns, silver collar with a moonstone, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 哈斯塔 `hastur` 

**靈卵** → `hastur-egg.png`

```
shiny rounded egg, yellow shell with the yellow sign symbol, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `hastur-baby.png`

```
tiny baby Hastur as a cute little creature wearing a big tattered yellow hooded cloak, only two glowing eyes and small tentacles peeking out, friendly not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `hastur-adult.png`

```
chibi Hastur as a cute little creature wearing a big tattered yellow hooded cloak, only two glowing eyes and small tentacles peeking out, friendly not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `hastur-guardian.png`

```
chibi mythical Hastur as a cute little creature wearing a big tattered yellow hooded cloak, only two glowing eyes and small tentacles peeking out, friendly not scary, golden yellow cloak flowing, mysterious star Aldebaran glow, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 拜亞基 `byakhee` 

**靈卵** → `byakhee-egg.png`

```
shiny rounded egg, purple-grey shell with star dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `byakhee-baby.png`

```
tiny baby Byakhee as a cute friendly winged star creature, mix of bat and bird, purple-grey body, star-shaped wing tips, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `byakhee-adult.png`

```
chibi Byakhee as a cute friendly winged star creature, mix of bat and bird, purple-grey body, star-shaped wing tips, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `byakhee-guardian.png`

```
chibi mythical Byakhee as a cute friendly winged star creature, mix of bat and bird, purple-grey body, star-shaped wing tips, not scary, flying across a starry void, cosmic wind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 廷達羅斯獵犬 `tindalos` 

**靈卵** → `tindalos-egg.png`

```
shiny rounded egg, angular crystal shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `tindalos-baby.png`

```
tiny baby Hound of Tindalos as a cute angular crystal puppy, sharp geometric body made of blue-violet crystal facets, friendly, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `tindalos-adult.png`

```
chibi Hound of Tindalos as a cute angular crystal puppy, sharp geometric body made of blue-violet crystal facets, friendly, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `tindalos-guardian.png`

```
chibi mythical Hound of Tindalos as a cute angular crystal puppy, sharp geometric body made of blue-violet crystal facets, friendly, not scary, time-angle portal and geometric light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 祖格 `zoog` 

**靈卵** → `zoog-egg.png`

```
shiny rounded egg, small brown shell with a tree-hollow pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `zoog-baby.png`

```
tiny baby Zoog, tiny brown mouse-like dreamlands creature with a little tentacle snout, big curious eyes, lives in hollow trees, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `zoog-adult.png`

```
chibi Zoog, tiny brown mouse-like dreamlands creature with a little tentacle snout, big curious eyes, lives in hollow trees, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `zoog-guardian.png`

```
chibi mythical Zoog, tiny brown mouse-like dreamlands creature with a little tentacle snout, big curious eyes, lives in hollow trees, enchanted dream forest mushrooms (not green) and moonlight, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 北歐神話

### 芬里爾 `fenrir` 

**靈卵** → `fenrir-egg.png`

```
shiny rounded egg, silver-grey shell with a Norse rune band, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `fenrir-baby.png`

```
tiny baby Fenrir as a fluffy wolf pup, silver-grey fur, icy blue eyes, a broken rune-chain bracelet on one paw, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `fenrir-adult.png`

```
chibi Fenrir as a fluffy wolf pup, silver-grey fur, icy blue eyes, a broken rune-chain bracelet on one paw, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `fenrir-guardian.png`

```
chibi mythical Fenrir as a fluffy wolf pup, silver-grey fur, icy blue eyes, a broken rune-chain bracelet on one paw, Viking gold armor with knotwork, icy blue rune energy, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 斯雷普尼爾 `sleipnir` 

**靈卵** → `sleipnir-egg.png`

```
shiny rounded egg, dapple-grey shell with an eight-spoke rune wheel, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `sleipnir-baby.png`

```
tiny baby Sleipnir, Odin's pony with eight short legs, dapple-grey coat, braided white mane with gold beads, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `sleipnir-adult.png`

```
chibi Sleipnir, Odin's pony with eight short legs, dapple-grey coat, braided white mane with gold beads, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `sleipnir-guardian.png`

```
chibi mythical Sleipnir, Odin's pony with eight short legs, dapple-grey coat, braided white mane with gold beads, gold Viking barding, storm-cloud and lightning speed lines, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 耶夢加得 `jormungandr` 

**靈卵** → `jormungandr-egg.png`

```
shiny rounded egg, deep blue shell with a serpent-ring pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `jormungandr-baby.png`

```
tiny baby Jörmungandr as a cute sea serpent, deep blue scales, light-blue belly, small fin crest, coiled into a ring biting its own tail playfully, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `jormungandr-adult.png`

```
chibi Jörmungandr as a cute sea serpent, deep blue scales, light-blue belly, small fin crest, coiled into a ring biting its own tail playfully, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `jormungandr-guardian.png`

```
chibi mythical Jörmungandr as a cute sea serpent, deep blue scales, light-blue belly, small fin crest, coiled into a ring biting its own tail playfully, gold knotwork crown, giant ocean wave ring around it, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 拉塔托斯克 `ratatoskr` 

**靈卵** → `ratatoskr-egg.png`

```
shiny rounded egg, red-brown shell with a tiny acorn and branch pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `ratatoskr-baby.png`

```
tiny baby Ratatoskr, energetic red squirrel, huge fluffy tail, a tiny rune scroll satchel, mischievous grin, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `ratatoskr-adult.png`

```
chibi Ratatoskr, energetic red squirrel, huge fluffy tail, a tiny rune scroll satchel, mischievous grin, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `ratatoskr-guardian.png`

```
chibi mythical Ratatoskr, energetic red squirrel, huge fluffy tail, a tiny rune scroll satchel, mischievous grin, glowing golden world-tree branch emblem (not green), message runes flying around, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 胡金與穆寧 `huginn` 

**靈卵** → `huginn-egg.png`

```
shiny rounded egg, glossy black shell with two gold rune marks, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `huginn-baby.png`

```
tiny baby Huginn and Muninn as two tiny chubby black ravens sitting side by side as one character, glossy blue-black feathers, one wears a gold thought rune, one a memory rune, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `huginn-adult.png`

```
chibi Huginn and Muninn as two tiny chubby black ravens sitting side by side as one character, glossy blue-black feathers, one wears a gold thought rune, one a memory rune, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `huginn-guardian.png`

```
chibi mythical Huginn and Muninn as two tiny chubby black ravens sitting side by side as one character, glossy blue-black feathers, one wears a gold thought rune, one a memory rune, gold Viking helmets, swirling rune circle and silver light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 索爾的山羊 `tanngrisnir` 

**靈卵** → `tanngrisnir-egg.png`

```
shiny rounded egg, white shell with a small hammer emblem, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `tanngrisnir-baby.png`

```
tiny baby Thor's goat, fluffy white goat kid, curled bronze horns, a tiny hammer pendant, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `tanngrisnir-adult.png`

```
chibi Thor's goat, fluffy white goat kid, curled bronze horns, a tiny hammer pendant, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `tanngrisnir-guardian.png`

```
chibi mythical Thor's goat, fluffy white goat kid, curled bronze horns, a tiny hammer pendant, Thor-style winged helmet, crackling blue lightning, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 尼德霍格 `nidhogg` 

**靈卵** → `nidhogg-egg.png`

```
shiny rounded egg, dark purple shell with a root pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `nidhogg-baby.png`

```
tiny baby Níðhöggr as a cute dark dragon, deep purple scales, small curved horns, bat wings, gnawing a root playfully, not scary, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `nidhogg-adult.png`

```
chibi Níðhöggr as a cute dark dragon, deep purple scales, small curved horns, bat wings, gnawing a root playfully, not scary, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `nidhogg-guardian.png`

```
chibi mythical Níðhöggr as a cute dark dragon, deep purple scales, small curved horns, bat wings, gnawing a root playfully, not scary, gold knotwork armor, purple underworld mist, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 埃克休尼爾 `eikthyrnir` 

**靈卵** → `eikthyrnir-egg.png`

```
shiny rounded egg, white shell with antler and water-drop pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `eikthyrnir-baby.png`

```
tiny baby Eikþyrnir, majestic white stag fawn, branching antlers with little water droplets dripping from the tips, soft blue spots, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `eikthyrnir-adult.png`

```
chibi Eikþyrnir, majestic white stag fawn, branching antlers with little water droplets dripping from the tips, soft blue spots, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `eikthyrnir-guardian.png`

```
chibi mythical Eikþyrnir, majestic white stag fawn, branching antlers with little water droplets dripping from the tips, soft blue spots, glowing silver antlers, flowing waterfall streams from the antlers, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 古林博斯帝 `gullinbursti` 

**靈卵** → `gullinbursti-egg.png`

```
shiny rounded egg, shining golden bristle-textured shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `gullinbursti-baby.png`

```
tiny baby Gullinbursti, cute golden boar piglet with glowing golden bristles, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `gullinbursti-adult.png`

```
chibi Gullinbursti, cute golden boar piglet with glowing golden bristles, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `gullinbursti-guardian.png`

```
chibi mythical Gullinbursti, cute golden boar piglet with glowing golden bristles, golden bristles lighting the night, Viking gold harness, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 芙蕾雅的貓 `freyjacats` 

**靈卵** → `freyjacats-egg.png`

```
shiny rounded egg, fluffy cream shell with two paw prints, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `freyjacats-baby.png`

```
tiny baby Freyja's two fluffy forest cats as one character, one grey-blue and one cream, lynx-tufted ears, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `freyjacats-adult.png`

```
chibi Freyja's two fluffy forest cats as one character, one grey-blue and one cream, lynx-tufted ears, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `freyjacats-guardian.png`

```
chibi mythical Freyja's two fluffy forest cats as one character, one grey-blue and one cream, lynx-tufted ears, Freyja's golden chariot harness, amber and gold sparkles, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 奧德姆拉 `audhumla` 

**靈卵** → `audhumla-egg.png`

```
shiny rounded egg, icy white shell with pale blue spots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `audhumla-baby.png`

```
tiny baby Auðumbla, the primordial cow as a cute calf, white with pale blue patches, licking a block of salt ice, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `audhumla-adult.png`

```
chibi Auðumbla, the primordial cow as a cute calf, white with pale blue patches, licking a block of salt ice, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `audhumla-guardian.png`

```
chibi mythical Auðumbla, the primordial cow as a cute calf, white with pale blue patches, licking a block of salt ice, glacier ice and milky rivers of light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 維德佛尼爾 `vidofnir` 

**靈卵** → `vidofnir-egg.png`

```
shiny rounded egg, golden shell with a branch pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `vidofnir-baby.png`

```
tiny baby Víðópnir, golden rooster chick on the world tree, gleaming gold feathers, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `vidofnir-adult.png`

```
chibi Víðópnir, golden rooster chick on the world tree, gleaming gold feathers, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `vidofnir-guardian.png`

```
chibi mythical Víðópnir, golden rooster chick on the world tree, gleaming gold feathers, radiant golden feathers lighting the sky, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 古生物

### 暴龍 `trex` 

**靈卵** → `trex-egg.png`

```
shiny rounded egg, orange shell with a dinosaur footprint, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `trex-baby.png`

```
tiny baby baby Tyrannosaurus rex, orange-red with darker stripes, cream belly, tiny arms, big head, toothy happy grin, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `trex-adult.png`

```
chibi baby Tyrannosaurus rex, orange-red with darker stripes, cream belly, tiny arms, big head, toothy happy grin, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `trex-guardian.png`

```
chibi mythical baby Tyrannosaurus rex, orange-red with darker stripes, cream belly, tiny arms, big head, toothy happy grin, gold armored plates, volcanic fire and roaring shockwave, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 三角龍 `triceratops` 

**靈卵** → `triceratops-egg.png`

```
shiny rounded egg, sky-blue shell with frill-shaped crest, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `triceratops-baby.png`

```
tiny baby baby Triceratops, sky-blue skin, cream frill with pink spots, three short horns, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `triceratops-adult.png`

```
chibi baby Triceratops, sky-blue skin, cream frill with pink spots, three short horns, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `triceratops-guardian.png`

```
chibi mythical baby Triceratops, sky-blue skin, cream frill with pink spots, three short horns, gold-rimmed frill, ground-shaking dust and crystal shards, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 劍龍 `stegosaurus` 

**靈卵** → `stegosaurus-egg.png`

```
shiny rounded egg, lavender shell with plate-ridge pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `stegosaurus-baby.png`

```
tiny baby baby Stegosaurus, lavender-purple skin, rows of pink and orange back plates, spiky tail, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `stegosaurus-adult.png`

```
chibi baby Stegosaurus, lavender-purple skin, rows of pink and orange back plates, spiky tail, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `stegosaurus-guardian.png`

```
chibi mythical baby Stegosaurus, lavender-purple skin, rows of pink and orange back plates, spiky tail, glowing back plates, gold tail spikes, energy pulse, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 無齒翼龍 `pteranodon` 

**靈卵** → `pteranodon-egg.png`

```
shiny rounded egg, coral shell with a wing outline, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `pteranodon-baby.png`

```
tiny baby baby Pteranodon, coral-orange wings, long head crest, pale yellow belly, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `pteranodon-adult.png`

```
chibi baby Pteranodon, coral-orange wings, long head crest, pale yellow belly, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `pteranodon-guardian.png`

```
chibi mythical baby Pteranodon, coral-orange wings, long head crest, pale yellow belly, gold crest ornament, sky wind streaks and clouds, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 甲龍 `ankylosaurus` 

**靈卵** → `ankylosaurus-egg.png`

```
shiny rounded egg, sandy shell with armor stud pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `ankylosaurus-baby.png`

```
tiny baby baby Ankylosaurus, sandy-brown armored back with round studs, club tail, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `ankylosaurus-adult.png`

```
chibi baby Ankylosaurus, sandy-brown armored back with round studs, club tail, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `ankylosaurus-guardian.png`

```
chibi mythical baby Ankylosaurus, sandy-brown armored back with round studs, club tail, gold armor shell, mighty tail club with rock shockwave, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 長毛象 `mammoth` 

**靈卵** → `mammoth-egg.png`

```
shiny rounded egg, brown shaggy-textured shell with ice frost, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `mammoth-baby.png`

```
tiny baby baby woolly mammoth, shaggy reddish-brown fur, small curled ivory tusks, fluffy ears, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `mammoth-adult.png`

```
chibi baby woolly mammoth, shaggy reddish-brown fur, small curled ivory tusks, fluffy ears, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `mammoth-guardian.png`

```
chibi mythical baby woolly mammoth, shaggy reddish-brown fur, small curled ivory tusks, fluffy ears, gold tusk caps, ice-age snowstorm and frost crystals, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 劍齒虎 `smilodon` 

**靈卵** → `smilodon-egg.png`

```
shiny rounded egg, tawny shell with two fang marks, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `smilodon-baby.png`

```
tiny baby baby Smilodon, tawny fur, two long cute saber teeth, short tail, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `smilodon-adult.png`

```
chibi baby Smilodon, tawny fur, two long cute saber teeth, short tail, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `smilodon-guardian.png`

```
chibi mythical baby Smilodon, tawny fur, two long cute saber teeth, short tail, gold collar, amber ice-age energy, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 菊石 `ammonite` 

**靈卵** → `ammonite-egg.png`

```
shiny rounded egg, pearl spiral-patterned shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `ammonite-baby.png`

```
tiny baby cute ammonite, spiral shell in pearly pink and gold, little squid face with tentacles peeking out, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `ammonite-adult.png`

```
chibi cute ammonite, spiral shell in pearly pink and gold, little squid face with tentacles peeking out, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `ammonite-guardian.png`

```
chibi mythical cute ammonite, spiral shell in pearly pink and gold, little squid face with tentacles peeking out, glowing golden spiral, ancient sea bubbles, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 腕龍 `brachiosaurus` 

**靈卵** → `brachiosaurus-egg.png`

```
shiny rounded egg, sky-blue shell with long-neck silhouette, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `brachiosaurus-baby.png`

```
tiny baby baby Brachiosaurus, long neck, soft sky-blue skin with cream spots, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `brachiosaurus-adult.png`

```
chibi baby Brachiosaurus, long neck, soft sky-blue skin with cream spots, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `brachiosaurus-guardian.png`

```
chibi mythical baby Brachiosaurus, long neck, soft sky-blue skin with cream spots, towering cloud-high neck, gold armor bands, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 迅猛龍 `velociraptor` 

**靈卵** → `velociraptor-egg.png`

```
shiny rounded egg, orange shell with claw-scratch marks, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `velociraptor-baby.png`

```
tiny baby baby Velociraptor with fluffy feathers, orange and cream plumage, sickle claw, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `velociraptor-adult.png`

```
chibi baby Velociraptor with fluffy feathers, orange and cream plumage, sickle claw, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `velociraptor-guardian.png`

```
chibi mythical baby Velociraptor with fluffy feathers, orange and cream plumage, sickle claw, speed lines and gold feather armor, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 巨齒鯊 `megalodon` 

**靈卵** → `megalodon-egg.png`

```
shiny rounded egg, steel-blue shell with a shark-tooth mark, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `megalodon-baby.png`

```
tiny baby baby Megalodon, round chubby shark, steel-blue body, white belly, big toothy grin, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `megalodon-adult.png`

```
chibi baby Megalodon, round chubby shark, steel-blue body, white belly, big toothy grin, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `megalodon-guardian.png`

```
chibi mythical baby Megalodon, round chubby shark, steel-blue body, white belly, big toothy grin, giant ocean wave, gold fin armor, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 渡渡鳥 `dodo` 

**靈卵** → `dodo-egg.png`

```
shiny rounded egg, grey-blue shell with a dodo footprint, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `dodo-baby.png`

```
tiny baby dodo, round grey-blue bird, big hooked yellow beak, tiny wings, curly tail feathers, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `dodo-adult.png`

```
chibi dodo, round grey-blue bird, big hooked yellow beak, tiny wings, curly tail feathers, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `dodo-guardian.png`

```
chibi mythical dodo, round grey-blue bird, big hooked yellow beak, tiny wings, curly tail feathers, island sunrise and golden feather crown, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 元素精靈

### 火精靈 `salamander` 

**靈卵** → `salamander-egg.png`

```
shiny rounded egg, red-orange shell with a flame crest, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `salamander-baby.png`

```
tiny baby fire spirit salamander, orange-red lizard, flame-shaped mane and tail tip, warm yellow eyes, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `salamander-adult.png`

```
chibi fire spirit salamander, orange-red lizard, flame-shaped mane and tail tip, warm yellow eyes, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `salamander-guardian.png`

```
chibi mythical fire spirit salamander, orange-red lizard, flame-shaped mane and tail tip, warm yellow eyes, blazing fire crown, swirling flame ring, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 水精靈 `undine` 

**靈卵** → `undine-egg.png`

```
shiny rounded egg, clear blue water-drop shaped shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `undine-baby.png`

```
tiny baby water spirit, translucent blue water-jelly seal pup, fin ears, bubbles inside its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `undine-adult.png`

```
chibi water spirit, translucent blue water-jelly seal pup, fin ears, bubbles inside its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `undine-guardian.png`

```
chibi mythical water spirit, translucent blue water-jelly seal pup, fin ears, bubbles inside its body, pearl tiara, spiraling water streams, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 風精靈 `sylph` 

**靈卵** → `sylph-egg.png`

```
shiny rounded egg, white shell with sky-blue swirl, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `sylph-baby.png`

```
tiny baby wind spirit, fluffy white flying ferret, long cloud-like tail, sky-blue swirl markings, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `sylph-adult.png`

```
chibi wind spirit, fluffy white flying ferret, long cloud-like tail, sky-blue swirl markings, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `sylph-guardian.png`

```
chibi mythical wind spirit, fluffy white flying ferret, long cloud-like tail, sky-blue swirl markings, feather-wing cape, whirlwind and floating feathers, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 土精靈 `gnome` 

**靈卵** → `gnome-egg.png`

```
shiny rounded egg, brown stone shell with amber crystal, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `gnome-baby.png`

```
tiny baby earth spirit, small round rock armadillo, warm brown stone shell, glowing amber crystals on its back, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `gnome-adult.png`

```
chibi earth spirit, small round rock armadillo, warm brown stone shell, glowing amber crystals on its back, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `gnome-guardian.png`

```
chibi mythical earth spirit, small round rock armadillo, warm brown stone shell, glowing amber crystals on its back, gold rock armor, rising crystal pillars, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 雷精靈 `raiju` 

**靈卵** → `raiju-egg.png`

```
shiny rounded egg, yellow shell with purple lightning cracks, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `raiju-baby.png`

```
tiny baby thunder spirit, yellow-and-purple electric wolf pup, lightning-bolt tail, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `raiju-adult.png`

```
chibi thunder spirit, yellow-and-purple electric wolf pup, lightning-bolt tail, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `raiju-guardian.png`

```
chibi mythical thunder spirit, yellow-and-purple electric wolf pup, lightning-bolt tail, crackling lightning mane, thunder clouds, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 冰精靈 `frost` 

**靈卵** → `frost-egg.png`

```
shiny rounded egg, icy translucent shell with snowflake pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `frost-baby.png`

```
tiny baby ice spirit, snow-white arctic fox, ice crystal antlers, pale blue eyes, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `frost-adult.png`

```
chibi ice spirit, snow-white arctic fox, ice crystal antlers, pale blue eyes, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `frost-guardian.png`

```
chibi mythical ice spirit, snow-white arctic fox, ice crystal antlers, pale blue eyes, ice crystal crown, snowstorm and glittering frost, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 光精靈 `lumen` 

**靈卵** → `lumen-egg.png`

```
shiny rounded egg, glowing white-gold shell with a sun mark, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `lumen-baby.png`

```
tiny baby light spirit, fluffy golden-white owl chick, small halo above the head, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `lumen-adult.png`

```
chibi light spirit, fluffy golden-white owl chick, small halo above the head, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `lumen-guardian.png`

```
chibi mythical light spirit, fluffy golden-white owl chick, small halo above the head, radiant halo wings, beams of holy light, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 闇精靈 `umbra` 

**靈卵** → `umbra-egg.png`

```
shiny rounded egg, matte purple-black shell with a crescent moon, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `umbra-baby.png`

```
tiny baby dark spirit, sleek purple-black shadow cat, crescent moon marks, violet eyes, friendly, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `umbra-adult.png`

```
chibi dark spirit, sleek purple-black shadow cat, crescent moon marks, violet eyes, friendly, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `umbra-guardian.png`

```
chibi mythical dark spirit, sleek purple-black shadow cat, crescent moon marks, violet eyes, friendly, shadow cape, floating violet moons and stars, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 鋼精靈 `steel` 

**靈卵** → `steel-egg.png`

```
shiny rounded egg, silver metallic shell with gear pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `steel-baby.png`

```
tiny baby steel spirit, silver metallic hedgehog with shiny metal quills, gear-shaped pupils, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `steel-adult.png`

```
chibi steel spirit, silver metallic hedgehog with shiny metal quills, gear-shaped pupils, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `steel-guardian.png`

```
chibi mythical steel spirit, silver metallic hedgehog with shiny metal quills, gear-shaped pupils, steel armor, spinning gears and metal sparks, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 星精靈 `cosmo` 

**靈卵** → `cosmo-egg.png`

```
shiny rounded egg, galaxy shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `cosmo-baby.png`

```
tiny baby star spirit, baby whale floating in the air, dark navy body full of galaxies and stars, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `cosmo-adult.png`

```
chibi star spirit, baby whale floating in the air, dark navy body full of galaxies and stars, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `cosmo-guardian.png`

```
chibi mythical star spirit, baby whale floating in the air, dark navy body full of galaxies and stars, swirling galaxy and shooting stars, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 夢精靈 `dream` 

**靈卵** → `dream-egg.png`

```
shiny rounded egg, pastel cloud-patterned shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `dream-baby.png`

```
tiny baby dream spirit, pastel pink-and-lilac baby tapir (baku), sleepy eyes, floating on a small cloud, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `dream-adult.png`

```
chibi dream spirit, pastel pink-and-lilac baby tapir (baku), sleepy eyes, floating on a small cloud, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `dream-guardian.png`

```
chibi mythical dream spirit, pastel pink-and-lilac baby tapir (baku), sleepy eyes, floating on a small cloud, floating dream bubbles and moon, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 毒精靈 `venom` 

**靈卵** → `venom-egg.png`

```
shiny rounded egg, violet shell with blue spots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `venom-baby.png`

```
tiny baby poison spirit, cute violet poison dart frog with bright blue spots, friendly, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `venom-adult.png`

```
chibi poison spirit, cute violet poison dart frog with bright blue spots, friendly, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `venom-guardian.png`

```
chibi mythical poison spirit, cute violet poison dart frog with bright blue spots, friendly, bubbling violet potion mist, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 星座守護獸

### 牡羊座 `aries` 

**靈卵** → `aries-egg.png`

```
shiny rounded egg, navy shell with the Aries constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `aries-baby.png`

```
tiny baby Aries lamb, fluffy cream wool, golden curly horns, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `aries-adult.png`

```
chibi Aries lamb, fluffy cream wool, golden curly horns, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `aries-guardian.png`

```
chibi mythical Aries lamb, fluffy cream wool, golden curly horns, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, gold ram-horn spirals, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 金牛座 `taurus` 

**靈卵** → `taurus-egg.png`

```
shiny rounded egg, navy shell with the Taurus constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `taurus-baby.png`

```
tiny baby Taurus calf, soft white-and-lilac coat, small gold horns, flower-shaped nose ring of stars, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `taurus-adult.png`

```
chibi Taurus calf, soft white-and-lilac coat, small gold horns, flower-shaped nose ring of stars, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `taurus-guardian.png`

```
chibi mythical Taurus calf, soft white-and-lilac coat, small gold horns, flower-shaped nose ring of stars, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, a gold bull-horn crown, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 雙子座 `gemini` 

**靈卵** → `gemini-egg.png`

```
shiny rounded egg, navy shell with the Gemini constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `gemini-baby.png`

```
tiny baby Gemini twin kittens hugging as one character, one silver-white and one gold, mirrored poses, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `gemini-adult.png`

```
chibi Gemini twin kittens hugging as one character, one silver-white and one gold, mirrored poses, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `gemini-guardian.png`

```
chibi mythical Gemini twin kittens hugging as one character, one silver-white and one gold, mirrored poses, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, twin star halos, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 巨蟹座 `cancer` 

**靈卵** → `cancer-egg.png`

```
shiny rounded egg, navy shell with the Cancer constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `cancer-baby.png`

```
tiny baby Cancer crab, pearly coral-pink shell, big round eyes on stalks, small claws, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `cancer-adult.png`

```
chibi Cancer crab, pearly coral-pink shell, big round eyes on stalks, small claws, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `cancer-guardian.png`

```
chibi mythical Cancer crab, pearly coral-pink shell, big round eyes on stalks, small claws, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, a silver moon-shell armor, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 獅子座 `leo` 

**靈卵** → `leo-egg.png`

```
shiny rounded egg, navy shell with the Leo constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `leo-baby.png`

```
tiny baby Leo lion cub, golden fur, fluffy sun-like mane, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `leo-adult.png`

```
chibi Leo lion cub, golden fur, fluffy sun-like mane, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `leo-guardian.png`

```
chibi mythical Leo lion cub, golden fur, fluffy sun-like mane, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, a radiant sun-gold mane crown, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 處女座 `virgo` 

**靈卵** → `virgo-egg.png`

```
shiny rounded egg, navy shell with the Virgo constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `virgo-baby.png`

```
tiny baby Virgo white dove, soft white feathers, a little crown of golden wheat, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `virgo-adult.png`

```
chibi Virgo white dove, soft white feathers, a little crown of golden wheat, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `virgo-guardian.png`

```
chibi mythical Virgo white dove, soft white feathers, a little crown of golden wheat, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, golden wheat-ear wings, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 天秤座 `libra` 

**靈卵** → `libra-egg.png`

```
shiny rounded egg, navy shell with the Libra constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `libra-baby.png`

```
tiny baby Libra snowy owl, round fluffy white body, a tiny golden balance-scale pendant, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `libra-adult.png`

```
chibi Libra snowy owl, round fluffy white body, a tiny golden balance-scale pendant, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `libra-guardian.png`

```
chibi mythical Libra snowy owl, round fluffy white body, a tiny golden balance-scale pendant, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, floating golden balance scales, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 天蠍座 `scorpio` 

**靈卵** → `scorpio-egg.png`

```
shiny rounded egg, navy shell with the Scorpio constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `scorpio-baby.png`

```
tiny baby Scorpio as a cute round scorpion, glossy deep-violet shell, heart-shaped tail tip, friendly, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `scorpio-adult.png`

```
chibi Scorpio as a cute round scorpion, glossy deep-violet shell, heart-shaped tail tip, friendly, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `scorpio-guardian.png`

```
chibi mythical Scorpio as a cute round scorpion, glossy deep-violet shell, heart-shaped tail tip, friendly, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, a ruby star heart and violet star trail, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 射手座 `sagittarius` 

**靈卵** → `sagittarius-egg.png`

```
shiny rounded egg, navy shell with the Sagittarius constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `sagittarius-baby.png`

```
tiny baby Sagittarius foal, chestnut pony with a tiny star bow and arrow quiver on its back, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `sagittarius-adult.png`

```
chibi Sagittarius foal, chestnut pony with a tiny star bow and arrow quiver on its back, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `sagittarius-guardian.png`

```
chibi mythical Sagittarius foal, chestnut pony with a tiny star bow and arrow quiver on its back, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, a gold star bow shooting a comet arrow, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 摩羯座 `capricorn` 

**靈卵** → `capricorn-egg.png`

```
shiny rounded egg, navy shell with the Capricorn constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `capricorn-baby.png`

```
tiny baby Capricorn sea-goat, goat front with small curled horns and a curled fish tail, steel-blue and silver, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `capricorn-adult.png`

```
chibi Capricorn sea-goat, goat front with small curled horns and a curled fish tail, steel-blue and silver, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `capricorn-guardian.png`

```
chibi mythical Capricorn sea-goat, goat front with small curled horns and a curled fish tail, steel-blue and silver, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, a sea-foam and starlight crown, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 水瓶座 `aquarius` 

**靈卵** → `aquarius-egg.png`

```
shiny rounded egg, navy shell with the Aquarius constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `aquarius-baby.png`

```
tiny baby Aquarius sea otter, holding a small starry water jar pouring sparkling water, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `aquarius-adult.png`

```
chibi Aquarius sea otter, holding a small starry water jar pouring sparkling water, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `aquarius-guardian.png`

```
chibi mythical Aquarius sea otter, holding a small starry water jar pouring sparkling water, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, a flowing starry water stream circle, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 雙魚座 `pisces` 

**靈卵** → `pisces-egg.png`

```
shiny rounded egg, navy shell with the Pisces constellation in gold dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `pisces-baby.png`

```
tiny baby Pisces two little koi-like fish, one coral-pink one sky-blue, linked by a ribbon of stars, as one character, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `pisces-adult.png`

```
chibi Pisces two little koi-like fish, one coral-pink one sky-blue, linked by a ribbon of stars, as one character, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `pisces-guardian.png`

```
chibi mythical Pisces two little koi-like fish, one coral-pink one sky-blue, linked by a ribbon of stars, as one character, dreamy starry-night palette of navy, violet and gold, tiny gold constellation stars dotted on its body, two swirling starry water rings, zodiac constellation circle glowing behind, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 花之精靈

### 櫻花兔 `blossom` 

**靈卵** → `blossom-egg.png`

```
shiny rounded egg, pale pink shell with cherry blossom petals, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `blossom-baby.png`

```
tiny baby cherry blossom bunny, white fur with pale pink ears, a crown of pink cherry blossoms, petals on its tail, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `blossom-adult.png`

```
chibi cherry blossom bunny, white fur with pale pink ears, a crown of pink cherry blossoms, petals on its tail, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `blossom-guardian.png`

```
chibi mythical cherry blossom bunny, white fur with pale pink ears, a crown of pink cherry blossoms, petals on its tail, no leaves, pink cherry blossom storm, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 桔梗貓 `bellflower` 

**靈卵** → `bellflower-egg.png`

```
shiny rounded egg, lilac shell with a star-shaped bellflower, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `bellflower-baby.png`

```
tiny baby bellflower kitten, lilac-blue fur, star-shaped violet-blue bellflowers as ear decorations, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `bellflower-adult.png`

```
chibi bellflower kitten, lilac-blue fur, star-shaped violet-blue bellflowers as ear decorations, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `bellflower-guardian.png`

```
chibi mythical bellflower kitten, lilac-blue fur, star-shaped violet-blue bellflowers as ear decorations, no leaves, floating bellflower lanterns, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 向日葵倉鼠 `sunflower` 

**靈卵** → `sunflower-egg.png`

```
shiny rounded egg, yellow shell with sunflower petal pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `sunflower-baby.png`

```
tiny baby sunflower hamster, golden-orange fur, a sunflower blossom on its head, round cheeks full of seeds, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `sunflower-adult.png`

```
chibi sunflower hamster, golden-orange fur, a sunflower blossom on its head, round cheeks full of seeds, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `sunflower-guardian.png`

```
chibi mythical sunflower hamster, golden-orange fur, a sunflower blossom on its head, round cheeks full of seeds, no leaves, giant sunflower halo and warm sunshine, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 薰衣草羊 `lavender` 

**靈卵** → `lavender-egg.png`

```
shiny rounded egg, pale purple shell with lavender sprig pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `lavender-baby.png`

```
tiny baby lavender lamb, fluffy pale purple wool, sprigs of lavender flowers tucked in the wool, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `lavender-adult.png`

```
chibi lavender lamb, fluffy pale purple wool, sprigs of lavender flowers tucked in the wool, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `lavender-guardian.png`

```
chibi mythical lavender lamb, fluffy pale purple wool, sprigs of lavender flowers tucked in the wool, no leaves, drifting lavender petals and soft purple mist, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 玫瑰狐 `rose` 

**靈卵** → `rose-egg.png`

```
shiny rounded egg, soft pink shell with a rose spiral, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `rose-baby.png`

```
tiny baby rose fox, soft pastel pink fur, a pink rose behind one ear, tail tip like rose petals, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `rose-adult.png`

```
chibi rose fox, soft pastel pink fur, a pink rose behind one ear, tail tip like rose petals, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `rose-guardian.png`

```
chibi mythical rose fox, soft pastel pink fur, a pink rose behind one ear, tail tip like rose petals, no leaves, swirling rose petals and a rose-gold tiara, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 睡蓮鴨 `lotus` 

**靈卵** → `lotus-egg.png`

```
shiny rounded egg, pale pink lotus-bud shaped egg, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `lotus-baby.png`

```
tiny baby lotus duckling, white fluffy duckling sitting inside a pale pink lotus flower, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `lotus-adult.png`

```
chibi lotus duckling, white fluffy duckling sitting inside a pale pink lotus flower, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `lotus-guardian.png`

```
chibi mythical lotus duckling, white fluffy duckling sitting inside a pale pink lotus flower, no leaves, blooming lotus throne on rippling water, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 繡球蝸牛 `hydrangea` 

**靈卵** → `hydrangea-egg.png`

```
shiny rounded egg, blue-lilac shell like a hydrangea ball, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `hydrangea-baby.png`

```
tiny baby hydrangea snail, cute snail whose shell is a ball of blue and lilac hydrangea flowers, raindrops, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `hydrangea-adult.png`

```
chibi hydrangea snail, cute snail whose shell is a ball of blue and lilac hydrangea flowers, raindrops, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `hydrangea-guardian.png`

```
chibi mythical hydrangea snail, cute snail whose shell is a ball of blue and lilac hydrangea flowers, raindrops, no leaves, gentle rain sparkles and a rainbow, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 梅花鶴 `plum` 

**靈卵** → `plum-egg.png`

```
shiny rounded egg, white shell with red plum blossom pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `plum-baby.png`

```
tiny baby plum blossom crane chick, white feathers, red crown, a sprig of red-and-white plum blossoms, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `plum-adult.png`

```
chibi plum blossom crane chick, white feathers, red crown, a sprig of red-and-white plum blossoms, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `plum-guardian.png`

```
chibi mythical plum blossom crane chick, white feathers, red crown, a sprig of red-and-white plum blossoms, no leaves, plum blossoms and falling snowflakes, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 鬱金香刺蝟 `tulip` 

**靈卵** → `tulip-egg.png`

```
shiny rounded egg, pink shell with tulip petals, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `tulip-baby.png`

```
tiny baby tulip hedgehog, soft pink spines shaped like tulip petals, a red tulip on its back, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `tulip-adult.png`

```
chibi tulip hedgehog, soft pink spines shaped like tulip petals, a red tulip on its back, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `tulip-guardian.png`

```
chibi mythical tulip hedgehog, soft pink spines shaped like tulip petals, a red tulip on its back, no leaves, tulip field of red pink and yellow, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 百合天鵝 `lily` 

**靈卵** → `lily-egg.png`

```
shiny rounded egg, white shell with lily petal pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `lily-baby.png`

```
tiny baby lily cygnet, white fluffy baby swan with a white lily on its head, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `lily-adult.png`

```
chibi lily cygnet, white fluffy baby swan with a white lily on its head, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `lily-guardian.png`

```
chibi mythical lily cygnet, white fluffy baby swan with a white lily on its head, no leaves, lily blossoms and a glowing lake, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 蒲公英小雞 `dandelion` 

**靈卵** → `dandelion-egg.png`

```
shiny rounded egg, yellow shell with dandelion seed puffs, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `dandelion-baby.png`

```
tiny baby dandelion chick, round yellow chick with a fluffy white dandelion-seed puff on its head, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `dandelion-adult.png`

```
chibi dandelion chick, round yellow chick with a fluffy white dandelion-seed puff on its head, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `dandelion-guardian.png`

```
chibi mythical dandelion chick, round yellow chick with a fluffy white dandelion-seed puff on its head, no leaves, dandelion seeds floating in the wind, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 牽牛花蜂鳥 `morningglory` 

**靈卵** → `morningglory-egg.png`

```
shiny rounded egg, blue-violet shell with morning glory pattern, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `morningglory-baby.png`

```
tiny baby morning glory hummingbird, violet and blue feathers (no green), a blue-violet morning glory flower hat, no leaves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `morningglory-adult.png`

```
chibi morning glory hummingbird, violet and blue feathers (no green), a blue-violet morning glory flower hat, no leaves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `morningglory-guardian.png`

```
chibi mythical morning glory hummingbird, violet and blue feathers (no green), a blue-violet morning glory flower hat, no leaves, morning glory blooms and dawn light, golden flower ornaments, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 甜點精靈

### 馬卡龍兔 `macaron` 

**靈卵** → `macaron-egg.png`

```
shiny rounded egg, pastel pink macaron-textured shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `macaron-baby.png`

```
tiny baby macaron bunny, pastel pink and lavender body like stacked macarons, cream filling stripe, tiny bow, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `macaron-adult.png`

```
chibi macaron bunny, pastel pink and lavender body like stacked macarons, cream filling stripe, tiny bow, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `macaron-guardian.png`

```
chibi mythical macaron bunny, pastel pink and lavender body like stacked macarons, cream filling stripe, tiny bow, floating rainbow macarons and sugar sparkles, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 草莓蛋糕貓 `shortcake` 

**靈卵** → `shortcake-egg.png`

```
shiny rounded egg, cream shell with strawberry slices, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `shortcake-baby.png`

```
tiny baby strawberry shortcake kitten, cream-white fur like whipped cream, a strawberry on its head, pink sponge-cake stripes, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `shortcake-adult.png`

```
chibi strawberry shortcake kitten, cream-white fur like whipped cream, a strawberry on its head, pink sponge-cake stripes, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `shortcake-guardian.png`

```
chibi mythical strawberry shortcake kitten, cream-white fur like whipped cream, a strawberry on its head, pink sponge-cake stripes, a giant strawberry crown and whipped-cream swirls, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 布丁熊 `pudding` 

**靈卵** → `pudding-egg.png`

```
shiny rounded egg, golden shell with caramel drips, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `pudding-baby.png`

```
tiny baby custard pudding bear cub, wobbly golden-yellow body, caramel-brown top like caramel sauce, a cherry on its head, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `pudding-adult.png`

```
chibi custard pudding bear cub, wobbly golden-yellow body, caramel-brown top like caramel sauce, a cherry on its head, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `pudding-guardian.png`

```
chibi mythical custard pudding bear cub, wobbly golden-yellow body, caramel-brown top like caramel sauce, a cherry on its head, caramel waterfall and a cherry crown, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 棉花糖羊 `marshmallow` 

**靈卵** → `marshmallow-egg.png`

```
shiny rounded egg, puffy white shell like a marshmallow, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `marshmallow-baby.png`

```
tiny baby marshmallow lamb, puffy soft pink-and-white marshmallow wool, toasted light-brown hooves, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `marshmallow-adult.png`

```
chibi marshmallow lamb, puffy soft pink-and-white marshmallow wool, toasted light-brown hooves, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `marshmallow-guardian.png`

```
chibi mythical marshmallow lamb, puffy soft pink-and-white marshmallow wool, toasted light-brown hooves, floating marshmallow clouds and pastel stars, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 甜甜圈狐 `donut` 

**靈卵** → `donut-egg.png`

```
shiny rounded egg, pink frosted shell with rainbow sprinkles, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `donut-baby.png`

```
tiny baby donut fox, golden fur, a pink-frosted donut ring as a collar with rainbow sprinkles, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `donut-adult.png`

```
chibi donut fox, golden fur, a pink-frosted donut ring as a collar with rainbow sprinkles, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `donut-guardian.png`

```
chibi mythical donut fox, golden fur, a pink-frosted donut ring as a collar with rainbow sprinkles, orbiting donuts and sprinkle confetti, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 冰淇淋鹿 `icecream` 

**靈卵** → `icecream-egg.png`

```
shiny rounded egg, waffle-cone patterned shell with a scoop on top, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `icecream-baby.png`

```
tiny baby ice cream fawn, pastel strawberry-and-vanilla fur, waffle-cone pattern on its legs, antlers like ice cream scoops, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `icecream-adult.png`

```
chibi ice cream fawn, pastel strawberry-and-vanilla fur, waffle-cone pattern on its legs, antlers like ice cream scoops, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `icecream-guardian.png`

```
chibi mythical ice cream fawn, pastel strawberry-and-vanilla fur, waffle-cone pattern on its legs, antlers like ice cream scoops, swirling soft-serve and sparkly sugar crystals, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 巧克力松鼠 `chocolate` 

**靈卵** → `chocolate-egg.png`

```
shiny rounded egg, chocolate-brown shell with a chocolate bar grid, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `chocolate-baby.png`

```
tiny baby chocolate squirrel, cocoa-brown fur, white-chocolate belly, tail like a chocolate swirl, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `chocolate-adult.png`

```
chibi chocolate squirrel, cocoa-brown fur, white-chocolate belly, tail like a chocolate swirl, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `chocolate-guardian.png`

```
chibi mythical chocolate squirrel, cocoa-brown fur, white-chocolate belly, tail like a chocolate swirl, melting chocolate river and golden cocoa beans, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 珍珠奶茶企鵝 `bobatea` 

**靈卵** → `bobatea-egg.png`

```
shiny rounded egg, milk-tea brown shell with black pearl dots, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `bobatea-baby.png`

```
tiny baby bubble milk tea penguin, milk-tea brown body, cream belly, black tapioca pearl buttons, little straw hat, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `bobatea-adult.png`

```
chibi bubble milk tea penguin, milk-tea brown body, cream belly, black tapioca pearl buttons, little straw hat, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `bobatea-guardian.png`

```
chibi mythical bubble milk tea penguin, milk-tea brown body, cream belly, black tapioca pearl buttons, little straw hat, floating tapioca pearls and a giant boba cup throne, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 杯子蛋糕小狗 `cupcake` 

**靈卵** → `cupcake-egg.png`

```
shiny rounded egg, cupcake-liner shell with frosting top, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `cupcake-baby.png`

```
tiny baby cupcake puppy, cream fur, pastel pink frosting swirl on its head, cupcake-liner pattern on its body, sprinkles, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `cupcake-adult.png`

```
chibi cupcake puppy, cream fur, pastel pink frosting swirl on its head, cupcake-liner pattern on its body, sprinkles, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `cupcake-guardian.png`

```
chibi mythical cupcake puppy, cream fur, pastel pink frosting swirl on its head, cupcake-liner pattern on its body, sprinkles, giant frosting swirl and sprinkles rain, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 鯛魚燒 `taiyaki` 

**靈卵** → `taiyaki-egg.png`

```
shiny rounded egg, golden-brown fish waffle-textured shell, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `taiyaki-baby.png`

```
tiny baby taiyaki fish, golden-brown fish-shaped waffle character with red bean filling peeking out, cute face, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `taiyaki-adult.png`

```
chibi taiyaki fish, golden-brown fish-shaped waffle character with red bean filling peeking out, cute face, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `taiyaki-guardian.png`

```
chibi mythical taiyaki fish, golden-brown fish-shaped waffle character with red bean filling peeking out, cute face, floating taiyaki and warm steam, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 草莓大福倉鼠 `daifuku` 

**靈卵** → `daifuku-egg.png`

```
shiny rounded egg, white mochi shell with a strawberry, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `daifuku-baby.png`

```
tiny baby strawberry daifuku hamster, soft white mochi-like body, a strawberry on its head, red bean pattern, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `daifuku-adult.png`

```
chibi strawberry daifuku hamster, soft white mochi-like body, a strawberry on its head, red bean pattern, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `daifuku-guardian.png`

```
chibi mythical strawberry daifuku hamster, soft white mochi-like body, a strawberry on its head, red bean pattern, strawberry crown and soft mochi clouds, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

### 刨冰北極熊 `kakigori` 

**靈卵** → `kakigori-egg.png`

```
shiny rounded egg, shaved ice shell with pink and blue syrup, cute kawaii decorative egg, NO face NO eyes NO mouth NO expression, glossy shiny smooth surface with species-pattern markings, soft pastel gradient colors, rounded bottom, tiny sparkle highlight on top, clean white background, sticker art style, --no face eyes mouth smile creature --ar 1:1 --niji 6
```

**幼獸** → `kakigori-baby.png`

```
tiny baby shaved ice polar bear cub, fluffy white fur like shaved ice, strawberry syrup pink and blue syrup on its head, sitting, super cute chibi baby animal, oversized round head, tiny chubby body, stubby little limbs, huge sparkling round eyes, happy gentle smile, soft fluffy pastel-colored fur or feathers, simple cheerful pose, clean white background, kawaii sticker art style, --ar 1:1 --niji 6
```

**成獸** → `kakigori-adult.png`

```
chibi shaved ice polar bear cub, fluffy white fur like shaved ice, strawberry syrup pink and blue syrup on its head, standing proudly, cute chibi animal character design, big expressive shiny eyes, round friendly proportions, confident cheerful pose, vibrant clean flat colors with soft shading, clean white background, game mascot sticker style, --ar 1:1 --niji 6
```

**守護神獸** → `kakigori-guardian.png`

```
chibi mythical shaved ice polar bear cub, fluffy white fur like shaved ice, strawberry syrup pink and blue syrup on its head, snowflake ice crystals and summer sparkles, cute chibi legendary guardian spirit, big sparkling eyes, adorable expression despite epic power, colorful magical aura glowing around body, rainbow energy particles and star sparkles swirling, dramatic light beams shooting outward, floating sacred symbols and elemental effects, pokemon legendary style but chibi and cute, clean white background, --ar 1:1 --niji 6
```

---

## 加進系統要改的地方(給 Claude)

收到一系的圖之後:`assets/pets/` 放圖 → `js/01-constants.js` 的 `PET_SPECIES`、`STAGE_ICONS`
加上新物種 → 更新 `assets/pets/README.md` 的檔名表 → 學生選守護獸的畫面改成「先選系列再選物種」。
圖還沒上傳的物種會自動先用 emoji 顯示。
