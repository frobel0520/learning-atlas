# 進度

## 目前狀態（2026-11-20）

- 部署（2026-11-19 起）：本站搬進 `frobel0520/learning-atlas` 的 `sites/road-to-solution-architect/`（含 git 歷史），原 repo 封存並移到 `frobel0520-archive`。網址 <https://frobel0520.github.io/learning-atlas/road-to-solution-architect/>，由 learning-atlas 的 Pages workflow 部署（`docs/03` ADR-005）。
  - 搬家後補強（learning-atlas PR #15，`58a90c6`）：每頁加 meta CSP（41／41 頁，正式網址抽查 4 頁皆有）、子站 `AGENTS.md` 補回、CI 改跑 `npm run check`、舊網址改轉址頁（`legacy-redirect/`）。驗證：`npm run check` 通過（88 個單元測試、內容驗證 30／30 錯誤 0、稽核 0）；E2E 34 個通過。
  - 舊網址轉址（2026-11-20 上線，Run `44662170457`）：Chromium 實測舊網址 `/`、`/units/m02-u04/?a=1#quiz`、`/modules/m03/`、`/templates/` 都轉到新網址對應頁，帶查詢字串與 `#`，沒有 console 錯誤；轉址頁有完整安全標頭與 `no-cache`，`/sw.js` 已換成 sw-kill-switch。
- 里程碑 1（文件）：完成。ADR-001～004 全部定案（ADR-002、ADR-004 於 2026-11-04 由使用者確認）。
- 里程碑 2（網站骨架）：完成，PR #1 於 2026-11-05 合併。
  - 完成：Astro 專案、內容 schema 與驗證、進度模組（純函式＋localStorage adapter）、頁面與手機／桌機版面、`_headers`、CI 與部署 workflow。
  - 驗證：`npm run check` 通過（型別、lint、79 個單元測試、內容驗證、依賴稽核無 high／critical）；E2E 30 個通過（手機、桌機）。
  - 部署：2026-11-05 上線 Cloudflare Worker（2026-11-19 改為 GitHub Pages，見上方「部署」）。
- 原 SA 課程樣板（PR #2，2026-11-05）：模組 0、1 共 10 個單元。2026-11-08 Owner 審閱後依 CR-001 改變方向，這些單元移到 `archive/sa-track/`，不上網站。以下是當時的紀錄：
  - 內容：module.yaml ×2、m00-u01～u03、m01-u01～u07，每個單元 2 題決策題、1 張 SVG。
  - 驗證：內容驗證 10／68 個單元，錯誤 0、警告 0；建置 28 頁；正式內容 14 頁在手機與桌機寬度沒有水平捲動與 CSP 違規。
  - 效能（本機）：單元頁最大 10.8 KB、JS 2.9 KB；Lighthouse mobile 各 10 次，LCP p95 ≤ 1,358 ms、CLS 0、TBT 0（見 `docs/evidence/perf-20261105-m00-m01.md`）。
  - 效能（正式網址）：LCP p95 ≤ 1,969 ms、CLS 0、TBT 0、作答回饋 p95 14.2 ms，全部通過（見 `docs/evidence/perf-20261105-production.md`）。
- 里程碑 2a（CR-001 改版）：文件改寫（`docs/01`、`docs/03`、`docs/curriculum.md`、README、case.md）；舊單元封存；網站改名 SWE Trial；內容驗證改為 7 模組／30 單元、「交給 AI 時要注意」改選填、閱讀時間 8～12 分鐘；進度 key 改 `rtsa-progress-v2` 並刪除舊 key。
  - 驗證：`npm run check` 通過（83 個單元測試、內容驗證 0／30 錯誤 0）；E2E 30 個通過；建置 11 頁。單元頁傳輸量預算目前沒有單元頁，記為待驗收。PR #5 於 2026-11-08 合併。
