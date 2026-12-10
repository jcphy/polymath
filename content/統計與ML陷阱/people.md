---
id: stats-ml-people
topic: 統計與 ML 陷阱
status: 待審
updated: 2026-12-10.v4
sources:
  - id: S1
    type: 網站
    citation: Stanford Profiles, John P.A. Ioannidis（史丹佛大學醫學院教授頁）
    url: https://med.stanford.edu/profiles/john-ioannidis
  - id: S2
    type: 網站
    citation: BPS Research Digest, What happened when psychologists tried to replicate 100 previously published findings（開放科學中心、Brian Nosek）
    url: https://bps.org.uk/research-digest/what-happened-when-psychologists-tried-replicate-100-previously-published-findings
  - id: S3
    type: 網站
    citation: Association for Psychological Science, 2011, Scientific "freedom" and the Fountain of Youth
    url: https://www.psychologicalscience.org/news/were-only-human/scientific-freedom-and-the-fountain-of-youth.html
  - id: S4
    type: 論文
    citation: Kriegeskorte, N., et al., 2009, Circular analysis in systems neuroscience, Nature Neuroscience, 12(5), 535–540
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC2841687
  - id: S5
    type: 論文
    citation: Kapoor, S., & Narayanan, A., 2023, Leakage and the reproducibility crisis in machine-learning-based science, Patterns, 4(9), 100804
    url: https://collaborate.princeton.edu/en/publications/leakage-and-the-reproducibility-crisis-in-machine-learning-based-/
  - id: S6
    type: 論文
    citation: Marek, S., et al., 2022, Reproducible brain-wide association studies require thousands of individuals, Nature, 603, 654–660
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8991999
  - id: S7
    type: 論文
    citation: Varoquaux, G., 2018, Cross-validation failure, NeuroImage, 180, 68–77
    url: https://ar5iv.labs.arxiv.org/html/1706.07581
  - id: S8
    type: 論文
    citation: Geirhos, R., et al., 2020, Shortcut learning in deep neural networks, Nature Machine Intelligence, 2, 665–673
    url: https://arxiv.org/abs/2004.07780v3
  - id: S9
    type: 論文
    citation: Wasserstein, R. L., & Lazar, N. A., 2016, The ASA's statement on p-values, The American Statistician, 70(2), 129–133
    url: https://tandfonline.com/doi/full/10.1080/00031305.2016.1154108
  - id: S10
    type: 網站
    citation: Harvard T.H. Chan School of Public Health, 2025, Measuring a life well lived（COS 託管全球興盛研究資料）
    url: https://hsph.harvard.edu/news/measuring-a-life-well-lived/
  - id: S11
    type: 網站
    citation: UC Berkeley School of Information, 2026-07-28, Sayash Kapoor joins UC Berkeley（到任新聞）
    url: https://www.ischool.berkeley.edu/news/2026/sayash-kapoor-joins-uc-berkeley-focus-artificial-intelligence
  - id: S12
    type: 論文
    citation: Jager, L. R., & Leek, J. T., 2014, An estimate of the science-wise false discovery rate and application to the top medical literature, Biostatistics, 15(1), 1–12
    url: https://utstat.utoronto.ca/reid/sta2201s/Biostat-2014-Jager-1-12.pdf
---

## 重點

### 再現性運動

| 人物／機構 | 為什麼值得認識 |
|---|---|
| John Ioannidis（史丹佛大學醫學院） | 2005 年〈為什麼大多數已發表的研究發現是錯的〉，用先驗機率、檢定力與偏誤解釋偽陽性；也被批評過於悲觀（Jager 與 Leek 估計約 14%）。[S1][S12] |
| Brian Nosek 與開放科學中心（COS） | 推動 2015 年心理學 100 個研究的大型重複；COS 也替全球興盛研究託管公開資料。[S2][S10] |
| Simmons、Nelson、Simonsohn | 「研究者自由度」與披頭四示範，讓 p-hacking 成為人人知道的詞。[S3] |
| Ronald Wasserstein（美國統計學會） | 2016 年 ASA p 值聲明的第一作者。[S9] |

### 神經影像方法學

| 人物 | 為什麼值得認識 |
|---|---|
| Nikolaus Kriegeskorte | 2009 年指出 fMRI 頂尖期刊論文中約四成有循環分析（double dipping）。[S4] |
| Scott Marek、Nico Dosenbach 等 | 2022 年用 5 萬人資料證明腦—行為關聯研究需要數千人。[S6] |
| Gaël Varoquaux | 提醒 100 個樣本的交叉驗證誤差約 ±10%。[S7] |

### ML 評估與可信度

| 人物 | 為什麼值得認識 |
|---|---|
| Arvind Narayanan（普林斯頓）與 Sayash Kapoor（論文發表時在普林斯頓，已獲聘為加州大學柏克萊分校資訊學院助理教授，2027 年 7 月到任） | 系統性整理 ML 研究中的 8 類資料洩漏，提出模型資訊表。[S5][S11] |
| Robert Geirhos 等 | 提出「捷徑學習」這個統一框架。[S8] |

## 人物與機構

見上方三張表。

## 卡片

### Q1（層級 1）
- 問題：如果你想追蹤「研究可不可信」這個議題，有哪個機構和哪位學者值得關注？
- 參考答案：例如開放科學中心（Brian Nosek）、John Ioannidis；ML 方面可以關注 Narayanan（普林斯頓）與 Kapoor（已獲聘柏克萊，2027 年 7 月到任）。
- 評分要點：開放科學中心（Brian Nosek）；John Ioannidis；Narayanan 與 Kapoor
- 提示：開放科學中心也替全球興盛研究託管公開資料，和幸福感主題連得起來。
- 出處：[S1][S2][S5][S10][S11]

### Q2（層級 2）
- 問題：神經影像領域中，「樣本太小」與「double dipping」各有一篇代表性的警示論文，作者是誰？
- 參考答案：樣本太小：Marek 等人（2022，*Nature*）；double dipping：Kriegeskorte 等人（2009，*Nature Neuroscience*）。
- 評分要點：樣本太小：Marek 等人（2022）；double dipping：Kriegeskorte 等人（2009）
- 提示：兩篇的共同訊息是「樣本內的結果會高估樣本外的表現」。
- 出處：[S4][S6]

### Q3（層級 2）
- 問題：Narayanan 與 Kapoor 對 ML 研究提出的「模型資訊表」要作者論證哪三件事？
- 參考答案：訓練與測試資料乾淨分開、特徵是正當的（不含由答案衍生的資訊）、測試集的分佈符合想推論的對象。
- 評分要點：訓練與測試乾淨分開；特徵正當；測試分佈符合推論對象
- 提示：第三件正是 Zech 等人肺炎模型跨院失靈的原因。
- 出處：[S5]
