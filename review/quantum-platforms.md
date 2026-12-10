---
content_id: quantum-platforms
content_updated: 2026-12-10.v3
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: 67dc578   # 內容分支 claude/project-thread-ncu4qs
---

查核日期 2026-12-10。這個項目時效性高，下列「截至」日期以查證來源為準。

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | 指標：相干時間、閘保真度、閘速度、連接性、可擴展性 | 通過 | 使用者筆記第 2 節 | |
| 2 | 五條路線表格（原理、優點、瓶頸、代表公司） | 通過 | 使用者筆記第 66–118 行 | 逐格與筆記一致：超導約 10 mK、數十奈秒、約 100 µs；矽自旋約 100 nm、約 1 K；離子 µs–ms、全對全；中性原子數千顆、可移動。這些數字是筆記整理的典型值，沒有逐一外部核對，內容已註明來源是筆記 |
| 3 | 光子路線（PsiQuantum、Xanadu） | 通過 | 筆記第 106 行 | |
| 4 | 2023 年 12 月哈佛 Lukin 團隊與 MIT、QuEra 在 *Nature* 發表，最多 48 個邏輯量子位元，銣原子 | 通過 | https://otd.harvard.edu/news/researchers-create-first-logical-quantum-processor | 2023-12-12 |
| 5 | IonQ 2025 年 9 月完成併購英國 Oxford Ionics | 通過 | IonQ 新聞稿 2025-09-17 | |
| 6 | 2018 年 Delft Kouwenhoven 團隊 *Nature*「量子化 Majorana 電導」，2021 年撤稿，作者承認「科學嚴謹度不足」 | 通過 | https://retractionwatch.com/2021/03/08/authors-retract-nature-majorana-paper-apologize-for-insufficient-scientific-rigour | |
| 7 | 撤稿原因「資料處理未揭露、排除了矛盾數據」 | 存疑 | 同上 | 撤稿聲明的原因是：部分資料做了未說明的電荷跳動修正、一個圖軸標錯，重新校正後平台值偏移。「排除了矛盾數據」是 Frolov 與 Mourik 的指控，他們認為撤稿聲明沒有正面承認資料挑選問題。請分開寫「作者承認的原因」與「批評者的指控」 |
| 8 | Majorana 2（2026 年 6 月）：鋁換鉛、能隙約 70 µeV（先前約 30）、奇偶壽命約 1–12 毫秒 → 20 秒以上、目標提前到 2029 年、技術論文未經同儕審查 | 通過 | https://thequantuminsider.com/2026/06/02/microsoft-reports-advances-in-majorana-2-following-debate-over-last-years-topological-claims/ | 特徵壽命約 22 秒 |
| 9 | 「報導指出尚未展示編織或邏輯閘」（重點與 Q2） | 存疑 | 同上；使用者筆記第 88 行 | 這篇報導沒有提編織或邏輯閘，只說論文是原型結構、之後要做更複雜的糾錯操作。使用者筆記寫「只展示了單一方向（Z）的奇偶量測」。請改引真正說了這句話的來源（例如 Microsoft 技術論文或筆記），不要歸給這篇報導 |
| 10 | DARPA QBI：判斷 2033 年前能否做出運算價值超過成本的實用規模量子電腦 | 通過 | https://www.darpa.mil/research/programs/quantum-benchmarking-initiative | |
| 11 | 截至 2026-10-08 Stage C：Atom Computing、Diraq、IBM、IonQ、Microsoft、PsiQuantum；Stage B：Nord Quantique、Photonic、Quantinuum、Quantum Motion、QuEra、Silicon Quantum Computing、Xanadu | 通過 | 同上 | 頁面寫 "as of Oct. 8, 2026"，名單逐一吻合 |
| 12 | Q3 提示：Stage C 上限 3 億美元、Stage B 1,500 萬美元 | 通過 | 同上 | |
| 13 | 保真度陷阱四問 | 通過 | 筆記第 309–310 行 | |
| 14 | 與使用者研究的連結（自旋電子學、RhGe） | 通過 | 筆記第 81、90 行 | |
| 15 | 人物：Lukin（哈佛），與 QuEra 合作 | 通過 | 哈佛 OTD | |
| 16 | 人物：Kouwenhoven（Delft，曾受雇於 Microsoft） | 通過 | Retraction Watch | 撤稿報導寫他當時同時受雇於 Microsoft |
| 17 | 人物：Frolov 與 Mourik 發現資料不一致 | 通過 | 同上 | |
| 18 | Q5 提示：鉛的超導能隙較大，環境雜訊較難產生破壞性激發 | 通過 | The Quantum Insider | 報導以能隙變大說明改善；屬合理解釋 |

## 要改的地方

- #7：撤稿原因分開寫「作者承認」與「批評者指控」。
- #9（含 Q2 參考答案與提示）：「尚未展示編織或邏輯閘」改引正確來源。

---

## 重審（v3，2026-12-10，內容 commit 67dc578）

| # | v3 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #7 | 撤稿原因分開寫：作者承認未說明的電荷跳動修正與圖軸標錯、「科學嚴謹度不足」；「排除矛盾數據」標為 Frolov 與 Mourik 的指控 | 通過 | 第一輪 #7 已核對的撤稿聲明與報導 | 歸屬已分清 |
| #9 | Majorana 2「仍是原型結構，更複雜的糾錯操作是之後的工作，技術論文尚未經同儕審查」；Q2 參考答案同步 | 通過 | 第一輪 #9 的 Quantum Insider 報導 | 與報導原意一致，不再出現「尚未展示編織或邏輯閘」 |
| 評分要點 | 改為內容要點 | 通過 | 同張卡片參考答案 | 沒有新增事實 |

**v3 總判定：通過。**
