---
id: quantum-platforms
topic: 量子資訊
status: 待審
updated: 2026-12-10.v3
sources:
  - id: S1
    type: 筆記
    citation: 使用者筆記《量子計算基礎_量子位元平台與量子糾錯》第 1、2、4 節與附錄二（平台原理、優缺點、保真度約略數字）
    url: Obsidian Vault/Notes/量子計算基礎_量子位元平台與量子糾錯.md
  - id: S2
    type: 網站
    citation: DARPA, Quantum Benchmarking Initiative 計畫頁（Stage B／C 名單，頁面註明截至 2026-10-08）
    url: https://www.darpa.mil/research/programs/quantum-benchmarking-initiative
  - id: S3
    type: 網站
    citation: The Quantum Insider, 2026-06-02, Microsoft reports advances in Majorana 2 following debate over last year's topological claims
    url: https://thequantuminsider.com/2026/06/02/microsoft-reports-advances-in-majorana-2-following-debate-over-last-years-topological-claims/
  - id: S4
    type: 網站
    citation: Retraction Watch, 2021-03-08, Authors retract Nature Majorana paper, apologize for "insufficient scientific rigour"
    url: https://retractionwatch.com/2021/03/08/authors-retract-nature-majorana-paper-apologize-for-insufficient-scientific-rigour
  - id: S5
    type: 網站
    citation: IonQ, 2025-09-17, IonQ completes acquisition of Oxford Ionics
    url: https://investors.ionq.com/news/news-details/2025/IonQ-Completes-Acquisition-of-Oxford-Ionics-Rapidly-Accelerating-Its-Quantum-Computing-Roadmap/default.aspx
  - id: S6
    type: 網站
    citation: Harvard Office of Technology Development, 2023-12, Researchers create first logical quantum processor（Bluvstein et al., 2023, Nature）
    url: https://otd.harvard.edu/news/researchers-create-first-logical-quantum-processor
---

## 重點

### 1. 好的量子位元要看哪些指標

相干時間（T1、T2）、閘保真度（雙位元閘通常是瓶頸）、閘速度、連接性、可擴展性。真正可用的操作次數，看的是閘速度與相干時間的比值。[S1]

### 2. 五條主要路線（依使用者筆記整理）[S1]

| | 原理 | 優點 | 瓶頸 | 代表 |
|---|---|---|---|---|
| **超導** | 約瑟夫森接面 + 電容形成非諧振子（transmon），微波控制，約 10 mK | 閘快（數十奈秒）、沿用微影製程、生態系最成熟 | 相干時間約百微秒級、佈線與冷凍空間、只有近鄰連接 | Google、IBM、Rigetti、AWS、IQM |
| **矽自旋** | 量子點或磷施體中單一電子的自旋 | 元件極小（約 100 nm）、與 CMOS 製程相容、可在約 1 K 運作 | 規模仍小、均勻性與良率 | Intel、Diraq、Quantum Motion、Silicon Quantum Computing |
| **拓撲** | Majorana 零能模，資訊非局域儲存 | 若成功，硬體本身就抗雜訊 | 最不成熟、爭議最大 | Microsoft |
| **囚禁離子** | 電磁場囚禁的離子，透過共享振動模做雙位元閘 | 原子天生相同、保真度最高、全對全連接 | 閘慢（微秒到毫秒）、單阱離子數有限 | Quantinuum、IonQ |
| **中性原子** | 光鑷陣列捕捉原子，Rydberg 態做雙位元閘 | 可擴展到數千顆、原子可移動重排、不需稀釋冷凍機 | 閘慢、原子會遺失需補充 | QuEra、Atom Computing、Pasqal、Infleqtion |

另有光子路線（PsiQuantum、Xanadu）：常溫、易傳輸，但光子之間不易互動。[S1]

### 3. 近期值得注意的事件

- **中性原子的邏輯處理器**：2023 年 12 月，哈佛 Lukin 團隊與 MIT、QuEra 在 *Nature* 發表可編碼最多 48 個邏輯量子位元的處理器，使用銣原子陣列。[S6]
- **離子路線的整併**：IonQ 於 2025 年 9 月完成併購英國的 Oxford Ionics。[S5]
- **拓撲路線的起伏**：
  - 2018 年 Delft 的 Kouwenhoven 團隊在 *Nature* 發表「量子化 Majorana 電導」，2021 年撤稿。作者承認的是未說明的電荷跳動修正與圖軸標錯，並表示「科學嚴謹度不足」；「排除了矛盾數據」則是 Frolov 與 Mourik 的指控。[S4]
  - 2026 年 6 月，Microsoft 發布 Majorana 2：把超導體從鋁換成鉛，拓撲能隙約 70 µeV（先前約 30 µeV），奇偶壽命從先前的約 1–12 毫秒提升到 20 秒以上；Microsoft 把可擴展量子電腦目標提前到 2029 年。報導指出這仍是原型結構，更複雜的糾錯操作是之後的工作，技術論文也還沒經過同儕審查。[S3]
