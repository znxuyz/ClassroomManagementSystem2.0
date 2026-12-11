# 守護獸圖片

每一隻四張:`{物種代號}-{egg|baby|adult|guardian}.png`,512×512 透明底。
系統找不到圖會自動退回 emoji。

## 新圖怎麼放進來

**不用自己去背。** 原圖(Midjourney 1024×1024,白底或深藍底)上傳到 repo 的 `inbox/` 資料夾,跟 Claude 說一聲:

1. `python3 tools/clean-pet.py inbox/ -o assets/pets/` 去背、縮成 512、壓成 256 色(每張約 80KB)。
   - 需要:`pip install scipy`;有裝 `rembg[cpu]` 會用 AI 去背補救白色角色;有 `pngquant` 會壓縮。
   - 原圖畫了整片場景背景的,加 `--ai-only 檔名` 整張改用 AI 去背。
   - 去完一定要在淺色和深色兩種底上都看過(深色主題也會用到)。
2. `js/01-constants.js` 的 `PET_SPECIES` 加一行(`series` 指定系列)。
3. 原圖搬到 `art/pets/` 留存。

prompt 與檔名:[`docs/守護獸生成prompt.md`](../../docs/守護獸生成prompt.md)。

## 目前有的守護獸(44 隻)

**台灣特有種**:台灣黑熊 `bear`、石虎 `cat`、櫻花鉤吻鮭 `salmon`、帝雉 `pheasant`、台灣藍鵲 `magpie`、穿山甲 `pangolin`、山羌 `deer`、台灣獼猴 `macaque`、台灣雲豹 `leopard`、台灣長鬃山羊 `serow`、黑面琵鷺 `spoonbill`、台灣白海豚 `dolphin`

**中國神話**:麒麟 `qilin`、鳳凰 `fenghuang`、貔貅 `pixiu`、九尾狐 `ninetail`、白澤 `baize`、獬豸 `xiezhi`、年獸 `nian`、玄武 `xuanwu`、青龍 `qinglong`、白虎 `baihu`、朱雀 `zhuque`、鯤鵬 `kunpeng`

**希臘神話**:天馬 `pegasus`、雅典娜的貓頭鷹 `owl`、獅鷲 `griffin`、海馬駒 `hippocampus`、奇美拉 `chimera`、斯芬克斯 `sphinx`、厄律曼托斯野豬 `boar`、金羊 `goldenram`、涅墨亞獅 `nemean`、金角鹿 `hind`、銅羽鳥 `stymphalian`、赫拉的孔雀 `argus`

**歐美傳說**:獨角獸 `unicorn`、西方龍 `dragon`、克拉肯 `kraken`、鹿角兔 `jackalope`、尼斯水怪 `nessie`、卡邦克爾 `carbuncle`、大腳怪 `bigfoot`、雞蛇 `cockatrice`

