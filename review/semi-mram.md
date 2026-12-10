---
content_id: semi-mram
content_updated: 2026-12-10.v3
reviewed: 2026-12-10
reviewed_commit: d55a63f   # 內容分支 claude/project-thread-ncu4qs
verdict: 通過
---

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | STT 兩端點、讀寫同路徑，易誤寫、讀取干擾、穿隧層劣化 | 通過 | https://arxiv.org/pdf/2207.11974 | "the shared reading/writing path also increases susceptibility to erroneous writing" |
| 2 | SOT-MTJ 三端點、讀寫路徑分開；寫入電流不穿過穿隧層，次奈秒操作下延長壽命 | 通過 | 同上 | "the SOT-MTJ device has three terminals and separate reading and writing paths" |
| 3 | SOT 位元格要兩個選擇電晶體、比 STT 大 | 通過 | 同上 | "larger footprint compared to a 2-terminal STT cell"、"two selector transistors" |
| 4 | SOT 可進入接近 CPU 時脈的應用（快取） | 通過 | 同上（摘要與第三部分） | |
| 5 | 台積電研究頁：比 6T-SRAM 更密、更省電，目標 <2 ns | 通過 | https://research.tsmc.com/chinese/research/memory/mram/publish-time-1.html | 原文 "high-speed (<2ns) binary memory solutions that can be significantly denser than conventional 6T-SRAM" |
| 6 | PMA 的 SOT 切換需要面內磁場打破對稱；單元旁放磁場源不利微縮與密度 | 通過 | arXiv:2207.11974 | "represents a problem for downscaling and device density" |
| 7 | field-free 機制類型（形狀或梯度、面內 MTJ、反鐵磁交換偏壓、STT 輔助、低對稱晶體自旋源） | 通過 | 使用者筆記《Field-free 切換方案》〈機制整理〉 | 已在 Notes 資料夾核對 |
| 8 | imec 2019：300 mm、CMOS 相容、場分量與疊層分開優化、整片晶圓次奈秒切換與低寫入功率 | 通過 | https://arxiv.org/abs/1907.08012 | 作者單位 "imec, 3001 Leuven, Belgium"（PDF 首頁）；VLSI 2019 |
| 9 | 台積電研究 2019：W/CoFeB/MgO 在 400°C 以上保有 PMA，「比 Ta 基結構提升約 100%」 | **錯誤** | 台積電研究頁（同 #5） | 摘要寫的是：優化 Mg 氧化與介面 dust layer 後，W/CoFeB/MgO 的 PMA "enhanced by about 100%, which is much higher than that in Ta-based structures"。100% 是相對於未優化的 W 基結構，不是相對 Ta。請改為「PMA 提升約 100%，遠高於 Ta 基結構」 |
| 10 | 2020：比較 Pt、β-W、BiSe；結論是高 SHC＋適中片電阻 | 通過 | 同上 | 這篇作者以史丹佛為主（Shan X. Wang 團隊，含台積電研究人員），列在台積電研究頁。結論來自其 2T-1MTJ 建模框架（面內 type Y），再拿 Pt、β-W、Bi_xSe_(1-x) 做比較 |
| 11 | 2022：8Kb 陣列、field-free 1 ns、鎢基通道 SHA 約 0.6、室溫保存遠超過 10 年、耐久 7×10¹² | 通過 | 同上 | 一致；這篇與工研院共同發表 |
| 12 | 2023：雙 MTJ SOT-MRAM、寫入 10 ns | 通過 | 同上 | "10ns write speed" |
| 13 | 台積電與工研院 IEDM 2023：「單元寫入約 10 ns」、功耗約 STT-MRAM 的 1%、記憶體內運算 | **存疑** | https://www.prnewswire.com/news-releases/itri-and-tsmc-collaborate-on-advancing-high-speed-computing-with-sot-mram-302036439.html | 1%、IEDM 2023、記憶體內運算都一致。但新聞稿說的是單元 "reaching speeds as rapid as 10 nanoseconds"，沒有說是寫入時間。請改為「運作速度可達 10 ns」 |
| 14 | SpinFactory 回顧的四軸：非揮發記憶體、磁感測器、微波元件、超越 CMOS 邏輯 | 通過 | https://arxiv.org/abs/1908.10584 | "Review written by the SpinFactory European Consortium" |
| 15 | Gambardella（ETH Zürich）所屬單位 | 通過 | — | 內容自註不確定且未做成卡片，依 CHECKLIST 慣例判通過 |
| 16 | Q5 參考答案中標明「推論」的部分（電阻太高會讓寫入功耗變大） | 通過 | 同 #10 | 已明確標成推論，物理上合理。提醒：「適中」也表示太低不是最好，這段推論只說了高的一側；可保留 |
| 17 | Q1–Q4 參考答案與評分要點 | 通過 | 同上各條 | |

## 要改的地方

- #9：2019 年 PMA 的「約 100%」改成相對於未優化結構，並說它遠高於 Ta 基結構。
- #13：工研院新聞稿的 10 ns 寫成「運作速度可達 10 ns」，不要寫「寫入」。

---

## 重審（v3，2026-12-10，內容 commit d55a63f）

以 `git diff 67dc578 d55a63f` 確認只改了下列條目；其餘沿用原判定。

| # | v3 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #9 | 「PMA 提升約 100%，遠高於 Ta 基結構」 | 通過 | 台積電研究頁 2019 摘要 | |
| #13 | 「單元速度可達 10 ns」 | 通過 | ITRI 新聞稿 | |

**v3 總判定：通過。**
