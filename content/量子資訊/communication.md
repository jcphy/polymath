---
id: quantum-communication
topic: 量子資訊
status: 待審
updated: 2026-12-10.v2
sources:
  - id: S1
    type: 筆記
    citation: 使用者筆記《量子通訊與單光子源》（BB84 流程、常見誤解、截取重送、PNS、QBER、誘騙態）
    url: Obsidian Vault/Notes/量子通訊與單光子源.md
  - id: S2
    type: 論文
    citation: Brassard, G., 2006, Brief history of quantum cryptography: A personal perspective, arXiv:quant-ph/0604072
    url: https://arxiv.org/pdf/quant-ph/0604072
  - id: S3
    type: 論文
    citation: Lo, H.-K., Ma, X., & Chen, K., 2005, Decoy state quantum key distribution, Physical Review Letters, 94, 230504（arXiv:quant-ph/0411004；文中將誘騙態構想歸於 Hwang, 2003, PRL 91, 057901）
    url: https://arxiv.org/pdf/quant-ph/0411004
  - id: S4
    type: 論文
    citation: Liao, S.-K., et al., 2017, Satellite-to-ground quantum key distribution, Nature, 549, 43–47（arXiv:1707.00542）
    url: https://arxiv.org/abs/1707.00542v1
  - id: S5
    type: 網站
    citation: USTC 量子資訊實驗室新聞（轉載 Science 報導）：China's quantum satellite achieves 'spooky action' at record distance
    url: http://quantum.ustc.edu.cn/en/node/447
  - id: S6
    type: 網站
    citation: NIST, 2024-08-13, NIST releases first 3 finalized post-quantum encryption standards
    url: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards
---

## 重點

### 1. QKD 做的是「發金鑰」，不是「傳訊息」

量子金鑰分發（QKD）讓 Alice 與 Bob 建立共享的秘密金鑰；訊息本身另外用這把金鑰加密，經一般通道傳送。[S1]

**BB84 流程**（Bennett 與 Brassard，1984）[S1][S2]：
1. Alice 隨機選位元與基底，編碼在光子上送出。
2. Bob 隨機選基底量測。
3. 雙方透過**已認證**的古典通道比對基底，只留下基底相同的（sifting）。
4. 抽一部分比對，估計量子位元錯誤率（QBER）。
5. 錯誤太高就放棄；否則做錯誤更正與隱私放大。

### 2. 竊聽為什麼會留下痕跡：截取重送的 25%

Eve 不知道 Alice 用哪個基底。在 Alice 與 Bob 基底相同的事件中：Eve 猜對基底（50%）就重送正確的態；猜錯（50%）就重送另一個基底的態，Bob 有 50% 會得到錯誤位元。所以全部攔截時 QBER = 50% × 50% = **25%**；只攔截比例 f 時約 25% × f。[S1]

### 3. 雷射不是單光子源：PNS 攻擊與誘騙態

- 衰減雷射是相干態，光子數服從 Poisson 分佈。平均光子數 μ = 0.1 時：沒有光子約 90.5%、一個光子約 9.0%、兩個以上約 0.47%（佔非空脈衝的約 4.9%）。[S1]
- **光子數分裂（PNS）攻擊**：多光子脈衝中，Eve 可以留下一個光子、讓其他通過，等基底公布後再量測，理想上不增加錯誤率。[S1]
- **誘騙態**：隨機改變脈衝強度，比較不同強度的偵測率與錯誤率，估計單光子成分的貢獻，藉此抓出 PNS。構想由 Hwang（2003）提出，Lo、Ma 與 Chen（2005）給出第一個嚴謹的安全分析。[S3] 因此許多實用 QKD 用衰減雷射就夠了，不一定需要真正的單光子源。[S1]

### 4. 前沿：衛星與距離

- 光纖損耗限制了地面 QKD 的距離。2016 年 8 月中國發射量子科學實驗衛星（墨子號），由中國科大潘建偉團隊主導，把糾纏光子對同時送到相距 1,200 公里的德令哈與麗江地面站。[S5]
- 2017 年同團隊在 *Nature* 報告衛星到地面的誘騙態 QKD，距離最遠 1,200 公里、金鑰率達 kHz 等級；作者估計比同長度光纖（0.2 dB/km 損耗）有效率高達 20 個數量級。[S4]

### 5. QKD 不等於後量子密碼（PQC）

