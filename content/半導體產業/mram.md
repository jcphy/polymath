---
id: semi-mram
topic: 半導體產業
status: 待審
updated: 2026-12-10.v3
sources:
  - id: S1
    type: 網站
    citation: TSMC Research, MRAM 研究發表頁（2019–2023 年 SOT-MRAM 成果摘要，2026-12 擷取）
    url: https://research.tsmc.com/chinese/research/memory/mram/publish-time-1.html
  - id: S2
    type: 論文
    citation: Krizakova, V., Perumkunnil, M., Couet, S., Gambardella, P., & Garello, K., 2022, Spin-orbit torque switching of magnetic tunnel junctions for memory application, Journal of Magnetism and Magnetic Materials, 562, 169692（arXiv:2207.11974）
    url: https://arxiv.org/abs/2207.11974
  - id: S3
    type: 論文
    citation: Garello, K., Yasin, F., Hody, H., Couet, S., et al., 2019, Manufacturable 300mm platform solution for field-free switching SOT-MRAM, Symposium on VLSI Technology（doi:10.23919/VLSIT.2019.8776537；arXiv:1907.08012）
    url: https://arxiv.org/abs/1907.08012
  - id: S4
    type: 新聞稿
    citation: ITRI（工研院）, 2024-01-16, ITRI and TSMC collaborate on advancing high-speed computing with SOT-MRAM, PR Newswire
    url: https://prnewswire.com/news-releases/itri-and-tsmc-collaborate-on-advancing-high-speed-computing-with-sot-mram-302036439.html
  - id: S5
    type: 論文
    citation: Dieny, B., Prejbeanu, I. L., Garello, K., Gambardella, P., et al., 2020, Opportunities and challenges for spintronics in the microelectronic industry, Nature Electronics, 3, 446–459（arXiv:1908.10584）
    url: https://arxiv.org/abs/1908.10584
  - id: S6
    type: 筆記
    citation: 使用者筆記《Field-free 切換方案》（field-free 機制分類，整理自 Lopez-Dominguez, Shao & Khalili Amiri 的回顧）
    url: Obsidian Vault/Notes/TSMC/field free switching/Field-free 切換方案.md
---

## 重點

這一項和使用者自己的研究最近：自旋軌道力矩磁阻記憶體（SOT-MRAM），以及產品化最大的門檻之一「不用外加磁場的切換」（field-free switching）。

### 1. SOT 和 STT 差在哪

- STT-MRAM 的磁穿隧接面（MTJ）只有兩個端點，讀和寫走同一條路徑，寫入電流要穿過薄薄的穿隧層，容易誤寫、讀取干擾和穿隧層劣化。[S2]
- SOT-MTJ 有三個端點，**讀和寫的路徑分開**：寫入電流走底下的重金屬（或其他自旋源）軌道，不穿過穿隧層，因此在次奈秒操作下也能延長元件壽命。[S2]
- 代價是面積：SOT 位元格通常要兩個選擇電晶體，比兩端點的 STT 單元大。[S2]
- 定位：SOT 讓 MRAM 有機會進入接近 CPU 時脈速度的應用，也就是快取記憶體。[S2] 台積電研究頁也寫 SOT-MRAM 有機會比傳統 6T-SRAM 更密、更省電，並以 <2 ns 的二元記憶體為目標（這是目標，不是已量產的數字）。[S1]

### 2. 為什麼需要「field-free」

- 磁化垂直於膜面（PMA）的 SOT 元件，要確定性切換，通常需要一個靜態的面內磁場來打破對稱。[S2]
- 在記憶體單元旁放磁場源，對微縮和密度都是問題，所以產品需要不靠外加磁場的方案。[S2]
- 使用者筆記整理的機制類型：形狀或梯度、面內 MTJ、反鐵磁交換偏壓、STT 輔助、低對稱晶體自旋源。[S6]

### 3. 產業與研究機構的進展

- **imec（2019）**：在 300 mm 晶圓上、用 CMOS 相容製程，做出可量產的 field-free SOT-MRAM 平台，場分量與 SOT/MTJ 疊層可以分開優化，整片晶圓都達到可靠的次奈秒切換與低寫入功率。[S3]
- **台積電研究（2019–2023）**：[S1]
  - 2019：W/CoFeB/MgO 結構在 400°C 以上仍保有垂直磁異向性，PMA 提升約 100%，遠高於 Ta 基結構。
  - 2020：比較 Pt、β-W、BiSe 等自旋源，結論是「高自旋霍爾電導率＋適中片電阻」較佳。
  - 2022：8Kb SOT-MRAM 陣列，field-free 切換 1 ns；鎢基通道材料自旋霍爾角約 0.6，室溫保存遠超過 10 年，耐久度 7×10¹² 次。
  - 2023：雙 MTJ 的 SOT-MRAM 結構，寫入 10 ns。
