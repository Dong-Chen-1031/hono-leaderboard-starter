# Hono 全班排行榜 starter

建北x大安 電資網頁小社課的起始檔案：用 Hono 幫上次的「打蘇格拉底雞」寫一個排行榜伺服器。

## 用 StackBlitz 開（不用安裝）

1. 用 Chrome 或 Edge 打開 <https://stackblitz.com/github/Dong-Chen-1031/hono-leaderboard-starter?file=server.js>
2. 等它自己安裝、跑起來（大約 1 分鐘）。
3. 右邊出現一個網頁，上面寫 `404 Not Found`，這樣就對了。

改的東西存檔（Ctrl+S／⌘S）就會生效，不用登入。存檔後會變成一份你自己的副本；想把它留下來，右上角登入（Sign in）就好。

## 在自己的電腦跑

需要 Node.js 22.12 以上。

```
npm install
npm run dev
```

然後用瀏覽器打開 <http://localhost:3000>。存檔後伺服器會自己重開。

## 檔案

| 檔案 | 內容 |
|---|---|
| `server.js` | 伺服器。今天的程式寫在中間兩行註解之間 |
| `game/` | 上次的打雞遊戲，多了名字欄和排行榜。網址是 `/game/` |
| `game/script.js` | Step 4 會在這裡寫 `loadRanking` 和 `sendScore` |