- PQC 是在**古典電腦**上執行、設計來抵抗量子攻擊的演算法。[S1]
- NIST 在 2024 年 8 月 13 日發布前三個 PQC 標準：FIPS 203（ML-KEM，原 CRYSTALS-Kyber，用於一般加密）、FIPS 204（ML-DSA，原 CRYSTALS-Dilithium，數位簽章）、FIPS 205（SLH-DSA，原 SPHINCS+，數位簽章的備援，數學基礎不同）。[S6]

### 6. 常見誤解（使用者筆記整理）[S1]

- 量子通訊不能超光速傳訊：糾纏本身不能傳訊，隱形傳態也需要古典通道。
- QKD 不是「絕對無法破解」：安全證明依賴假設，實際裝置有旁通道（例如偵測器致盲）。
- 古典通道必須認證，否則有中間人攻擊；所以 QKD 仍需要古典密碼學。
- 有錯誤不一定代表有人竊聽，但安全分析保守地把所有錯誤都算給 Eve。

## 人物與機構

- Charles Bennett 與 Gilles Brassard：BB84。[S2]
- Stephen Wiesner：共軛編碼，量子密碼學的思想源頭。[S2]
- 黃元榮（Won-Young Hwang）與羅開廣（Hoi-Kwong Lo，多倫多大學）、馬雄峰、陳凱：誘騙態 QKD。[S3]（中文姓名為慣用譯名，未另行查證。）
- 潘建偉（中國科學技術大學）：墨子號衛星量子通訊實驗。[S5]
- NIST：後量子密碼標準化。[S6]

## 卡片

### Q1（層級 1）
- 問題：QKD 用量子態傳的是訊息本身嗎？它的安全性從哪裡來？
- 參考答案：不是，QKD 傳的是用來產生金鑰的量子態，訊息另外用金鑰加密。安全性來自不可複製定理與量測擾動：竊聽者在不知道基底時量測，會留下可偵測的錯誤。
- 評分要點：QKD 傳的是產生金鑰的量子態，不是訊息；竊聽會留下可偵測的錯誤
- 提示：古典通道還是必須認證，否則有中間人攻擊。
- 出處：[S1]

### Q2（層級 1）
- 問題：QKD 和後量子密碼（PQC）有什麼不同？
- 參考答案：QKD 用量子物理分發金鑰，需要量子通道與特殊硬體；PQC 是在古典電腦上執行、設計來抵抗量子攻擊的數學演算法，例如 NIST 2024 年發布的 ML-KEM、ML-DSA、SLH-DSA。
- 評分要點：QKD 靠量子物理與特殊硬體；PQC 是在古典電腦上跑的數學演算法
- 提示：Shor 演算法威脅的是現在的公開金鑰加密，這就是 PQC 急迫的原因。
- 出處：[S1][S6]

### Q3（層級 2）
- 問題：如果 Eve 對所有光子做截取重送，Bob 篩選後的錯誤率是多少？怎麼算出來的？
- 參考答案：25%。Eve 有 50% 機率猜錯基底，猜錯時重送的態讓 Bob 有 50% 得到錯誤位元，50% × 50% = 25%。
- 評分要點：錯誤率 25%；Eve 猜錯基底 50%；猜錯時 Bob 得到錯誤位元 50%
- 提示：只攔截一部分 f 時，QBER 約是 25% × f。
- 出處：[S1]

### Q4（層級 2）
- 問題：用衰減雷射做 QKD 有什麼漏洞？誘騙態怎麼解決？
- 參考答案：雷射脈衝的光子數是 Poisson 分佈，偶爾有多光子脈衝，Eve 可以分走一個光子而不增加錯誤率（PNS 攻擊）。誘騙態隨機改變脈衝強度，比較各強度的偵測率與錯誤率，估計單光子部分的貢獻，揭露 PNS。
- 評分要點：多光子脈衝讓 PNS 攻擊可行；誘騙態隨機改變強度、比對偵測率與錯誤率
- 提示：μ = 0.1 時，非空脈衝中約 4.9% 含兩個以上光子。
- 出處：[S1][S3]

### Q5（層級 3）
- 問題：墨子號衛星的兩個代表性實驗是什麼？
- 參考答案：把糾纏光子對同時送到相距 1,200 公里的德令哈與麗江地面站；以及衛星到地面的誘騙態 QKD，距離最遠 1,200 公里、金鑰率達 kHz 等級。
- 評分要點：糾纏光子分發到相距 1,200 公里的兩個地面站；衛星到地面的誘騙態 QKD
- 提示：作者估計同長度光纖的效率要低到 20 個數量級。
- 出處：[S4][S5]
