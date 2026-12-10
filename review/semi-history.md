---
content_id: semi-history
content_updated: 2026-12-10.v3
reviewed: 2026-12-10
reviewed_commit: d55a63f   # 內容分支 claude/project-thread-ncu4qs
verdict: 通過
---

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | 1947 貝爾實驗室第一個電晶體；1958 Kilby（TI）、1959 Noyce（Fairchild）積體電路 | 通過 | https://www.computerhistory.org/siliconengine/timeline | 年表條目：1947 "Invention of the Point-Contact Transistor"、1958 "All Semiconductor 'Solid Circuit' is Demonstrated"、1959 "Practical Monolithic Integrated Circuit Concept Patented"。內容自註「只依條目標題」，判定不受影響 |
| 2 | Moore 1965 任 Fairchild 研發主管，《Electronics》〈Cramming more components onto integrated circuits〉；1959–1964 五個資料點；每 12 個月翻倍；1975 年達 65,000 個 | 通過 | https://www.computerhistory.org/siliconengine/moores-law-predicts-the-future-of-integrated-circuits/ | 逐項一致 |
| 3 | 1975 年 IEDM 修正為每兩年翻倍；Carver Mead 命名 | 通過 | 同上 | 1975 年 Moore 已在 Intel（1968 年共同創辦）|
| 4 | Dennard 1974，IEEE JSSC 9(5) 256–268；功率密度大致不變 | 通過 | https://www.eng.auburn.edu/~agrawvd/COURSE/READING/LOWP/Design%20of%20ion-implanted%20MOSFETs%20with%20very%20small%20physical%20dimensions.pdf | **可解除「不確定」**：原文 Table I 列 "Power density VI/A 1"，內文寫 "the power density remains constant"。不是後人的通俗總結，是原文 |
| 5 | 2000 年代初期起 Dennard 好處消失（32 奈米以下）；轉向多核心；暗矽定義 | 通過 | https://sites.coecis.cornell.edu/isca50retrospective/files/2023/06/ESMAEILZADEH_2011_DARK.pdf | 原文："In the early 2000s, the decline and eventual end of Dennard scaling benefits (for devices below 32nm) became clear"。ISCA@50 回顧集（2023）由網址路徑確認 |
| 6 | 1995 DARPA 計畫；FinFET 閘極三面包住；2000 年計畫結束時做出可製造元件 | 通過 | https://spectrum.ieee.org/how-the-father-of-finfets-helped-save-moores-law | DARPA 1995 年中啟動 "25-nm Switch" |
| 7 | 約十年後量產，第一家 Intel 2011 | 通過 | 同上 | |
| 8 | 胡正明任台積電技術長三年，2004 年回柏克萊；BSIM 成業界標準 | 通過 | 同上 | |
| 9 | 1976 孫運璿、潘文淵推動，工研院選 RCA；示範工廠 1977 年底生產電子錶與音樂卡 IC，良率超過 70% | 通過 | https://taiwaninsight.org/2024/05/10/a-short-history-of-semiconductor-technology-in-taiwan-during-the-1970s-and-the-1980s/ | 原文 "ICs for electronic watches and melody cards"；潘文淵曾在 RCA 任職、向時任經濟部長孫運璿提案 |
| 10 | 1980 分出聯電；1979 新竹科學園區啟用 | 通過 | 同上 | |
| 11 | 1987 張忠謀（時任工研院院長）創立台積電；專業晶圓代工、讓設計者不必自建工廠 | 通過 | 同上；https://computerhistory.org/profile/morris-chang-honorary-council/ | Taiwan Insight：1985 年受邀任工研院院長；CHM："Chang founded ... TSMC in 1987"、"dedicated silicon foundry" |
| 12 | Philips 投資 27.5% | 通過 | Taiwan Insight（同上） | 原文 "agreed to invest 27.5% of the new company with cash"。內容自註其他來源說法不一，屬「不確定」慣例 |
| 13 | 1988 年前後人才流向華邦；封測有日月光；fabless 得以出現 | 通過 | Taiwan Insight（同上） | |
| 14 | 張忠謀在 TI 任職 25 年、主管全球半導體業務 | 通過 | CHM 張忠謀頁 | "From 1958 to 1983"；"group vice president for its worldwide semiconductor business" |
| 15 | Q2 參考答案：台積電「不設計自有品牌產品，不和客戶競爭」 | **存疑** | https://investor.tsmc.com/static/annualReports/2024/english/ebook/files/basic-html/page19.html | 說法本身正確：台積電 2024 年報寫 1987 年承諾 "to never compete with its customers"，且 "has never designed manufactured or marketed any integrated circuits or IC devices under its own name"。但這張卡片標的出處 [S5][S6] 都沒有這句（Taiwan Insight 沒提，CHM 只說 "dedicated foundry"）。請把台積電年報加進 sources，Q2 出處加上它 |
| 16 | Q1、Q3、Q4、Q5 參考答案與評分要點 | 通過 | 同上各條 | 評分要點都出自參考答案 |

## 要改的地方

- #15：Q2 加上台積電年報作為出處（建議 citation：TSMC, 2024 Annual Report, p.19；url 如上）。
- 可選：#4 可以拿掉「本檔未從原文逐字確認」的註記，改引原文 Table I。

---

## 重審（v3，2026-12-10，內容 commit d55a63f）

以 `git diff 67dc578 d55a63f` 確認只改了下列條目；其餘沿用原判定。

| # | v3 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #15 | Q2 出處加上台積電 2024 年報（S8） | 通過 | https://investor.tsmc.com/static/annualReports/2024/english/ebook/files/basic-html/page19.html | |
| #4 | Dennard 解除不確定，改註「原文 Table I 功率密度縮放因子為 1」 | 通過 | Dennard 1974 原文 | |

**v3 總判定：通過。**
