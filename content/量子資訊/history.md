---
id: quantum-history
topic: 量子資訊
status: 待審
updated: 2026-12-10.v2
sources:
  - id: S1
    type: 論文
    citation: Brassard, G., 2006, Brief history of quantum cryptography: A personal perspective, arXiv:quant-ph/0604072
    url: https://arxiv.org/pdf/quant-ph/0604072
  - id: S2
    type: 論文
    citation: Shor, P. W., 1994/1997, Algorithms for quantum computation: Discrete logarithms and factoring（FOCS 1994；擴充版 SIAM J. Computing 1997, arXiv:quant-ph/9508027）
    url: https://arxiv.org/pdf/quant-ph/9508027.pdf
  - id: S3
    type: 論文
    citation: Preskill, J., 2018, Quantum computing in the NISQ era and beyond, Quantum, 2, 79
    url: https://arxiv.org/abs/1801.00862
  - id: S4
    type: 網站
    citation: NPR, 2019-10-23, Google claims to achieve quantum supremacy — IBM pushes back（Arute et al., 2019, Nature 574, 505–510）
    url: https://www.npr.org/2019/10/23/772710977/google-claims-to-achieve-quantum-supremacy-ibm-pushes-back
  - id: S5
    type: 網站
    citation: Nobel Prize in Physics 2022 press release（Aspect, Clauser, Zeilinger）
    url: https://www.nobelprize.org/prizes/physics/2022/press-release/
  - id: S6
    type: 網站
    citation: Nobel Prize in Physics 2025 summary（Clarke, Devoret, Martinis）
    url: https://www.nobelprize.org/prizes/physics/2025/summary/
  - id: S7
    type: 筆記
    citation: 使用者筆記《量子計算基礎_量子位元平台與量子糾錯》第 1 節（演算法、Feynman 的動機）
    url: Obsidian Vault/Notes/量子計算基礎_量子位元平台與量子糾錯.md
---

## 重點

### 一條時間線

- **約 1970：一篇被退稿的點子。** Stephen Wiesner 還是研究生時提出「共軛編碼」（量子鈔票等想法），投稿被 IEEE 退稿；Charles Bennett 保留了一份並四處提起，這篇論文直到 1983 年才發表。[S1]
- **1982 前後：Feynman 的動機。** 用量子系統來模擬量子系統，這是量子計算最初的動機，也被普遍認為最可能最早有實用價值的應用（分子、材料）。[S7]（Feynman 原始論文本檔未直接核對，只依使用者筆記。）
- **1984：BB84。** Bennett 與 Brassard 在印度班加羅爾的 IEEE 研討會發表量子金鑰分發協定 BB84。[S1] 1989 年 10 月，他們做出第一次秘密量子傳輸，距離 32.5 公分。[S1]
- **1994：Shor 演算法。** Shor 證明量子電腦可以在多項式時間內分解質因數與計算離散對數，直接威脅 RSA 等公開金鑰加密。[S2]
- **2018：NISQ。** Preskill 提出「含雜訊的中等規模量子」（NISQ）時代一詞：幾十到幾百個沒有糾錯的量子位元，能做些什麼仍不確定。[S3]
- **2019：「量子霸權」之爭。** Google 宣稱 53 個量子位元的 Sycamore 處理器在 200 秒內完成一項隨機取樣任務，估計最好的超級電腦要約一萬年；IBM 隨即反駁，認為經典系統可在約 2.5 天內完成。[S4]
- **2022：諾貝爾物理獎頒給糾纏。** Aspect、Clauser、Zeilinger 以糾纏光子實驗、確立違反 Bell 不等式並開創量子資訊科學獲獎。[S5]
- **2025：諾貝爾物理獎頒給超導電路。** Clarke、Devoret、Martinis 以「在電路中發現巨觀量子穿隧與能量量子化」獲獎，這正是今天超導量子位元的物理基礎。[S6]

### 串起來看

