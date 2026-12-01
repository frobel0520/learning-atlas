# SWE Trial 第二階段開放與同步選項

這份文件供 Owner 決定開放對象及部署位置。現行階段仍在共用 GitHub Pages 閱讀教材，學習進度存在本機瀏覽器。第二階段的既有方向是 Google 登入及逐單元同步；部署與轉址限制見 [ADR-005](03-system-design.md#adr-005搬進-learning-atlas改由-github-pages-部署2026-11-19)。

## 決策一：開放對象

| 選項 | 資料與登入邊界 | 維運差異 |
| --- | --- | --- |
| A. 只有 Owner | 服務端驗證 Google 身分後，只接受已核准的帳號。進度依該帳號的穩定識別鍵存取。 | 用量可預期，驗收集中在授權、存取隔離與跨裝置合併。 |
| B. 任何 Google 帳號 | 使用者只可讀寫自己的進度，登入與資料存取皆在服務端逐次檢查。 | 須先定義隱私說明、刪除資料的流程、濫用防護、配額與超額行為。 |

若先驗證同步能否使用，建議從 A 開始。若選 B，須先確認對外開放的資料保留、刪除與支援責任。

## 決策二：登入與同步放在哪裡

| 選項 | 網頁、API 與登入 | 零月費可行性 |
| --- | --- | --- |
| 1. 獨立 Cloudflare Worker | 用既有免費平台的獨立來源，同一個 Worker 提供 Astro 靜態資產、Google 登入與進度 API，D1 存進度。 | 可用 Workers 與 D1 Free 做小規模驗收。上線前須確認帳號方案及免費上限，設計達安全用量時停止同步並保留本機閱讀。 |
| 2. 獨立 Cloudflare Pages ＋ Functions | Pages 提供網站和同來源 Functions，D1 綁到 Functions。同步站必須使用獨立來源。依現行 Harbor 部署手冊，包含後端 API 的站點採同源 Worker，因此本案若要選此路徑，須先確認能否調整部署方案。 | 可評估免費層，Functions 仍受 Workers 配額約束。先核對 Pages 建置與 Functions 用量是否符合現有免費方案。 |
| 3. 繼續只用 GitHub Pages | 保留現有靜態閱讀與本機進度，延後登入同步。 | 可延續現行零月費。共用 `github.io` 來源依 ADR-005 不保存登入狀態。 |

若要做第二階段，建議 A ＋ 1，範圍最接近[既有同步設計](03-system-design.md#11-第二階段預留)。Free 配額須按開工時的官方限制及實際帳號讀回核對。依 [Harbor 部署手冊](https://github.com/frobel0520/harbor/blob/main/standards/DeploymentHandbook.md) 保持獨立來源。[Workers 限制](https://developers.cloudflare.com/workers/platform/limits/) · [D1 方案與限制](https://developers.cloudflare.com/d1/platform/pricing/)

## 共同驗收邊界

- 網頁與 API 同來源。Session 採 `__Host-` Cookie，寫入檢查 `Origin`，由服務端身分決定資料歸屬。
- 只保存學習進度與查找帳號所需的識別資訊。用合成帳號驗證兩裝置合併、重送、資料隔離及接近免費用量上限時的退化。
- 第一次登入只可直接讀取同來源的本機進度。舊 GitHub Pages 與新站不同來源，瀏覽器不會搬移 `localStorage` 或 PWA 快取。Owner 須決定接受不搬，或另提由使用者主動操作的匯入／匯出方案。
- 發布前明確確認免費層、預算及超額停止條件，包含既有同帳號工作負載。超過安全上限時保留本機進度，暫停同步。

## Owner 待決與開工文件

1. **開放對象**：選 A（只有 Owner）或 B（任何 Google 帳號）。
2. **部署位置**：選 1（Worker）、2（Pages ＋ Functions）或 3（延後登入同步）。選 1／2 時一併確認舊本機進度是否搬移。
3. 確認後補 `docs/02-system-analysis.md`、`docs/04-release-gate.md`，更新 `docs/03-system-design.md` 的 ADR 與第 11 節，以及子站的產品級維運規範。依確認範圍另開實作單。

本文件只供決策。OAuth、D1、環境設定與部署留在後續核准範圍。