- **台積電與工研院（IEDM 2023）**：共同發表 SOT-MRAM 陣列晶片，單元速度可達 10 ns，功耗約同類 STT-MRAM 產品的 1%，陣列採記憶體內運算架構。[S4]
- 歐洲 SpinFactory 聯盟的回顧把自旋電子學進入微電子業的方向分成四軸：非揮發記憶體、磁感測器、微波元件、超越 CMOS 的邏輯。[S5]

### 4. 和使用者研究的接點

- 台積電研究頁「高 SHC＋適中片電阻」的結論，正是評估新自旋源材料（例如拓撲半金屬）時的取捨。[S1]
- 低對稱晶體自旋源是 field-free 的一條路線。[S6]

## 人物與機構

- imec（比利時）：Kevin Garello 等人的 300 mm field-free SOT-MRAM 平台。[S3]
- 台積電研究：SOT-MRAM 材料、陣列與 field-free 切換。[S1]
- 工研院（ITRI）：與台積電合作 SOT-MRAM 陣列，IEDM 2023 發表。[S4]
- Pietro Gambardella（ETH Zürich）與 Kevin Garello：SOT 切換回顧的共同作者。[S2]（所屬單位依一般資料，本檔來源未寫明，不確定，不做成卡片。）

## 卡片

### Q1（層級 1）
- 問題：SOT-MRAM 和 STT-MRAM 最大的結構差異是什麼？這帶來什麼好處？
- 參考答案：SOT-MTJ 有三個端點，讀和寫的路徑分開；寫入電流不穿過穿隧層，所以比較不會誤寫、讀取干擾或劣化穿隧層，在次奈秒操作下壽命也較長。
- 評分要點：SOT-MTJ 三個端點、讀寫路徑分開；寫入電流不穿過穿隧層；較少誤寫、讀取干擾與穿隧層劣化
- 提示：STT 的 MTJ 只有兩個端點。
- 出處：[S2]

### Q2（層級 1）
- 問題：垂直磁化的 SOT 元件，為什麼需要「field-free」切換方案？
- 參考答案：要確定性切換通常需要一個面內磁場打破對稱；在記憶體單元旁放磁場源不利於微縮和密度，所以產品需要不靠外加磁場的方法。
- 評分要點：垂直磁化切換需要面內磁場打破對稱；單元旁放磁場源不利微縮與密度
- 提示：問題不在物理上做不到，而在量產時放不下額外的磁場源。
- 出處：[S2]

### Q3（層級 2）
- 問題：台積電研究在 2022 年發表的 SOT-MRAM 陣列有哪些關鍵數字？
- 參考答案：8Kb 陣列，field-free 切換 1 ns；鎢基通道材料的自旋霍爾角約 0.6；室溫保存遠超過 10 年，耐久度 7×10¹² 次。
- 評分要點：8Kb 陣列；field-free 切換 1 ns；鎢基通道材料；保存超過 10 年、耐久度 7×10¹² 次
- 提示：通道材料是鎢基的。
- 出處：[S1]

### Q4（層級 2）
- 問題：imec 2019 年的 field-free SOT-MRAM 研究，重點為什麼在「300 mm」？
- 參考答案：因為它是在 300 mm 晶圓上、用 CMOS 相容製程做出來的，代表有量產可能；而且整片晶圓都達到可靠的次奈秒切換與低寫入功率。
- 評分要點：300 mm 是量產產線的晶圓尺寸；CMOS 相容製程；整片晶圓次奈秒切換、低寫入功率
- 提示：實驗室小晶片做得出來，和產線晶圓上整片都做得出來，是兩回事。
- 出處：[S3]

### Q5（層級 3）
- 問題：台積電研究比較多種 SOT 自旋源後，認為好材料要具備哪兩個特性？為什麼不是只看自旋霍爾電導率？
- 參考答案：高自旋霍爾電導率＋適中的片電阻。（以下為推論，來源只給結論：）只看 SHC 的話，電阻太高的材料會讓寫入時的功耗變大，所以兩者要一起取捨。
- 評分要點：高自旋霍爾電導率；適中的片電阻；兩者需要一起取捨
- 提示：比較的材料包括 Pt、β-W 和 BiSe。
- 出處：[S1]