前 30 年是「證明可能」（協定、演算法、Bell 實驗）；2018 年後進入「工程化」，問題變成怎麼把錯誤率壓低、怎麼擴展（見 error-correction.md）。

## 人物與機構

- Charles Bennett（IBM）與 Gilles Brassard（蒙特婁大學）：BB84 的提出者。[S1]（所屬單位為一般資料，未另行查證。）
- Peter Shor（MIT）：Shor 演算法。[S2]（所屬單位未另行查證。）
- John Preskill（加州理工學院）：命名 NISQ。[S3]
- Alain Aspect、John Clauser、Anton Zeilinger：2022 諾貝爾物理獎。[S5]
- John Clarke、Michel Devoret、John Martinis：2025 諾貝爾物理獎。[S6]

## 卡片

### Q1（層級 1）
- 問題：量子計算最早的動機是什麼？直到今天，它被認為最可能先在哪類問題上有用？
- 參考答案：用量子系統去模擬量子系統（Feynman 的想法），因為古典電腦模擬量子系統的成本隨粒子數指數成長；最可能先有用的是分子、催化劑、強關聯材料的模擬。
- 評分要點：用量子系統模擬量子系統（Feynman）；古典模擬成本隨粒子數指數成長；最可能先用在分子與材料模擬
- 提示：破解 RSA 雖然最有名，但所需的機器規模遠大於量子模擬。
- 出處：[S7]

### Q2（層級 1）
- 問題：Shor 演算法為什麼讓密碼學界緊張？
- 參考答案：它能在多項式時間內分解大整數與計算離散對數，而 RSA 與許多公開金鑰加密的安全性正建立在這些問題很難的假設上。
- 評分要點：Shor 演算法能有效分解大整數與計算離散對數；RSA 等公開金鑰加密依賴這些問題很難
- 提示：這也是 NIST 在 2024 年發布後量子密碼標準的原因（見 communication.md）。
- 出處：[S2]

### Q3（層級 2）
- 問題：2019 年 Google 的「量子霸權」實驗做了什麼？為什麼有爭議？
- 參考答案：53 個量子位元的 Sycamore 在 200 秒內完成一項隨機電路取樣任務，Google 估計超級電腦要約一萬年；IBM 反駁說經典模擬約 2.5 天就能完成。爭議在於經典方法的估計，以及這項任務本身沒有實用價值。
- 評分要點：Sycamore 完成隨機電路取樣任務；IBM 反駁經典模擬時間的估計；任務本身不實用
- 提示：「量子優勢」的比較對象是會進步的：經典演算法也會被改進。
- 出處：[S4]

### Q4（層級 2）
- 問題：NISQ 是什麼的縮寫？它描述的是什麼樣的機器？
- 參考答案：Noisy Intermediate-Scale Quantum，含雜訊的中等規模量子電腦：幾十到幾百個沒有糾錯的量子位元。
- 評分要點：Noisy Intermediate-Scale Quantum；含雜訊；中等規模；沒有糾錯
- 提示：使用者筆記指出，到目前為止，沒有糾錯的機器都還沒展示出明確、有實用價值的量子優勢。
- 出處：[S3][S7]

### Q5（層級 3）
- 問題：最近兩次和量子資訊有關的諾貝爾物理獎（2022、2025）各頒給什麼發現？
- 參考答案：2022：Aspect、Clauser、Zeilinger 的糾纏光子實驗、確立違反 Bell 不等式、開創量子資訊科學。2025：Clarke、Devoret、Martinis 在電路中發現巨觀量子穿隧與能量量子化，是超導量子位元的物理基礎。
- 評分要點：2022：糾纏光子與 Bell 不等式實驗；2025：電路中的巨觀量子穿隧與能量量子化，超導量子位元的基礎
- 提示：2025 年的獲獎研究所說的「巨觀」，是指一整個電路（含大量電子）表現得像單一量子粒子。
- 出處：[S5][S6]
