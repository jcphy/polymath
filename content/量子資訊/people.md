---
id: quantum-people
topic: 量子資訊
status: 待審
updated: 2026-12-10.v2
sources:
  - id: S1
    type: 網站
    citation: Nobel Prize in Physics 2022 press release
    url: https://www.nobelprize.org/prizes/physics/2022/press-release/
  - id: S2
    type: 網站
    citation: Nobel Prize in Physics 2025 summary
    url: https://www.nobelprize.org/prizes/physics/2025/summary/
  - id: S3
    type: 論文
    citation: Brassard, G., 2006, Brief history of quantum cryptography, arXiv:quant-ph/0604072
    url: https://arxiv.org/pdf/quant-ph/0604072
  - id: S4
    type: 論文
    citation: Preskill, J., 2018, Quantum computing in the NISQ era and beyond, Quantum, 2, 79
    url: https://arxiv.org/abs/1801.00862
  - id: S5
    type: 網站
    citation: Harvard OTD, 2023-12, Researchers create first logical quantum processor
    url: https://otd.harvard.edu/news/researchers-create-first-logical-quantum-processor
  - id: S6
    type: 網站
    citation: DARPA Quantum Benchmarking Initiative 計畫頁（截至 2026-10-08）
    url: https://www.darpa.mil/research/programs/quantum-benchmarking-initiative
  - id: S7
    type: 論文
    citation: Google Quantum AI, 2024, Quantum error correction below the surface code threshold, arXiv:2408.13687
    url: https://arxiv.org/abs/2408.13687
  - id: S8
    type: 網站
    citation: The Quantum Insider, 2026-06-02, Microsoft reports advances in Majorana 2
    url: https://thequantuminsider.com/2026/06/02/microsoft-reports-advances-in-majorana-2-following-debate-over-last-years-topological-claims/
  - id: S9
    type: 網站
    citation: USTC 量子資訊實驗室新聞：China's quantum satellite achieves 'spooky action' at record distance
    url: http://quantum.ustc.edu.cn/en/node/447
  - id: S10
    type: 筆記
    citation: 使用者筆記《量子計算基礎_量子位元平台與量子糾錯》第 4 節（公司總覽、跨平台合作、台灣）
    url: Obsidian Vault/Notes/量子計算基礎_量子位元平台與量子糾錯.md
---

## 重點

### 學者

| 人物 | 為什麼值得認識 |
|---|---|
| Charles Bennett 與 Gilles Brassard | BB84 協定（1984）與第一次量子金鑰傳輸（1989）。[S3] |
| John Preskill（加州理工） | 命名 NISQ，也是量子糾錯理論的重要人物。[S4] |
| Aspect、Clauser、Zeilinger | 2022 諾貝爾物理獎：糾纏光子與 Bell 不等式。[S1] |
| Clarke、Devoret、Martinis | 2025 諾貝爾物理獎：電路中的巨觀量子穿隧，超導量子位元的基礎。[S2] |
| Mikhail Lukin（哈佛） | 中性原子邏輯量子處理器（2023，最多 48 個邏輯量子位元）。[S5] |
| 潘建偉（中國科大） | 墨子號衛星：1,200 公里糾纏分發與衛星 QKD。[S9] |

### 公司與團隊（依路線）

| 路線 | 值得追蹤 | 為什麼 |
|---|---|---|
| 超導 | Google Quantum AI | Willow：首次清楚展示低於表面碼閾值。[S7] |
| 超導 | IBM | DARPA QBI Stage C；2029 年 Starling 路線圖。[S6] |
| 拓撲 | Microsoft | Majorana 2（2026）；DARPA QBI Stage C；同時與其他平台合作。[S6][S8][S10] |
| 離子 | IonQ、Quantinuum | IonQ 在 QBI Stage C，Quantinuum 在 Stage B。[S6] |
| 中性原子 | QuEra、Atom Computing | QuEra 與哈佛合作；Atom Computing 在 QBI Stage C。[S5][S6] |
| 矽自旋 | Diraq、Quantum Motion、Silicon Quantum Computing | 和半導體製程最接近；Diraq 在 Stage C。[S6] |
| 光子 | PsiQuantum、Xanadu | PsiQuantum 在 Stage C，Xanadu 在 Stage B。[S6] |

### 台灣

使用者筆記提到中研院有自製超導量子晶片，台積電與半導體供應鏈在矽自旋與低溫 CMOS 上可能有潛在優勢。[S10]（這兩點本檔沒有找到一手來源，不確定，不做成卡片；可在半導體主題中再查。）

## 人物與機構

見上方表格。

## 卡片

### Q1（層級 1）
- 問題：說出兩家走不同路線的量子計算公司，並說明它們各走哪條路線。
- 參考答案：例如 Google 與 IBM（超導）、Microsoft（拓撲）、IonQ 與 Quantinuum（離子）、QuEra 與 Atom Computing（中性原子）、PsiQuantum（光子）、Diraq（矽自旋）。
- 評分要點：兩家公司；各自的路線（例如 Google 超導、IonQ 離子）
- 提示：DARPA QBI 的 Stage C 名單橫跨了五種路線。
- 出處：[S6]

### Q2（層級 2）
- 問題：如果想追蹤「量子糾錯」最新進展，有哪兩個團隊的結果是近年里程碑？
- 參考答案：Google Quantum AI 的 Willow（首次清楚展示低於表面碼閾值）；哈佛 Lukin 團隊與 QuEra 的中性原子邏輯處理器。
- 評分要點：Google Quantum AI 的 Willow；哈佛 Lukin 團隊與 QuEra 的中性原子邏輯處理器
- 提示：兩者分別代表超導與中性原子兩條路線。
- 出處：[S5][S7]

### Q3（層級 2）
- 問題：與矽自旋量子位元最相關的公司有哪些？為什麼這條路線和半導體產業特別有關？
- 參考答案：Diraq、Quantum Motion、Silicon Quantum Computing（以及 Intel）。因為元件可以用 CMOS 製程與既有晶圓廠製造，理論上最容易大量擴展。
- 評分要點：Diraq、Quantum Motion、Silicon Quantum Computing 或 Intel；與 CMOS 製程相容
- 提示：Diraq 已進入 DARPA QBI 的最後階段。
- 出處：[S6][S10]