- **DARPA 量子基準計畫（QBI）**：目標是判斷 2033 年前能否做出「運算價值超過成本」的實用規模量子電腦。截至 2026 年 10 月 8 日，進入最後的 Stage C 的有 Atom Computing、Diraq、IBM、IonQ、Microsoft、PsiQuantum；Stage B 有 Nord Quantique、Photonic、Quantinuum、Quantum Motion、QuEra、Silicon Quantum Computing、Xanadu。[S2] 這份名單是目前判斷各路線可信度的重要外部參考。

### 4. 讀保真度數字的陷阱 [S1]

- 是平均、中位數，還是最好的那一對？
- 是單獨測一對，還是整顆晶片同時運作（有串擾）？
- 有沒有包含製備與量測誤差（SPAM）？
- 是物理錯誤率還是邏輯錯誤率？是每個糾錯週期還是每個邏輯操作？

### 和使用者研究的連結

矽自旋量子位元的物理語言（自旋軌道耦合、自旋操控與讀取）和自旋電子學高度重疊；拓撲量子位元與拓撲半金屬（如 RhGe）同屬拓撲物理家族，但拓撲量子位元需要的是拓撲超導中的準粒子，不是半金屬的能帶拓撲。[S1]

## 人物與機構

- Mikhail Lukin（哈佛）：中性原子邏輯量子位元的主要推動者，與 QuEra 合作。[S6]
- Leo Kouwenhoven（Delft，曾受雇於 Microsoft）：Majorana 研究先驅，2018 年論文 2021 年撤稿。[S4]
- Sergey Frolov 與 Vincent Mourik：發現 2018 年 Majorana 論文資料不一致的研究者。[S4]

## 卡片

### Q1（層級 1）
- 問題：說出三種量子位元平台，並各講一個優點。
- 參考答案：例如超導（閘快、製程成熟）、囚禁離子（保真度最高、全對全連接）、中性原子（可擴展到數千顆、原子可移動）、矽自旋（元件小、與 CMOS 相容）、拓撲（理論上硬體抗雜訊）。
- 評分要點：三種平台；每種一個優點（例如超導閘快、離子保真度高、中性原子可擴展）
- 提示：沒有一個平台在所有指標上都贏，這就是為什麼大家路線不同。
- 出處：[S1]

### Q2（層級 1）
- 問題：拓撲量子位元的賣點是什麼？為什麼它也是爭議最大的路線？
- 參考答案：資訊非局域地存在一對分開的 Majorana 之間，局部雜訊難以破壞，錯誤率理論上可以很低。爭議在於 Majorana 的實驗訊號難以和其他現象區分，2018 年的關鍵論文還在 2021 年撤稿；2026 年的 Majorana 2 仍是原型，技術論文尚未經同儕審查。
- 評分要點：資訊非局域儲存、理論上硬體層級抗雜訊；Majorana 實驗證據仍有爭議
- 提示：Majorana 2 的進步是工程面的（奇偶壽命變長），不是證明 Majorana 存在。
- 出處：[S1][S3][S4]

### Q3（層級 2）
- 問題：如果想知道哪些量子計算公司的路線比較可信，有哪個外部評估可以參考？目前最後階段有哪些公司？
- 參考答案：DARPA 的量子基準計畫（QBI），目標是評估 2033 年前能否做出實用規模的量子電腦。截至 2026 年 10 月，Stage C 有 Atom Computing、Diraq、IBM、IonQ、Microsoft、PsiQuantum。
- 評分要點：DARPA 量子基準計畫（QBI）；Stage C 的公司名單
- 提示：Stage C 的經費上限是 3 億美元，Stage B 是 1,500 萬美元。
- 出處：[S2]

### Q4（層級 2）
- 問題：一家公司宣稱「雙量子位元閘保真度 99.9%」，你會追問哪些問題？
- 參考答案：是平均還是最好的一對？是整顆晶片同時運作還是單獨測？有沒有包含製備與量測誤差？是物理還是邏輯錯誤率？
- 評分要點：平均還是最好的一對；整顆晶片同時運作還是單獨測；是否含製備與量測誤差；物理還是邏輯錯誤率
- 提示：這和統計主題中「只報最好的結果」是同一種偏誤。
- 出處：[S1]

### Q5（層級 3）
- 問題：Microsoft 的 Majorana 2 相較於 Majorana 1，改了什麼材料？量化的進步是什麼？
- 參考答案：把超導體從鋁換成鉛；拓撲能隙從約 30 µeV 提高到約 70 µeV，奇偶壽命從約 1–12 毫秒提高到 20 秒以上。
- 評分要點：超導體從鋁換成鉛；拓撲能隙約 30 → 70 µeV；奇偶壽命提高到 20 秒以上
- 提示：鉛的超導能隙較大，環境雜訊較難產生破壞性的激發。
- 出處：[S3]