- 里程碑 3（新模組 0、1 樣板）：7／7 個單元與模組 1 速查表寫完，全部 `status: draft`，等 Owner 審閱風格與難度。
  - 內容：m00-u01～u02、m01-u01～u05（IP／port、TCP／UDP、DNS、HTTP／HTTPS、CDN／反向代理／負載平衡），每個單元 1～2 題決策題、1 張 SVG；`content/templates/network-cheatsheet.md`。
  - 驗證：內容驗證 7／30，錯誤 0、警告 0；`npm run check` 通過；E2E 30 個通過；本機 375 px 寬的 12 頁沒有水平捲動與 console 錯誤，決策題作答後顯示解析；7 張架構圖已在手機寬度目視檢查。
  - PR #6 於 2026-11-08 合併並部署（main `5cd02b9`）。
  - 效能（本機）：LCP p95 ≤ 1,359 ms、CLS 0、TBT 0，單元頁最大 10.4 KB（`docs/evidence/perf-20261108-m00-m01-tech.md`）。
  - 效能（正式網址）：第 2 輪全部通過（首頁 LCP p95 2,066 ms），作答回饋 p95 ≤ 14.6 ms；第 1 輪首頁 p95 3,091 ms 未過，超標的是部署後第一次請求，列為已知限制（`docs/evidence/perf-20261108-production.md`）。
- 里程碑 4（模組 2～6）：全課 30／30 個單元與 6 頁速查表已合併部署，全部 `status: draft`，等使用者審閱。
  - 批次 2（模組 2、3）：10 個單元與 `frontend-cheatsheet.md`、`api-cheatsheet.md`。`npm run check` 通過（內容驗證 17／30）；E2E 34 個通過；10 張架構圖已在 375 px 寬目視檢查。m02-u05（web.dev）與 m03-u03（graphql.org、grpc.io）已對照官方文件，查證日期記在單元的 `sources`。PR #12 合併（`a94f79d`）並部署（Run `43220859313`）。
  - 批次 3（模組 4、5）：9 個單元與 `backend-cheatsheet.md`、`database-cheatsheet.md`。CI 通過（Run `43581970665`，內容驗證 26／30；建置 37 頁）。PR #13 合併（`47543f3`）並部署（Run `43582389099`）。
  - 批次 4（模組 6）：4 個單元與 `scaling-cheatsheet.md`。CI 通過（Run `43582798457`，內容驗證 30／30；建置 41 頁）。PR #14 合併（`d146f97`）並部署（Run `43583615888`）。
  - 架構微調：PR #15 合併（`efdcc19`）並部署（Run `43585361171`）；最大單元頁 `12.1 KB`（JS `3.2 KB`）、作答回饋 p95 `12.4 ms`。
  - 效能（正式網址，2026-11-14，涵蓋批次 2～4）：Lighthouse mobile 各 10 次全部通過，首頁 LCP p95 `1,545 ms`、模組頁 `1,262 ms`、單元頁 `1,260 ms`，CLS 全部 `0.000`，TBT p95 ≤ `79 ms`（見 `docs/evidence/perf-20261114-production.md`）。
- PWA（2026-11-08）：manifest、192／512／maskable 與 apple-touch 圖示；`npm run build` 後產生 `dist/sw.js`，預先快取全部頁面與資源，頁面先連網路、失敗才用快取。驗證：88 個單元測試、E2E 34 個通過（含離線開單元頁）；本機預覽確認 service worker 啟用、CSP 含 `worker-src`。
- 寫作時注意：案例設定只用 `docs/curriculum.md` 第 4 節；SVG 寬 360、只用 d-* class；不寫產品或雲端服務名稱，除非附來源。

## 2026-12-02 暖色主題

- SWE Trial 採用暖紙色、金棕連結與金色按鈕，深色模式跟隨系統配色。同步調整導覽、作答狀態、架構圖與 PWA 主題色。 本機 89 項測試、34 項 E2E 通過。320／375／390／1280px × 淺／深色的 40 組頁面檢查無整頁溢位。

## 待辦

