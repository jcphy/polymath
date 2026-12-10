---
id: semi-history
topic: 半導體產業
status: 待審
updated: 2026-12-10.v3
sources:
  - id: S1
    type: 網站
    citation: Computer History Museum, The Silicon Engine: A Timeline of Semiconductors in Computers（1947 電晶體、1958–59 積體電路等條目）
    url: https://www.computerhistory.org/siliconengine/timeline
  - id: S2
    type: 網站
    citation: Computer History Museum, 1965: "Moore's Law" predicts the future of integrated circuits
    url: https://www.computerhistory.org/siliconengine/moores-law-predicts-the-future-of-integrated-circuits/
  - id: S3
    type: 論文
    citation: Dennard, R. H., Gaensslen, F. H., Yu, H.-N., Rideout, V. L., Bassous, E., & LeBlanc, A. R., 1974, Design of ion-implanted MOSFET's with very small physical dimensions, IEEE Journal of Solid-State Circuits, 9(5), 256–268, doi:10.1109/JSSC.1974.1050511
    url: https://doi.org/10.1109/JSSC.1974.1050511
  - id: S7
    type: 論文
    citation: Esmaeilzadeh, H., Blem, E., St. Amant, R., Sankaralingam, K., & Burger, D., ISCA 50 retrospective（2023）of "Dark silicon and the end of multicore scaling"（ISCA 2011）
    url: https://bpb-us-w2.wpmucdn.com/sites.coecis.cornell.edu/dist/7/587/files/2023/06/ESMAEILZADEH_2011_DARK.pdf
  - id: S4
    type: 網站
    citation: IEEE Spectrum, How the father of FinFETs helped save Moore's law（胡正明）
    url: https://spectrum.ieee.org/how-the-father-of-finfets-helped-save-moores-law
  - id: S5
    type: 網站
    citation: Taiwan Insight, 2024-05-10, A short history of semiconductor technology in Taiwan during the 1970s and the 1980s
    url: https://taiwaninsight.org/2024/05/10/a-short-history-of-semiconductor-technology-in-taiwan-during-the-1970s-and-the-1980s/
  - id: S6
    type: 網站
    citation: Computer History Museum, Morris Chang 介紹頁（Honorary Council）
    url: https://computerhistory.org/profile/morris-chang-honorary-council/
  - id: S8
    type: 年報
    citation: TSMC, 2024 Annual Report, p.19（"to never compete with its customers"）
    url: https://investor.tsmc.com/static/annualReports/2024/english/ebook/files/basic-html/page19.html
---

## 重點

### 1. 從電晶體到積體電路

- 1947 年貝爾實驗室做出第一個電晶體；1958–1959 年德州儀器的 Kilby 與 Fairchild 的 Noyce 分別做出積體電路，把多個元件做在同一塊半導體上。[S1]（本條只依 CHM 年表的條目標題，細節未逐一核對。）

### 2. 摩爾定律：一個經驗觀察，不是物理定律

- 1965 年，時任 Fairchild 研發主管的 Gordon Moore 在《Electronics》雜誌發表〈Cramming more components onto integrated circuits〉。他用 1959 到 1964 年的五個資料點，預測每顆晶片上的元件數每 12 個月翻倍，到 1975 年可達 65,000 個。[S2]
- 1975 年，已在 Intel 的 Moore 在 IEDM 把速度修正為「每兩年翻倍」。「摩爾定律」這個名字是 Carver Mead 取的。[S2]

### 3. Dennard 縮放與它的終結

- 1974 年 Dennard 等人的論文提出 MOSFET 的縮放規則：尺寸、電壓等依同一比例縮小。一般的推論是電晶體縮小時**功率密度大致不變**，所以可以塞進更多電晶體又不變熱。[S3]（原文 Table I 列出功率密度的縮放因子為 1。）
- 2000 年代初期起，這個好處逐漸消失（ISCA 回顧文說「32 奈米以下」的元件已拿不到）：功率不再跟著等比例下降。產業轉向多核心，但功率限制讓晶片上一部分必須關著，這部分叫「暗矽」（dark silicon）。[S7]
- 關鍵區分：摩爾定律（電晶體數量）還在走，Dennard 縮放（每顆電晶體越小越省電）先停了。

### 4. 讓電晶體繼續縮小：FinFET

- 1995 年 DARPA 啟動計畫延續摩爾定律，胡正明提出把通道立起來像魚鰭、讓閘極從三面包住通道的 FinFET；到 2000 年計畫結束時，他的團隊已做出可製造的元件。[S4]
- 約十年後 FinFET 進入量產，第一家是 Intel（2011 年）。[S4] 下一步是閘極四面包覆的 GAA（見 frontier.md）。
- 胡正明也曾離開柏克萊三年擔任台積電技術長，2004 年回到柏克萊；他主導的 BSIM 電晶體模型成為業界標準。[S4]

