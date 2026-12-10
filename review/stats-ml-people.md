---
content_id: stats-ml-people
content_updated: 2026-12-10.v4
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: 67dc578   # 內容分支 claude/project-thread-ncu4qs
---

查核對象：分支 `claude/project-thread-ncu4qs` 的 `content/統計與ML陷阱/people.md`。查證日期皆為 2026-12-10。

## 逐條查核

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | Ioannidis（史丹佛醫學院）；2005 論文；被批評過於悲觀 | 通過 | https://med.stanford.edu/profiles/john-ioannidis ；https://pmc.ncbi.nlm.nih.gov/articles/PMC1182327 ；https://utstat.utoronto.ca/reid/sta2201s/Biostat-2014-Jager-1-12.pdf | S1 是 Wikipedia，請換成這些來源 |
| 2 | Nosek 與 COS 推動 2015 年 100 個研究的重複 | 通過 | https://bps.org.uk/research-digest/what-happened-when-psychologists-tried-replicate-100-previously-published-findings | |
| 3 | COS 替全球興盛研究託管公開資料 | 通過 | https://www.gallup.com/file/660158/Global%20Flourishing%20Study%20Press%20Release.pdf | Gallup 新聞稿明寫 COS 託管資料。S10（哈佛新聞頁）只說資料公開，建議改引新聞稿 |
| 4 | Simmons、Nelson、Simonsohn：研究者自由度與披頭四示範 | 通過 | https://www.psychologicalscience.org/news/were-only-human/scientific-freedom-and-the-fountain-of-youth.html | 「讓 p-hacking 成為人人知道的詞」是評價，可接受 |
| 5 | Wasserstein（美國統計學會）：ASA 聲明第一作者 | 通過 | https://www.stat.berkeley.edu/%7Ealdous/Real_World/ASA_statement.pdf | 時任 ASA 執行長 |
| 6 | Kriegeskorte：fMRI 頂尖期刊約四成有循環分析 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC2841687 | |
| 7 | Marek、Dosenbach：5 萬人資料，需要數千人 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8991999 | |
| 8 | Varoquaux：100 樣本誤差約 ±10% | 通過 | https://ar5iv.labs.arxiv.org/html/1706.07581 | |
| 9 | Narayanan 與 Kapoor「（普林斯頓）」：8 類洩漏、模型資訊表 | **錯誤** | https://press.princeton.edu/books/hardcover/9780691249131/ai-snake-oil | 研究內容正確；但 Kapoor 現為加州大學柏克萊分校資訊學院助理教授，不在普林斯頓。Q1 參考答案「普林斯頓的 Narayanan 與 Kapoor」同樣要改 |
| 10 | Geirhos 等提出捷徑學習框架 | 通過 | https://arxiv.org/abs/2004.07780v3 | |
| 11 | Q2：Marek 2022 *Nature*；Kriegeskorte 2009 *Nature Neuroscience* | 通過 | 同上各篇 | |
| 12 | Q3：模型資訊表三件事 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856 | |

## 要改的地方

- #9：Kapoor 的單位（表格與 Q1 都要改）。
- 建議：S1 換成一手來源；S10 改引 GFS 新聞稿。

---

## 重審（v2，2026-12-10，內容 commit aa282ae）

上方是第一輪（v1）紀錄。v2 逐條對照第一輪要改的條目並查核新增說法；未改動的條目沿用原判定。

| # | v2 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #9 | Kapoor「現為加州大學柏克萊分校資訊學院助理教授」 | **錯誤** | https://www.ischool.berkeley.edu/news/2026/sayash-kapoor-joins-uc-berkeley-focus-artificial-intelligence | **這是我第一輪給錯的資訊。** 柏克萊 2026-07-28 的新聞寫他的職位 "will start in July 2027"。第一輪我依普林斯頓大學出版社的作者介紹寫「現為」，沒有查到到任日期。正確寫法：「已獲聘為柏克萊資訊學院助理教授，2027 年 7 月到任」，目前仍不能寫成現職 |
| 新 | Ioannidis 改引史丹佛頁與 Jager & Leek 原文 | 通過 | 第一輪已核對 | |

**v2 總判定：退回。** 表格中「2026 年起任」與 Q1「Kapoor（現於柏克萊）」都要改成 2027 年 7 月到任。

---

## 重審（v4，2026-12-10，內容 commit 67dc578）

| # | v4 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| Kapoor | 「已獲聘為加州大學柏克萊分校資訊學院助理教授，2027 年 7 月到任」（表格與 Q1 參考答案同步） | 通過 | https://www.ischool.berkeley.edu/news/2026/sayash-kapoor-joins-uc-berkeley-focus-artificial-intelligence | 與柏克萊新聞 "will start in July 2027" 一致 |
| 評分要點 | 改為以「；」分隔的內容要點 | 通過 | 同張卡片的參考答案與內文 | 各要點都出自參考答案，沒有新增事實 |

**v4 總判定：通過。**
