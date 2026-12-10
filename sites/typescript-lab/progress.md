# 專案進度

截至 2026-09-22，`typescript-lab` 是以 React、Vite 建置的靜態 TypeScript 練習站，部署目標為 GitHub Pages：<https://frobel0520.github.io/learning-atlas/typescript-lab/>。公開 repository：<https://github.com/frobel0520/typescript-lab>。

目前核心課程包含 10 個章節、40 題練習。編輯器流程已涵蓋程式碼編輯、提示、評分／檢查、進度保存與解題進度顯示；型別與執行契約、起始碼與參考解法驗證也已完成。

自動化驗證與部署證據：`npm run check` 通過，共 89 項測試，並包含型別檢查與 lint；GitHub Actions validation／Pages deployment 成功（<https://github.com/frobel0520/typescript-lab/actions/runs/34118044346>）；本機子路徑 8 項 HTTP 檢查，以及公開網站首頁與 6 個 editor／worker／compiler 資產 HTTP 檢查通過。這些結果不代表真實瀏覽器互動驗收。

2026-09-15 接上 Harbor 主控台的維護畫面（PR #1，`4b21dcd`）：`index.html` 的 `<head>` 載入 Harbor 前端腳本（`data-project=typescript-lab`），維護模式時顯示全螢幕維護畫面、有公告時顯示底部公告列，Harbor 連不上時頁面照常顯示；GitHub Pages 部署後線上已確認載入腳本。

2026-09-29 已在公開站完成第 1 題真實瀏覽器 smoke test：錯誤回饋、正解通關、⌘+Enter 執行、重新整理後草稿與進度保存均正常；375px 模擬視窗可開章節側欄並切換章節。這不等於全部題目或真實手機驗收。

2026-12-01 以無頭 Chromium 驗收 10 章各第一題。涵蓋型別錯誤回饋、執行參考解法、重載保留草稿與完成狀態、Tab／Shift+Tab、執行快捷鍵、主要控件可存取名稱，以及 375px 章節選單的 Escape 與選章後焦點回復。以 `VITE_BASE_PATH=/learning-atlas/typescript-lab/ npm run build` 建置，再以 `CHROME_PATH=<Chromium 路徑> npm run test:browser` 重跑。

2026-12-09 擴充本機無頭 Chromium 驗收至 10 章共 40 題。每題驗證章節練習選取、型別錯誤回饋、參考解法通關，以及重載保存草稿與完成狀態；保留 Tab／Shift+Tab、執行快捷鍵和 375px 模擬章節選單與焦點回復。正式子路徑建置及 `npm run check` 通過（89 項測試）。

2026-12-10，[#35](https://github.com/frobel0520/learning-atlas/pull/35) 隨 [Pages 部署](https://github.com/frobel0520/learning-atlas/actions/runs/48463374855) 上線（`75dd781`）。正式 HTML、CSS 與入口 JS 與本機同版建置一致。以同一套 Chromium 測試連正式子站，在隔離瀏覽器資料中驗證 40 個題號及鍵盤、375px 模擬章節選單，全數通過。

仍待完成：真實手機與實際輔具驗收；Conditional Types、`infer`、Template Literal Types 等選修課程；學習紀錄跨裝置同步目前也未提供。

下一步：

1. 驗收真實手機與輔具。
2. 視需求規劃並加入選修型別章節，再補齊對應測試與建置驗證。
3. 邊界清楚的獨立工作優先交給 Luna，以節省 token；主 agent 負責整合與最終驗證。
