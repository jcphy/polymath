---
content_id: quantum-qec
content_updated: 2026-12-10.v2
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: de5e581   # 內容分支 claude/project-thread-ncu4qs
---

查核日期 2026-12-10。

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | 最好的實體閘錯誤率約千分之一；有用演算法需 10⁹–10¹² 次運算，要求約 10⁻¹⁰；差 6–9 個數量級 | 通過 | 使用者筆記第 123–126 行 | |
| 2 | 0.999^1000 ≈ 0.37；0.99^1000 ≈ 4 × 10⁻⁵ | 通過 | 重新計算 | 0.3677；4.32 × 10⁻⁵ |
| 3 | 量子糾錯難的三個原因；穩定子量測、離散化、即時解碼 | 通過 | 筆記第 3.2–3.3 節、第 137 行 | |
| 4 | 閾值定理，表面碼閾值約 1% | 通過 | 筆記第 139–141 行 | |
| 5 | Willow：碼距 7、101 個量子位元、每週期邏輯錯誤率 0.143%；碼距每加 2 降 2.14 倍；壽命為最好實體位元 2.4 倍；碼距 5 即時解碼仍低於閾值 | 通過 | https://arxiv.org/abs/2408.13687 | 摘要逐項吻合 |
| 6 | Willow 2024 年公開 | 通過 | 同上 | arXiv 2024 年 8 月 |
| 7 | 2023 哈佛—MIT—QuEra 最多 48 個邏輯量子位元 | 通過 | https://otd.harvard.edu/news/researchers-create-first-logical-quantum-processor | |
| 8 | IBM 2025-06：2029 年前在紐約 Poughkeepsie 交付 Starling，200 邏輯量子位元、1 億次操作；qLDPC 比其他主流碼省約 90% 開銷 | 通過 | https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center | 90% 是 IBM 自己的說法，內容已寫「IBM 稱」 |
| 9 | 糾錯碼表（表面碼約 1,000 實體位元／邏輯位元；qLDPC 需長程連接；貓態碼 AWS、Alice & Bob） | 通過 | 筆記第 148–150 行 | |
| 10 | Gidney 2025：0.1% 閘錯誤率、1 µs 週期下，不到一百萬含雜訊量子位元、不到一週 | 通過 | https://arxiv.org/abs/2505.15917 | |
| 11 | 2019 年估計約 2,000 萬、8 小時；下降約 20 倍 | 通過 | 同上 | 原文「至少 20 倍」 |
| 12 | 人物：Google Quantum AI；Craig Gidney（Google Quantum AI） | 通過 | https://research.google/people/craigmichaelgidney/ | Google 量子計算團隊軟體工程師 |
| 13 | 人物：IBM Quantum；哈佛 Lukin 與 QuEra | 通過 | 同上各來源 | |

## 總判定

全部通過，可以登記。

---

## 評分要點改版核對（2026-12-10.v2，2026-12-10，內容 commit de5e581）

內容策劃依 App 的要求只改了每張卡片的「評分要點」一行（以 `git diff ce518be de5e581` 確認，其他行除 `updated` 外都沒動）。逐張對照：新要點都出自同張卡片的參考答案或內文，沒有新增事實。

**判定：通過（維持）。**
