---
content_id: stats-inference-levels
content_updated: 2026-12-10.v2
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: de5e581   # 內容分支 claude/project-thread-ncu4qs
---

查核對象：分支 `claude/project-thread-ncu4qs` 的 `content/統計與ML陷阱/inference-levels.md`。查證日期皆為 2026-12-10。

## 逐條查核

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | 核心原則：推廣到哪個層級，就用那個層級的單位做交叉驗證與檢定 | 通過 | 使用者筆記《ML_basics》第五節 | 已核對原文 |
| 2 | Hurlbert 1984 偽重複定義 | 通過 | https://www.zoology.ubc.ca/~bio501/R/readings/hurlbert%201984%20ecol%20monogr%20-%20pseudoreplication.pdf | |
| 3 | 混合 trial 做 KFold 的兩個後果（認人、自由度誇大） | 通過 | 使用者筆記第五節 | |
| 4 | Sample-level／group-level 對照表 | 通過 | 同上 | |
| 5 | Allefeld 等 2016：準確率不會低於 chance，平均 > chance 只能說至少有些人帶有資訊；提出 prevalence inference | 通過 | https://arxiv.org/abs/1512.00810v1 | 摘要逐項吻合 |
| 6 | 合併訓練法、leave-one-subject-out，比兩階段更嚴格 | 通過 | 使用者筆記第五節 | |
| 7 | Varoquaux 2018：100 個樣本約 ±10% | 通過 | https://ar5iv.labs.arxiv.org/html/1706.07581 | 表 1 |
| 8 | 跨 fold 標準誤嚴重低估誤差 | 通過 | 同上 | 原文 "strongly underestimates" |
| 9 | Q5 括號：「本檔沒有從原文確認這是作者給的理由」 | 通過 | 同上 | **可以解除**：原文寫 "as the predictions are not independent across folds, estimates of the variance ... are optimistic"。可改成「作者指出各 fold 的預測彼此不獨立」 |
| 10 | Marek 等 2022：合併 ABCD、HCP、UK Biobank 約 5 萬人 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8991999 | |
| 11 | 神經影像中位樣本數約 25 人 | 通過 | 同上 | |
| 12 | 單變量關聯中位效果 \|r\| ≈ 0.01 | 通過 | 同上 | ABCD 全樣本 |
| 13 | 樣本小於 500 時重複成功率約 5% | 通過 | 同上 | |
| 14 | 樣本外效果平均比樣本內小約 63% | 通過 | 同上 | 指多變量分析 |
| 15 | 結論：需要數千人 | 通過 | 同上 | |
| 16 | 每人多筆資料應先彙總或用混合效應模型；樣本數是人數 | 通過 | 使用者筆記第五節 | |
| 17 | 人物：Varoquaux（Inria；scikit-learn 核心開發者之一） | 通過 | https://gael-varoquaux.info/about.html | Inria 研究主任、scikit-learn 共同創辦人。可移除「不確定」 |
| 18 | 人物：Marek 與 Dosenbach（華盛頓大學聖路易） | 通過 | https://dosenbachlab.wustl.edu/lab_members | Dosenbach 神經科教授；Marek 放射科助理教授 |
| 19 | 人物：Haynes（柏林 Bernstein 計算神經科學中心） | 通過 | https://www.sites.google.com/site/hayneslab/people/current/john-dylan-haynes | 現職為 Charité 教授、柏林先進神經影像中心（BCAN）主任，CV 也列 BCCN 教授職。建議寫「柏林 Charité 醫學院」 |
| 20 | Q4：n = 25 時抽樣誤差極大 | 通過 | Marek 2022 | n = 25 時 99% 信賴區間 r ± 0.52 |

## 總判定

全部條目通過，可以登記。建議（非必要）：Q5 解除不確定、人物單位照備註更新。若內容因此改版，需要重審。

---

## 評分要點改版核對（2026-12-10.v2，2026-12-10，內容 commit de5e581）

內容策劃依 App 的要求只改了每張卡片的「評分要點」一行（以 `git diff ce518be de5e581` 確認，其他行除 `updated` 外都沒動）。逐張對照：新要點都出自同張卡片的參考答案或內文，沒有新增事實。

**判定：通過（維持）。**