### 5. 台灣的路徑與晶圓代工模式

- 1976 年起，在孫運璿、潘文淵等人推動下，工研院選擇 RCA 為技術來源，興建示範工廠，1977 年底已能生產電子錶與音樂卡用的 IC，良率超過 70%。[S5]
- 1980 年工研院把部分團隊與技術分出，成立聯電；新竹科學園區 1979 年啟用。[S5]
- 1987 年張忠謀（時任工研院院長）創立台積電，推動「專業晶圓代工」：一座對所有人開放的獨立晶圓廠，讓晶片設計者不必自建工廠、專心做電路與系統設計。[S5][S6] Philips 是創始投資者之一（Taiwan Insight 記為投資 27.5%）。[S5]（各來源對 Philips 股權比例與出資形式的說法不一，不確定。）
- 這個模式讓沒有工廠的 IC 設計公司（fabless）得以出現；到 1988 年前後，示範工廠的人才也流向華邦等公司，封測則有日月光，形成產業聚落而不是只靠一兩家公司。[S5]

## 人物與機構

- Gordon Moore（Fairchild、Intel 共同創辦人）：摩爾定律。[S2]
- Robert Dennard：Dennard 縮放論文的第一作者。[S3]
- 胡正明（柏克萊，曾任台積電技術長）：FinFET 與 BSIM。[S4]
- 張忠謀：台積電創辦人，晶圓代工模式的開創者；之前在德州儀器任職 25 年，曾主管其全球半導體業務。[S6]
- 孫運璿、潘文淵：推動台灣 IC 技術移轉的關鍵人物。[S5]

## 卡片

### Q1（層級 1）
- 問題：摩爾定律說的是什麼？它是物理定律嗎？
- 參考答案：晶片上的電晶體數大約每兩年翻倍（1965 年原本說每年，1975 年修正為兩年）。它是經驗觀察與產業目標，不是物理定律。
- 評分要點：電晶體數定期翻倍；1965 年說每年、1975 年修正為每兩年；是經驗觀察與產業目標，不是物理定律
- 提示：Moore 1965 年只用了五個資料點來外推。
- 出處：[S2]

### Q2（層級 1）
- 問題：台積電的「晶圓代工」模式和 Intel 傳統的做法有什麼不同？為什麼重要？
- 參考答案：台積電只幫客戶製造晶片，不設計自有品牌產品，不和客戶競爭；Intel 傳統上自己設計也自己製造。代工模式讓沒有工廠的 IC 設計公司得以存在。
- 評分要點：台積電只製造、不設計自有品牌產品；不和客戶競爭；讓沒有工廠的 IC 設計公司得以存在
- 提示：沒有工廠的 IC 設計公司（fabless）能夠出現，靠的就是這種代工模式。
- 出處：[S5][S6][S8]

### Q3（層級 2）
- 問題：「Dennard 縮放」是什麼？它在什麼時候、為什麼失效？
- 參考答案：電晶體尺寸與電壓等比例縮小，功率密度大致不變，所以晶片可以更密又不更熱。2000 年代初期起這個好處逐漸消失，功率不再跟著下降，產業轉向多核心，並出現必須關掉一部分的「暗矽」。
- 評分要點：尺寸與電壓等比例縮小、功率密度大致不變；2000 年代初期起功率降不下來；產業轉向多核心與暗矽
- 提示：所以「摩爾定律沒死」和「單核心不再變快」可以同時成立。
- 出處：[S3][S7]

### Q4（層級 2）
- 問題：FinFET 解決了什麼問題？誰提出的？
- 參考答案：電晶體太小時，平面閘極控制不住通道、漏電嚴重；FinFET 把通道立起來，閘極從三面包住，控制力更好。由柏克萊的胡正明團隊在 DARPA 計畫中提出並做出元件，2011 年 Intel 首先量產。
- 評分要點：平面閘極控制不住短通道、漏電嚴重；FinFET 讓閘極三面包住通道；胡正明團隊提出，2011 年 Intel 首先量產
- 提示：胡正明也當過台積電技術長，並主導業界標準的 BSIM 電晶體模型。
- 出處：[S4]

### Q5（層級 3）
- 問題：台灣半導體產業在台積電之前有哪些關鍵步驟？
- 參考答案：1976 年起工研院向 RCA 引進技術、建示範工廠（1977 年底量產錶用 IC）；1979 年新竹科學園區啟用；1980 年工研院分出團隊成立聯電；1987 年才成立台積電。
- 評分要點：工研院向 RCA 技術移轉、建示範工廠；1979 年新竹科學園區啟用；1980 年分出聯電
- 提示：張忠謀在工研院院長任內創立台積電。
- 出處：[S5][S6]
