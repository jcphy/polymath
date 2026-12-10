---
id: semi-frontier
topic: 半導體產業
status: 待審
updated: 2026-12-10.v2
sources:
  - id: S1
    type: 網站
    citation: TSMC, Advanced Technology（N2、N2P、A16、A14 官方技術頁，2026-12 擷取）
    url: https://www.tsmc.com/english/dedicatedfoundry/technology/platform_HPC_tech_advancedTech
  - id: S2
    type: 網站
    citation: TechSpot, 2025-12, TSMC's 2nm N2 process officially enters volume production
    url: https://www.techspot.com/news/110755-tsmc-2nm-n2-process-officially-enters-volume-production.html
  - id: S3
    type: 網站
    citation: ASML, 2024, 5 things you should know about High NA EUV lithography
    url: https://www.asml.com/en/company/stories/2024/5-things-high-na-euv
  - id: S4
    type: 網站
    citation: Tom's Hardware, 2023-08-04, Nvidia: GPU supply issues involve packaging, not chip wafers
    url: https://www.tomshardware.com/news/nvidia-gpu-supply-packaging-chip-wafers
  - id: S5
    type: 網站
    citation: TrendForce, 2025-09-01, 2Q25 foundry revenue surges 14.6% to record high, TSMC's market share hits 70%
    url: https://www.trendforce.com/presscenter/news/20250901-12691.html
  - id: S6
    type: 網站
    citation: IEEE Spectrum, How the father of FinFETs helped save Moore's law
    url: https://spectrum.ieee.org/how-the-father-of-finfets-helped-save-moores-law
---

## 重點

電晶體已經小到「縮小本身」不再自動帶來好處，前沿的進步來自四個方向：**電晶體結構、供電方式、微影、封裝**。

### 1. 電晶體結構：從 FinFET 到 GAA 奈米片

- FinFET 的閘極從三面包住通道（見 history.md）。[S6]
- 台積電 N2 是它第一個閘極環繞（gate-all-around, GAA）奈米片電晶體的製程：閘極包住堆疊的水平通道，控制電流更好、漏電更少。2025 年第四季在高雄的 Fab 22 開始量產。[S2] 台積電官網也寫 N2 已於 2025 年進入量產。[S1]
- 官方數字：與 N3E 相比，N2P（沿用 N2 的設計規則）同功耗下速度快 18%，或同速度下功耗低 36%，邏輯密度 1.2 倍。[S1]

### 2. 供電：把電源線搬到晶圓背面

- 傳統晶片的電源線和訊號線擠在晶圓正面的同一堆金屬層裡。
- 台積電 A16 結合奈米片電晶體與「Super Power Rail」背面供電：把供電移到背面，讓出正面的佈線空間給訊號，並降低 IR drop（壓降）。目標 2026 年可量產；與 N2P 相比，速度快 8–10% 或功耗低 15–20%。[S1]

### 3. 微影：High-NA EUV

- EUV 用 13.5 奈米的光（最先進的 DUV 是 193 奈米）。ASML 的 NXE 系統數值孔徑（NA）是 0.33，新的 EXE 系統提高到 0.55，可印出 8 奈米的關鍵尺寸（NXE 是 13 奈米）。[S3]
- Intel 在 2023 年 12 月收到第一台 High-NA 系統的模組；ASML 預期客戶 2025–2026 年進入大量生產。[S3]

### 4. 封裝：AI 晶片的真正瓶頸之一

- 2023 年，Nvidia 主管表示 AI GPU 供應的限制在**封裝**，而不是 GPU 晶片本身；Nvidia 的 H 系列 GPU 使用台積電的 2.5D CoWoS（Chip-on-Wafer-on-Substrate）封裝，製程步驟多、精度要求高。台積電當時估計要約一年半才能消化封裝的積壓。[S4]
- 意義：晶片性能不再只看電晶體多小，而是看能不能把多顆晶片（運算晶片、記憶體）緊密地封在一起。（CoWoS 的具體結構，例如矽中介層與 HBM 的擺放，本檔未從可靠來源確認，不做成卡片。）

### 5. 市場結構

- 2025 年第二季，全球晶圓代工營收創新高 417 億美元；台積電約 302 億美元、市占 70.2%，第二名三星 7.3%，之後是中芯 5.1%、聯電 4.4%、格芯 3.9%。[S5]

## 人物與機構

- 台積電：N2、A16 與 CoWoS 的開發者，2025 年第二季代工市占約七成。[S1][S5]
- ASML：EUV 與 High-NA EUV 微影機的製造商。[S3]
- Intel：第一家收到 High-NA EUV 系統的客戶。[S3]
- Nvidia：AI GPU 對先進封裝產能的主要需求者。[S4]

## 卡片

### Q1（層級 1）
- 問題：電晶體從 FinFET 走到 GAA，差在哪裡？台積電哪個製程開始用 GAA？
- 參考答案：FinFET 的閘極包住通道三面；GAA 的閘極完全包住堆疊的水平奈米片通道，控制更好、漏電更少。台積電從 N2 開始採用，2025 年第四季量產。
- 評分要點：FinFET 閘極包三面、GAA 完全包住；GAA 用堆疊的水平奈米片通道；台積電從 N2（2 奈米）開始
- 提示：每一代結構改變，目的都一樣：讓閘極更能「管住」越來越短的通道。
- 出處：[S1][S2][S6]

### Q2（層級 1）
- 問題：2023 年 AI GPU 缺貨，主要卡在哪一個環節？
- 參考答案：先進封裝（台積電的 CoWoS），而不是 GPU 晶片本身的晶圓產能。
- 評分要點：瓶頸在先進封裝（CoWoS）；不是晶圓產能
- 提示：Nvidia 主管當時說，問題不在 GPU，而在板子上某些元件的積壓。
- 出處：[S4]

### Q3（層級 2）
- 問題：「背面供電」想解決什麼問題？台積電哪個製程導入？
- 參考答案：傳統上電源線和訊號線擠在正面的金屬層，互相搶空間、壓降大；背面供電把電源移到晶圓背面，讓正面專心走訊號、降低 IR drop。台積電在 A16（Super Power Rail）導入，目標 2026 年。
- 評分要點：電源線和訊號線分開；電源移到晶圓背面、降低壓降；台積電 A16 導入
- 提示：A16 相對 N2P 的目標是功耗低 15–20%。
- 出處：[S1]

### Q4（層級 2）
- 問題：High-NA EUV 的「NA」提高了多少？帶來什麼好處？
- 參考答案：數值孔徑從 0.33 提高到 0.55，可印出的關鍵尺寸從 13 奈米縮到 8 奈米，能減少多重曝光、簡化製程。
- 評分要點：數值孔徑從 0.33 提高到 0.55；解析度更好、關鍵尺寸從 13 縮到 8 奈米；減少多重曝光
- 提示：光的波長沒變，仍是 13.5 奈米，改的是光學系統。
- 出處：[S3]

### Q5（層級 3）
- 問題：2025 年第二季晶圓代工市占前三名是誰？台積電大約多少？
- 參考答案：台積電約 70.2%，三星約 7.3%，中芯約 5.1%。
- 評分要點：台積電約七成（70.2%）；三星約 7.3%；中芯約 5.1%
- 提示：第二名三星的市占（7.3%）約只有台積電的十分之一。
- 出處：[S5]