- [x] 【中】新網址的正式效能量測（2026-11-20）：Lighthouse mobile 各 10 次全部通過，LCP p95 首頁 `842 ms`、模組頁 `846 ms`、單元頁 `880 ms`，CLS `0.000`，TBT p95 ≤ `194 ms`（容器 CPU 雜訊，見證據）；作答回饋 p95 `11.9 ms`（`docs/evidence/perf-20261120-pages.md`）。
- [x] 【中】`npm run perf:bundle` 子路徑建置（2026-11-20）：`scripts/check-budget.ts` 依 `ASTRO_BASE` 去掉 base 前綴，並加進 learning-atlas CI；最大單元頁 `12.8 KB`（JS `3.3 KB`）。
- [x] 【高】模組 2、3 的分支 `feature/20261111-m02-m03-content` 開 PR、合併、部署（PR #12 合併 `a94f79d`，Run `43220859313`）。
- [x] 【高】模組 4（後端基礎）、5（資料庫）與兩頁速查表（PR #13 合併 `47543f3`，Run `43582389099`）。
- [x] 【高】模組 6（擴展與效能）與對應速查表（PR #14 合併 `d146f97`，Run `43583615888`）。
- [x] 【高】於本機量測正式網址效能（Lighthouse mobile 與作答回饋）並存到 `docs/evidence/perf-20261114-production.md`。
- [ ] 【中】Owner 細讀模組 0～6 的 30 個 draft 單元，確認後改成 `reviewed`。2026-11-08 Owner 看過模組 0、1 的標題，同意先繼續寫。 逐篇勾選見 [課程審閱清單](docs/owner-content-review-checklist.md)。
- [x] 【中】PWA 手機實機驗收：2026-11-20 Owner 用手機在新網址實測確認 OK（manifest、圖示、service worker 離線閱讀見 `docs/03` 第 12 節；E2E 驗過離線開單元頁）。
- [x] 【中】Harbor 維護模式腳本：2026-11-20 使用者決定不接。本站是純靜態內容網站，沒有臨時下架或公告的需求；接了每頁最多多隱藏 800 ms（影響 LCP 門檻），CSP 也要開放 Harbor 網域。需要下架時用回滾部署（`docs/03` 第 7 節）。
- [x] 【低】依賴稽核原有 10 個 moderate（eslint 依賴的 minimatch）：2026-11-10 改用 Oxlint、移除 ESLint 後，`npm audit` 為 0。
- [ ] 【低】2026-12-13 astro 升 7.4.14，修掉動態標籤 XSS 與圖片端點兩個公告。仍有 4 個 moderate 來自 astro 內建 svgo 依賴的 css-what 7（需 8.1 以上）；astro 7.5.1 仍未換版。svgo 只在建置時處理本站自己的 SVG，輸入可信，等 astro 換版後再升。
- [ ] 【低】決定第二階段的開放對象（只有擁有者，或任何 Google 帳號），以及登入同步的部署位置（共用 `github.io` 不能保存登入狀態，見 `docs/03` ADR-005）。

## 交接

- 位置：`frobel0520/learning-atlas` 的 `sites/road-to-solution-architect/`，預設分支 `main`。下一階段開工前先確認第二階段開放對象與部署位置，並補齊產品級文件（`docs/02`、`docs/04` 與 `docs/03` 登入同步設計）。 兩項決策見[第二階段開放與同步選項](docs/phase-2-decision-options.md)。
- 規則：先讀 repo 根目錄 `AGENTS.md`，再讀本目錄 `AGENTS.md`；接著讀 `docs/01`、`docs/03`、`docs/curriculum.md`。開發指令見本目錄 README「開發」。
- 雲端環境跑 E2E：內建的 Chromium 版本和專案的 Playwright 不同，要在設定加 `launchOptions.executablePath: "/opt/pw-browsers/chromium"`（用暫時的設定檔，不要提交）；先跑 `npm run build:fixture`。
- 證據位置：`docs/evidence/`（2026-11-14 以前的量測都是舊 Worker 網址）。
- 換裝置接手：`git fetch` 後讀 `main` 上的這份 `progress.md`，再依「待辦」從 `main` 開分支繼續；不需要讀 Harbor。
