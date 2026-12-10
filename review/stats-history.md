---
content_id: stats-history
content_updated: 2026-12-10.v3
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: de5e581   # 內容分支 claude/project-thread-ncu4qs
---

查核對象：分支 `claude/project-thread-ncu4qs` 的 `content/統計與ML陷阱/history.md`。查證日期皆為 2026-12-10。

## 逐條查核

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | Fisher 1925《Statistical Methods for Research Workers》以相當隨意的方式提出 5% | 通過 | https://psychclassics.yorku.ca/Fisher/Methods/chap3.htm ；https://ischool.uw.edu/news/2016/12/documents-changed-world-man-who-defined-statistical-significance | **已找到原文**：Fisher 寫 P = .05 "it is convenient to take this point as a limit"。請把 York 大學的原文頁加為來源 |
| 2 | 後來硬化成 .0499 算顯著、.0501 不算 | 通過 | UW iSchool | |
| 3 | Hurlbert 1984 定義偽重複 | 通過 | https://www.zoology.ubc.ca/~bio501/R/readings/hurlbert%201984%20ecol%20monogr%20-%20pseudoreplication.pdf | |
| 4 | 調查 1960 年後 176 篇實驗研究，約 27% 犯錯；有用推論統計者 48% | 通過 | 同上 | 48/176；48/101 |
| 5 | Ioannidis 2005：發現為真的機率取決於先驗機率、檢定力、偏誤 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC1182327 | 模型另含 α，可不提 |
| 6 | 研究越小、效果越小、分析彈性越大、領域越熱門，越可能是假的 | 通過 | 同上 | 原文推論 1–6 |
| 7 | Jager & Leek 2014「認為這個模型的假設是任意的」 | **錯誤** | https://utstat.utoronto.ca/reid/sta2201s/Biostat-2014-Jager-1-12.pdf | 原文稱 Ioannidis 的論證 "plausible"，只說其假設「受到質疑」，並說自己無法估計先驗機率；沒有說假設是任意的。改成「Jager 與 Leek 用實際 p 值另行估計」即可 |
| 8 | Jager & Leek 估計生醫研究偽陽性率約 14% | 通過 | 同上 | 資料是 2000–2010 年五本頂尖醫學期刊摘要中的 p 值，建議寫「頂尖醫學期刊」 |
| 9 | Simmons 等 2011：〈When I'm Sixty-Four〉，年輕約 1.4 歲，p = .040 | 通過 | https://www.psychologicalscience.org/news/were-only-human/scientific-freedom-and-the-fountain-of-youth.html | |
| 10 | 彈性停止收資料、選依變項、共變項、刪條件，偽陽性率從 5% 升到 61% | 通過 | 同上 | |
| 11 | OSC 2015 重做 100 個研究：原研究 97% 顯著、重做 36%；效果量縮水到不到一半 | 通過 | https://dspace.library.uu.nl/bitstream/1874/329878/1/aac4716.full.pdf | **已讀原文**：摘要寫 "half the magnitude"（r 約 .403 → .197）。請把原文加為來源 |
| 12 | ASA 2016「罕見地」發表 p 值聲明 | 通過 | https://www.stat.berkeley.edu/%7Ealdous/Real_World/ASA_statement.pdf | 原文："The ASA has not previously taken positions on specific matters of statistical practice." |
| 13 | ASA 六原則（Q5 列出的內容） | 通過 | 同上；https://retractionwatch.com/2016/03/07/were-using-a-common-statistical-test-all-wrong-statisticians-want-to-fix-that/ | |
| 14 | 檢定力四要素；事後 power 與 p 值一一對應；敏感度分析 | 通過 | 使用者筆記《Box-Cox轉換與Power_Analysis》第 55–62 行 | 已核對原文 |
| 15 | 人物：Fisher（已故）；Hurlbert（生態學家） | 通過 | Fisher 原文；Hurlbert 1984 | |
| 16 | 人物：Ioannidis（史丹佛大學醫學院） | 通過 | https://med.stanford.edu/profiles/john-ioannidis | 現任醫學教授、METRICS 共同主任。S4（Wikipedia）建議換掉 |
| 17 | 人物：COS 推動 2015 計畫，共同創辦人 Brian Nosek | 通過 | https://bps.org.uk/research-digest/what-happened-when-psychologists-tried-replicate-100-previously-published-findings | |
| 18 | Q1 提示：重做不顯著也可能是重做的檢定力不夠 | 通過 | — | 推理性提示，不是事實宣稱。可補一句：OSC 重做研究刻意設計了高檢定力 |
| 19 | Q4：「例如同一個水池取十個樣本」 | 通過 | Hurlbert 1984 | 這是示意例子，原文的例子是把落葉袋都放在同一地點（Example 3）。可保留，但不要寫成 Hurlbert 自己舉的例子 |

## 要改的地方

- #7：刪「認為這個模型的假設是任意的」。Q3 提示的「被批評過於悲觀」可以保留。
- 建議：加 Fisher 原文、OSC 原文為來源；S4（Wikipedia）換成 Ioannidis 史丹佛頁與 Jager & Leek 原文。

---

## 重審（v2，2026-12-10，內容 commit aa282ae）

上方是第一輪（v1）紀錄。v2 逐條對照第一輪要改的條目並查核新增說法；未改動的條目沿用原判定。

| # | v2 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #7 | 改為 Jager & Leek 認為論證 plausible、但質疑假設；用 2000–2010 五本頂尖醫學期刊摘要 p 值估計約 14% | 通過 | https://utstat.utoronto.ca/reid/sta2201s/Biostat-2014-Jager-1-12.pdf | |
| 新 | S4、S6 換成 Jager & Leek 原文、OSC 原文；加 Ioannidis 史丹佛頁 | 通過 | 第一輪已核對 | |
| 新 | 人物表「也被批評過於悲觀（Jager 與 Leek 估計約 14%）」 | 通過 | 同上 | |

**v2 總判定：通過。** 可以登記（content_updated = 2026-12-10.v2）。

---

## 評分要點改版核對（2026-12-10.v3，2026-12-10，內容 commit de5e581）

內容策劃依 App 的要求只改了每張卡片的「評分要點」一行（以 `git diff ce518be de5e581` 確認，其他行除 `updated` 外都沒動）。逐張對照：新要點都出自同張卡片的參考答案或內文，沒有新增事實。

**判定：通過（維持）。**
