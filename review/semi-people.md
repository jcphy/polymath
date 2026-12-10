---
content_id: semi-people
content_updated: 2026-12-10.v3
reviewed: 2026-12-10
reviewed_commit: d55a63f   # 內容分支 claude/project-thread-ncu4qs
verdict: 通過
---

人物與機構多與 history、frontier、mram 重疊，已在該三份紀錄逐條核對，這裡只列本檔的說法。

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | Moore 1965 在 Fairchild、1975 在 Intel 修正；Carver Mead 命名 | 通過 | CHM Moore's Law 頁（見 semi-history #2–3） | |
| 2 | Dennard 1974 論文第一作者 | 通過 | Dennard 1974 原文 | |
| 3 | 胡正明：FinFET（DARPA 1995–2000）、BSIM、台積電技術長三年、2004 回柏克萊 | 通過 | IEEE Spectrum（見 semi-history #6–8） | |
| 4 | 張忠謀：TI 25 年、主管全球半導體業務；1987 創台積電；Q3「創立時是工研院院長」「只替別人製造、不設計自己的晶片」 | 通過 | CHM 張忠謀頁；Taiwan Insight | CHM "dedicated silicon foundry" 支持「只替別人製造」 |
| 5 | 孫運璿、潘文淵推動工研院向 RCA 技術移轉 | 通過 | Taiwan Insight | |
| 6 | 工研院：示範工廠、1980 分出聯電、IEDM 2023 與台積電合作 SOT-MRAM | 通過 | Taiwan Insight；ITRI 新聞稿 | |
| 7 | 台積電 2Q25 市占 70.2% | 通過 | TrendForce | |
| 8 | ASML：第一套 High-NA EUV 交給 Intel | 通過 | ASML 2024 | 嚴格說是第一套系統的「模組」，2023 年 12 月 |
| 9 | Nvidia：2023 瓶頸在先進封裝 | 通過 | Tom's Hardware | |
| 10 | imec 比利時、2019 300 mm field-free 平台 | 通過 | arXiv:1907.08012 | "imec, 3001 Leuven, Belgium" |
| 11 | Q5 參考答案：工研院與台積電「寫入約 10 ns」 | **存疑** | ITRI 新聞稿（見 semi-mram #13） | 新聞稿只說速度可達 10 ns，沒說寫入。請改為「速度可達 10 ns」 |
| 12 | Q1–Q4 與評分要點 | 通過 | 同上 | |

## 要改的地方

- #11：Q5 參考答案的「寫入約 10 ns」改為「速度可達 10 ns」，與 mram.md 同步。

---

## 重審（v3，2026-12-10，內容 commit d55a63f）

以 `git diff 67dc578 d55a63f` 確認只改了下列條目；其餘沿用原判定。

| # | v3 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #11 | Q5「速度可達 10 ns」 | 通過 | ITRI 新聞稿 | 與 mram.md 同步 |

**v3 總判定：通過。**
