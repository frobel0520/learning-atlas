# TypeScript Lab 選修型別課程提案

待 Owner 確認範圍。建議新增一個選修章，先做三題，沿用 TypeScript 5.9 嚴格模式。修完核心第 7 章的泛型與第 8 章的工具型別即可開始。建議每題 5–10 分鐘，選修進度與原有 40 題分開規劃。

| 題目 | 學習目標 | 先備知識 |
| --- | --- | --- |
| 從聯集保留符合條件的成員 | 用條件型別的 `T extends U ? X : Y` 篩選聯集，解釋為什麼得到 `never` | 泛型約束、聯集、`never` |
| 從函式型別取出回傳型別 | 在條件型別中用 `infer` 擷取回傳型別，比對函式與非函式輸入 | 條件型別、函式型別 |
| 由欄位名稱推導事件名稱 | 用 Template Literal Types 從字串聯集產生事件名稱 | 字面量聯集、`extends string` |

教學順序從「篩選」到「擷取」再到「組合」。範圍先限單一條件、一般函式與一組字串聯集。遞迴、重載、反轉解析、鍵重新映射與效能取捨留待後續決定。

## 題目與型別驗收

每題需要可編譯的起始碼、參考解法、一項必須通過的型別契約、一項應被拒絕的輸入，以及能讓既有 grader 回饋的簡單執行測試。以下各段共用專案既有的 `Equal` 與 `Expect` 型別輔助。

### 1. 從聯集保留符合條件的成員

題目給一組可能混入數值的標籤，實作只保留字串字面量的 `KeepStrings<T>`。提示先用單一值想像真假分支，再帶入聯集。

```ts
type KeepStrings<T> = T extends string ? T : never;
type KeepsLabels = Expect<Equal<KeepStrings<"draft" | 1 | "done">, "draft" | "done">>;
type NothingMatches = Expect<Equal<KeepStrings<1 | 2>, never>>;
// @ts-expect-error 聯集中的數值應被排除
const rejectedLabel: KeepStrings<"draft" | 1> = 1;
```

執行測試讓 `acceptLabel("draft")` 原樣回傳字串。型別檢查另以 `acceptLabel(1)` 驗證非法輸入。

### 2. 從函式型別取出回傳型別

題目提供解析函式的簽名，實作 `ResultOf<F>`。提示把 `infer Result` 放在回傳位置，與函式參數型別分開。

```ts
type ResultOf<F> = F extends (...args: never[]) => infer Result ? Result : never;
type Parse = (input: string) => { size: number };
type GetsReturnValue = Expect<Equal<ResultOf<Parse>, { size: number }>>;
type RejectsNonFunction = Expect<Equal<ResultOf<string>, never>>;
// @ts-expect-error 非函式輸入得到 never
const rejectedResult: ResultOf<string> = "unexpected";
```

執行測試用 `parse("abc")` 取得 `{ size: 3 }`。把 `infer` 寫成擷取參數型別的解法應在型別斷言失敗。

### 3. 由欄位名稱推導事件名稱

題目從 `"email" | "name"` 產生帶 `Changed` 的事件名稱。提示用聯集與字串插值組合結果，說明這裡是在型別檢查時約束字串。

```ts
type ChangeEvent<K extends string> = `${K}Changed`;
type FieldEvent = ChangeEvent<"email" | "name">;
type BuildsEventNames = Expect<Equal<FieldEvent, "emailChanged" | "nameChanged">>;
// @ts-expect-error 事件名稱大小寫須完全相符
const rejectedEvent: FieldEvent = "NameChanged";
```

執行測試確認 `notify("nameChanged")` 回傳既定訊息。錯誤大小寫與未定義欄位由型別檢查拒絕。

## 實作前的確認與驗收

- Owner 確認是否開選修、是否採用這三題，以及選修如何顯示進度。採用後先更新課綱與驗收文件，再改教材。
- 延續教材唯一來源 `curriculum/lessons.mjs` 和既有檢查契約。先驗證起始碼不會誤判通過，參考解法全部通過，負向案例確實出現型別診斷。
- 更新課程驗證與瀏覽器測試，跑 `npm run check` 及既有 Pages 子路徑建置。另確認核心 40 題的 ID、草稿與完成狀態沿用。

本提案在現有課程之外定義驗收範圍，內容與計分實作等待 Owner 決定。
