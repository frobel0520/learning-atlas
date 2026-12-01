# SWE Trial 課程審閱清單

基準為 Learning Atlas 主線 `b79e22a`。模組 0～6 共 30 個單元，來源檔目前全為 `draft`。每個核取方塊代表 Owner 已讀過該單元，接受內容與難度，且無須先修正即可標為已審閱。若需要修改，先保留空白並記下單元 ID、想修的段落與原因。只有 Owner 確認的單元才可在後續變更中改成 `reviewed`。

## 每篇怎麼看

1. 先讀情境與學習目標，確認初學者能理解要解決的問題，以及這項技術何時適用。
2. 對照架構圖與取捨表，檢查比喻的適用範圍、替代方案的代價，以及產品或雲端服務敘述的來源與查證日期。
3. 做一次決策題，確認情境給了足夠條件，只有一個最佳答案，其他選項的解析也能說明何時才適用。完整準則見[課綱與內容規範](curriculum.md#2-單元格式)。

## 建議先確認的地方

- 模組 0、1 有六篇的本文粗略字數低於課綱的約 1,500 字，最短的 `m01-u02` 約 1,221 字。先看短篇是否仍把觀念與取捨交代完整。粗估以 Markdown 本文去除空白與圖說行計算，包含標點與表格符號。
- `m03-u02`、`m03-u03` 同樣粗估約 2,524、2,725 字。可先看初學者能否在標示的 12、11 分鐘內讀完，以及比較表是否已足以支撐決策題。
- 30 篇各有一張圖和 1～3 題決策題。機械核對只確認結構，技術正確性、解釋清楚度與學習難度由 Owner 審閱。

## 模組 0 導論（2 篇）

- [ ] [`m00-u01` 從輸入網址到看到畫面：全課地圖](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m00-u01/)（10 分鐘，`draft`）
- [ ] [`m00-u02` 怎麼讀這門課](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m00-u02/)（8 分鐘，`draft`）

## 模組 1 網路基礎（5 篇）

- [ ] [`m01-u01` IP、port 與封包：電腦怎麼找到彼此](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m01-u01/)（10 分鐘，`draft`）
- [ ] [`m01-u02` TCP 與 UDP：可靠與即時的取捨](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m01-u02/)（10 分鐘，`draft`）
- [ ] [`m01-u03` DNS：網址怎麼變成 IP](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m01-u03/)（10 分鐘，`draft`）
- [ ] [`m01-u04` HTTP 與 HTTPS：請求、回應與加密](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m01-u04/)（12 分鐘，`draft`）
- [ ] [`m01-u05` CDN、反向代理與負載平衡](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m01-u05/)（12 分鐘，`draft`）

## 模組 2 前端與瀏覽器（5 篇）

- [ ] [`m02-u01` 瀏覽器怎麼把 HTML、CSS、JavaScript 變成畫面](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m02-u01/)（10 分鐘，`draft`）
- [ ] [`m02-u02` 靜態網站、SPA、SSR：三種網站做法](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m02-u02/)（11 分鐘，`draft`）
- [ ] [`m02-u03` Cookie、Session、localStorage：資料存在哪](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m02-u03/)（11 分鐘，`draft`）
- [ ] [`m02-u04` 同源政策與 CORS](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m02-u04/)（11 分鐘，`draft`）
- [ ] [`m02-u05` 前端效能：載入速度從哪裡來](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m02-u05/)（11 分鐘，`draft`）

## 模組 3 API 與系統溝通（5 篇）

- [ ] [`m03-u01` API 是什麼：系統之間的合約](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m03-u01/)（10 分鐘，`draft`）
- [ ] [`m03-u02` REST 與 JSON](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m03-u02/)（12 分鐘，`draft`）
- [ ] [`m03-u03` GraphQL 與 gRPC：什麼時候不用 REST](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m03-u03/)（11 分鐘，`draft`）
- [ ] [`m03-u04` Webhook、WebSocket、SSE：誰主動通知誰](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m03-u04/)（11 分鐘，`draft`）
- [ ] [`m03-u05` API 的錯誤、版本與限流](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m03-u05/)（11 分鐘，`draft`）

## 模組 4 後端基礎（4 篇）

- [ ] [`m04-u01` 伺服器、runtime 與框架在做什麼](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m04-u01/)（9 分鐘，`draft`）
- [ ] [`m04-u02` 單體、微服務、Serverless](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m04-u02/)（11 分鐘，`draft`）
- [ ] [`m04-u03` 同步與非同步處理](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m04-u03/)（9 分鐘，`draft`）
- [ ] [`m04-u04` 登入背後：認證與授權](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m04-u04/)（11 分鐘，`draft`）

## 模組 5 資料庫（5 篇）

- [ ] [`m05-u01` 關聯式資料庫與 SQL](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m05-u01/)（10 分鐘，`draft`）
- [ ] [`m05-u02` NoSQL 的四種類型](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m05-u02/)（10 分鐘，`draft`）
- [ ] [`m05-u03` 索引：為什麼查詢會變快](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m05-u03/)（9 分鐘，`draft`）
- [ ] [`m05-u04` 交易與 ACID](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m05-u04/)（10 分鐘，`draft`）
- [ ] [`m05-u05` 正規化、反正規化與 ORM](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m05-u05/)（11 分鐘，`draft`）

## 模組 6 擴展與效能（4 篇）

- [ ] [`m06-u01` 快取](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m06-u01/)（9 分鐘，`draft`）
- [ ] [`m06-u02` 訊息佇列與事件](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m06-u02/)（10 分鐘，`draft`）
- [ ] [`m06-u03` 複寫、讀寫分離與分片](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m06-u03/)（10 分鐘，`draft`）
- [ ] [`m06-u04` CAP 與一致性](https://frobel0520.github.io/learning-atlas/road-to-solution-architect/units/m06-u04/)（10 分鐘，`draft`）
