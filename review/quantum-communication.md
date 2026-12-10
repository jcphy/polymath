---
content_id: quantum-communication
content_updated: 2026-12-10.v3
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: 67dc578   # 內容分支 claude/project-thread-ncu4qs
---

查核日期 2026-12-10。

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | QKD 發金鑰不傳訊息；BB84 五步驟 | 通過 | 使用者筆記《量子通訊與單光子源》第 16–18 行；https://arxiv.org/pdf/quant-ph/0604072 | |
| 2 | 截取重送 QBER 25%；攔截比例 f 時約 25% × f | 通過 | 筆記第 20、62、65 行 | 推導正確 |
| 3 | μ = 0.1：P(0) ≈ 90.5%、P(1) ≈ 9.0%、P(≥2) ≈ 0.47%（非空中約 4.9%） | 通過 | 筆記第 96–99 行；重新計算 | 0.9048、0.0905、0.00468、0.0492 |
| 4 | PNS 攻擊描述 | 通過 | 筆記第 75–76 行 | |
| 5 | 誘騙態構想由 Hwang 2003 提出（PRL 91, 057901） | 通過 | https://arxiv.org/pdf/quant-ph/0411004 | Lo 等原文："decoy state idea first proposed by Hwang" |
| 6 | Lo、Ma、Chen 2005 給出第一個嚴謹安全分析 | 通過 | 同上 | 這是作者自述（"we give for the first time a rigorous analysis"），建議加「（作者自述）」 |
| 7 | Lo 等 2005 期刊：PRL 94, 230504 | 通過 | https://www.springerprofessional.de/prl/abstract/10.1103/PhysRevLett.94.230504 | 內容說是依記憶補的；DOI 10.1103/PhysRevLett.94.230504 存在，與標題對應 |
| 8 | 2016 年 8 月發射墨子號，潘建偉團隊；糾纏光子送到相距 1,200 公里的德令哈與麗江 | 通過 | http://quantum.ustc.edu.cn/en/node/447 | 該頁寫明衛星名 Micius（墨子） |
| 9 | 2017 *Nature* 衛星到地面誘騙態 QKD，最遠 1,200 公里、kHz 金鑰率、比 0.2 dB/km 光纖有效率高達 20 個數量級 | 通過 | https://arxiv.org/abs/1707.00542v1 | DOI 10.1038/nature23655 |
| 10 | NIST 2024-08-13：FIPS 203 ML-KEM、204 ML-DSA、205 SLH-DSA 及用途 | 通過 | https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards | |
| 11 | 常見誤解四條 | 通過 | 筆記第 23–31 行 | |
| 12 | 人物：Bennett、Brassard、Wiesner | 通過 | Brassard 2006 | |
| 13 | 人物：Won-Young Hwang 的中文名「黃元榮」 | 存疑 | — | 他是韓國學者（황원영），漢字寫法沒有找到來源，內容也註明未查證。韓國人名的漢字不能從音推，建議只寫 Won-Young Hwang |
| 14 | 人物：羅開廣（Hoi-Kwong Lo，多倫多大學）、馬雄峰、陳凱 | 通過 | Lo 等 2005 作者欄 | 三人論文發表時皆在多倫多大學。羅開廣、馬雄峰為常見中文名；若不確定可同樣只寫英文 |
| 15 | 人物：潘建偉（中國科大） | 通過 | USTC 新聞頁 | |

## 要改的地方

- #13：刪「黃元榮」，只寫 Won-Young Hwang。
- 建議：#6 加「（作者自述）」。

---

## 重審（v3，2026-12-10，內容 commit 67dc578）

| # | v3 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #13 | 拿掉「黃元榮」等中文名，人物只寫 Won-Young Hwang、Hoi-Kwong Lo、Xiongfeng Ma、Kai Chen | 通過 | 第一輪 #13 的論文作者欄 | |
| 新 | Lo、Ma、Chen 2005「第一個嚴謹的安全分析」加「（作者自述）」 | 通過 | 第一輪核對的 Lo–Ma–Chen 論文 | 歸屬清楚 |
| 評分要點 | 改為內容要點 | 通過 | 同張卡片參考答案 | 沒有新增事實 |

**v3 總判定：通過。**
