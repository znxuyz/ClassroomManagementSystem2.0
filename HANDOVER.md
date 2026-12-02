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

## 2. 現在**正在進行**的事(最重要)

### 房間的圖還在算 —— 算完才能推

老師的學生房間目前**看不到**,這是預期中的:新程式要求新的房間資料
(`room.json` 要有 `ref` 欄位),舊資料沒有,所以 `PetRoom.available()`
回傳 false,安靜退回舊的守護獸頁。程式已經推上去了,圖還沒。

背景行程(開在這個 session 的容器裡):

```
tools/blender/room.py shell 840 56 18     # 五種風格 × 18 個角度 = 90 張
紀錄檔:scratchpad/shell.log
```

後面還串了一支 `scratchpad/rest.sh`,會在 shell 算完之後自動接著跑:

```
room.py items 840 56 1        # 九件家具,一件一張
tools/crop-items.py           # 家具裁掉四周空白,把 box 寫回 items-data.js
```

**進度查法**:`tail -1 scratchpad/shell.log`、`ls assets/room/shells/*/*.webp | wc -l`
(目標 90 張)。寫這份交接時是 40 張、約一小時。一張約 90 秒。

**⚠️ 如果容器已經重開,背景行程就沒了** —— 那就自己重跑上面三行。
確認方式:`pgrep -f room.py`。

### 算完之後要做的三件事

1. `node tests/42-pet-room.mjs` —— 現在有 4 項紅的,全部是在等圖:
   格數、五種風格的圖、角度轉完一圈、家具的 box 形狀。應該全部轉綠。
2. 把 `index.html` 的 `?v=20261201a` 全部換成新的日期(例如 `20261202a`),
   學生才會拿到新版(`node tests/00-static.mjs` 會檢查版號一致)。
3. `git add assets/room index.html && git commit && git push`。
   這一推上去,房間才會真的出現在學生畫面上。

**推之前先自己看一眼算出來的圖**(`Read` 幾張 webp)。老師是真的在用。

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

### 房間(2.5D → 站在裡面環顧四周)

相機站在房間正中央(眼高 1.45m、視野 70°),原地轉一圈;四面牆 + 天花板
都蓋齊,畫面 100% 是室內。拖曳 = 左右轉(會繞回來)+ 上下看(範圍有限)。

三個關鍵概念,改這一塊之前一定要懂:

1. **0~1 不等於容器百分比。** 圖會放大到蓋滿容器、還會因為上下看而上下
   滑動。所有東西(家具、守護獸、電腦熱區)都要先經過 `PetRoom.box()`
   換算成像素。直接當百分比用 = 家具飄在半空中。
2. **一件家具一張圖。** 相機在正中央,看出去永遠是同一側對著自己。
   圖是在「參考位置」(`meta.ref`)算的,搬到目標位置 + 按距離縮放。
3. **中間不能擺東西**(`MIN_R`,相機站在那裡)、**轉到背後的要隱藏**
   (`behind()`;單應矩陣對相機後面的點會算出鏡像座標)。

相關檔案:`js/feature-petroom.js`、`js/student/09-room-hud.js`、
`css/room.css`、`css/room-page.css`、`tools/blender/room.py`、
`tools/crop-items.py`。**Blender 的坑全部記在 `tools/blender/README.md`,
動 room.py 之前先讀。**

### Blockly 已整套移除

`vendor/blockly/`、`js/blocks/12-blockly.js`、系統設定裡的切換、
`tests/47-blockly-bridge.mjs` 都刪了。`BlockEdit` 這個門面也收掉,
呼叫端直接用 `BlockEditor`。老師說「我覺得算了」—— 不要再加回來。

## 4. 還沒做 / 老師知道但還沒動的

- **Google Drive 作業繳交**:程式做好了,老師還沒去設 Google OAuth。
- **一個班一個 Firebase 專案**:`js/00a-projects.js` 已經支援 `?c=601`,
  五個專案的建置步驟寫在文件裡,老師打算下學期再弄。
- **領地戰資料**:老師說下學期重開新的,**不用搬資料**。
- 老師還沒真的看過新房間(圖還沒算完)。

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
