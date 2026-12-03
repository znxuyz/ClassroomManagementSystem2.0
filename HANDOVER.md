# 交接:接手這個專案要知道的事

> 給下一個聊天視窗。寫於 2026-12-02。

## 0. 請遵守的事

- **回覆一律用繁體中文,而且簡短**(老師要求,為了省 token)。
- 老師的話:「整個 github 專案都給你維護 你都直接推入更新就好」
  —— 直接 commit 並 push 到 `main`,不必每次問。
- 改畫面之前先讀 `ui-design` skill;改完照它最後的清單跑測試。
- 測試:`bash tests/run.sh`(50 套,約十幾分鐘)。**不要只跑單一套就說沒問題。**

## 1. 這是什麼

彰化某國小的班級經營系統「守護獸學園」,**正在上課用**:
五個班、約 143 位學生(601–605)。

- 純前端,沒有 build step。`index.html` 用 `<script>` 一支一支載。
- Firebase compat SDK(走 CDN),部署在 GitHub Pages:
  `znxuyz.github.io/ClassroomManagementSystem2.0/`
- repo 名字在 GitHub 上已改成 `ClassroomManagementSystem2.0`,
  但 session 裡掛的 remote 仍是 `znxuyz/class`(同一個,push 得上去)。

改任何東西都要記得:**這是正在跑的系統,不是玩具。**

## 1.5 最新:房間改成即時 3D(2026-12-02 晚上)

經過:先做了「照片版 + 五個站點」(9 公尺、450 張 Cycles 圖、算了 6 小時),
老師問「為何只能固定幾個點、轉視角是固定角度」—— 說明之後老師選了
**改成真的即時 3D,房間可以再大**。照片版與 Blender 的 room.py 都刪了。

- **three.js r147 的 `<script>` 版**,放在 `vendor/three/three.min.js`。
  **進房間才載**(`PetRoom.loadThree()`),老師端不多載 600KB。
  不用 ES module / 不載模型檔:file:// 下都會被擋。房間用程式蓋(`buildRoom`)。
- **房間 12 公尺**(`PetRoom.ROOM`,改一個數字就好),後牆三扇窗、
  太陽從窗戶照進來有影子、天花板五盞燈。換風格 = 改材質顏色(`LOOKS`)。
- **走路**:拖曳看四周、WASD/方向鍵走、**點一下地板 = 守護獸走過去、
  點兩下 = 自己走過去**(手機靠這個)。穿不過牆、書桌、家具、守護獸。
  走遠了守護獸會跟上來。
- **守護獸**是一張 Sprite(那 32 張插畫),在 3D 場景裡,家具擋得住牠。
  **file:// 下瀏覽器不准把圖片放進 WebGL**,所以雙擊打開時退到一張蓋在
  畫面上的 `<img>`(`.room-pet-dom`)。測試是 file:// 開的,所以:
  `tests/42` 測 file:// 那條、`tests/46` 用 `openApp(..., { http: true })` 測正式那條。
- **擺設**:拖曳搬、點一下轉 45 度(存在 `placed[].r`)。
- **renderer 只建一次**:學生端每次重畫都換掉 HTML,WebGL context 一個分頁
  只能開十幾個,所以 canvas 是搬到新容器裡,不是重開。
- **電腦熱區**:每一幀把 3D 螢幕投影到畫面上(`PetRoom.deskRect()`)。
- 舊筆電的坑:一幀可能好幾百毫秒 → 走路的 dt 上限 0.12 秒(不然變慢動作)、
  點兩下用 `e.timeStamp` 判斷(不然永遠點不成兩下)。
- **老師端預覽**有「全螢幕」。

**老師還沒看過即時 3D 版。** 最該注意的是舊筆電跑不跑得動。

## 2. 照片版房間(已被 1.5 取代,只剩歷史)

`52f9d21`、`c0f6d65` 那兩次是照片版。要找回:`git log -- tools/blender/room.py`。

## 3. 這一輪已經做完並推上去的

| commit | 做了什麼 |
|---|---|
| `bdabe9a` | 判題:學生按「檢查看看」時老師的設定被丟掉(剪刀石頭布那個卡關的 bug) |
| `b7f9706` | 左側直式選單 + 房間改成站在裡面環顧四周 + 移除 Blockly |
| `37cdc2e` | 文件與學生說明跟著改 |
| `1d47356` | 學習挑戰變成下拉、拿掉橫的第二排、修蜂巢戰紀那一頁的重疊 |

### 導覽(全站一條)

- 上面那條深色橫向分頁列、頁首,**都拿掉了**。班級姓名進左上角毛玻璃卡,
  重新整理／登出固定在右上角。
- 左邊一條直的選單,固定在資訊卡正下方,每一頁都一樣。
  第一顆:房間裡是「擺設」,其他頁是「回房間」。
- 其餘:**學習挑戰**(下拉:測驗／蜂巢戰紀／積木冒險)、作業(老師有開放才出現)、
  兌換、排行榜、說明。
- 內容區要留 `padding-left`(選單是 `position: fixed`,不佔位置)。
  **踩過兩次重疊**:`.student-main.is-war` 曾經把 padding-left 蓋回 12px。
- 手機(≤760px)縮成只有圖示的 58px 細條。

### 房間

已經改成即時 3D,見上面 1.5。相關檔案:`js/feature-petroom.js`、
`js/student/09-room-hud.js`(電腦熱區)、`css/room.css`、`css/room-page.css`、
`assets/room/items-data.js` / `shells-data.js`(型錄)、`vendor/three/`。

### Blockly 已整套移除

`vendor/blockly/`、`js/blocks/12-blockly.js`、系統設定裡的切換、
`tests/47-blockly-bridge.mjs` 都刪了。`BlockEdit` 這個門面也收掉,
呼叫端直接用 `BlockEditor`。老師說「我覺得算了」—— 不要再加回來。

## 4. 還沒做 / 老師知道但還沒動的

- **Google Drive 作業繳交**:程式做好了,老師還沒去設 Google OAuth。
- **一個班一個 Firebase 專案**:`js/00a-projects.js` 已經支援 `?c=601`,
  五個專案的建置步驟寫在文件裡,老師打算下學期再弄。
- **領地戰資料**:老師說下學期重開新的,**不用搬資料**。
- 老師還沒看過即時 3D 的房間。

## 5. 踩過的坑(不要再踩一次)

- **測錯層。** 剪刀石頭布那個 bug 活了四天,因為測試直接呼叫
  `BlockJudge.runCompiled`,而學生走的是 `StudentApp.bkCheck()`,
  中間那一層把老師的設定(`drawFree`/`expectAll`/`seeds`)丟掉了。
  **要從學生真的會按的那顆按鈕開始測。**
- **不要懷疑老師的瀏覽器快取。** 我這樣猜過一次,是錯的,老師很生氣。
  他每次都有 Ctrl+F5。先查自己的程式。
- 新增 `.panel-card` 要記得給 `margin-bottom`(版面測試會抓)。
- `filter:` 不可以是空字串(不會形成堆疊脈絡,家具會畫到視窗上面)。

## 6. 檔案地圖(常動的)

```
js/student/01-app.js      學生端主畫面、render()、房間頁
js/student/02-tabs.js     NAV 分類與 tabState(誰看得到、掛幾)
js/student/09-room-hud.js 左側選單 + 資訊卡 + 房間裡那台電腦
js/feature-petroom.js     房間的幾何與互動
js/blocks/                積木冒險(01 定義 / 02 直譯 / 03 判對錯 / 04 編輯器)
tests/                    50 套,檔名就是在測什麼
```
