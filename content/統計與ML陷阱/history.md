---
id: stats-history
topic: 統計與 ML 陷阱
status: 待審
updated: 2026-12-10.v3
sources:
  - id: S1
    type: 網站
    citation: University of Washington iSchool, 2016, Documents that Changed the World: The man who defined 'statistical significance'（介紹 Fisher 1925, Statistical Methods for Research Workers）
    url: https://ischool.uw.edu/news/2016/12/documents-changed-world-man-who-defined-statistical-significance
  - id: S2
    type: 論文
    citation: Hurlbert, S. H., 1984, Pseudoreplication and the design of ecological field experiments, Ecological Monographs, 54(2), 187–211
    url: https://www.zoology.ubc.ca/~bio501/R/readings/hurlbert%201984%20ecol%20monogr%20-%20pseudoreplication.pdf
  - id: S3
    type: 論文
    citation: Ioannidis, J. P. A., 2005, Why most published research findings are false, PLoS Medicine, 2(8), e124
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC1182327
  - id: S4
    type: 網站
    citation: Jager, L. R., & Leek, J. T., 2014, An estimate of the science-wise false discovery rate and application to the top medical literature, Biostatistics, 15(1), 1–12
    url: https://utstat.utoronto.ca/reid/sta2201s/Biostat-2014-Jager-1-12.pdf
  - id: S5
    type: 網站
    citation: Association for Psychological Science, 2011, Scientific "freedom" and the Fountain of Youth（介紹 Simmons, Nelson & Simonsohn, 2011, False-positive psychology, Psychological Science, 22(11), 1359–1366）
    url: https://www.psychologicalscience.org/news/were-only-human/scientific-freedom-and-the-fountain-of-youth.html
  - id: S6
    type: 論文
    citation: Open Science Collaboration, 2015, Estimating the reproducibility of psychological science, Science, 349(6251), aac4716
    url: https://dspace.library.uu.nl/bitstream/1874/329878/1/aac4716.full.pdf
  - id: S7
    type: 論文
    citation: Wasserstein, R. L., & Lazar, N. A., 2016, The ASA's statement on p-values: Context, process, and purpose, The American Statistician, 70(2), 129–133
    url: https://tandfonline.com/doi/full/10.1080/00031305.2016.1154108
  - id: S8
    type: 網站
    citation: Retraction Watch, 2016-03-07, We're using a common statistical test all wrong. Statisticians want to fix that.（ASA 六原則摘要）
    url: https://retractionwatch.com/2016/03/07/were-using-a-common-statistical-test-all-wrong-statisticians-want-to-fix-that/
  - id: S9
    type: 筆記
    citation: 使用者筆記《Box-Cox轉換與Power_Analysis》第二節（檢定力四要素、事後 power 的問題）
    url: Obsidian Vault/Notes/Box-Cox轉換與Power_Analysis.md
  - id: S10
    type: 網站
    citation: Stanford Profiles, John P.A. Ioannidis（史丹佛大學醫學院教授頁）
    url: https://med.stanford.edu/profiles/john-ioannidis
---

## 重點

### 一條時間線

- **1925：0.05 的誕生是隨手的。** Fisher 在《Statistical Methods for Research Workers》中以相當隨意的方式提出 5% 作為參考標準，後來卻硬化成「p = .0499 算顯著、.0501 不算」的固定規則。[S1]
- **1984：偽重複（pseudoreplication）被命名。** 生態學家 Hurlbert 定義：處理沒有真正重複、或重複之間不獨立，卻仍用推論統計檢定處理效果。他調查 1960 年後 176 篇實驗研究，約 27% 犯了這個錯；在有用推論統計的研究中比例達 48%。[S2]
- **2005：「大多數已發表的研究發現是錯的」。** Ioannidis 主張，一個「顯著」發現為真的機率取決於三件事：假說本來為真的先驗機率、檢定力、偏誤。研究越小、效果越小、分析彈性越大、領域越熱門，發現越可能是假的。[S3]
  - 批評：Jager 與 Leek（2014）認為 Ioannidis 的論證合理（plausible），但質疑其假設；他們用 2000–2010 年五本頂尖醫學期刊摘要中的 p 值，估計偽陽性率約 14%，而不是超過一半。[S4]
- **2011：研究者自由度。** Simmons、Nelson 與 Simonsohn 用「聽了披頭四〈When I'm Sixty-Four〉的人報告的出生日期讓他們年輕約 1.4 歲（p = .040）」這個荒謬結果，示範只要彈性地決定何時停止收資料、報告哪個依變項、放哪些共變項、刪哪些條件，偽陽性率可從名目上的 5% 升到 61%。[S5]
- **2015：心理學的大型重複。** 開放科學合作計畫重做 100 個已發表的心理學研究：原研究 97% 顯著，重複研究只有 36% 顯著，效果量平均縮水到不到一半。[S6]
- **2016：美國統計學會（ASA）罕見地發表 p 值聲明。** 六原則包括：p 值不是假說為真的機率；科學結論不應只看 p 值是否跨過門檻；p 值不衡量效果大小或重要性；單獨的 p 值是很弱的證據。[S7][S8]

### 串起來看

這條線的共同主題是：**分析流程中任何「看過資料才做的決定」，都會讓 p 值與準確率失真。** 這正是使用者 ML 筆記中三個評估陷阱的統計版（見 eval-pitfalls.md）。

### 檢定力：為什麼小樣本特別危險

- 檢定力 = 真的有效應時能偵測到的機率；效應量、α、樣本數、檢定力四者知三求一。[S9]
- 使用者筆記提醒：用「觀察到的效應量」算事後檢定力，與 p 值一一對應，資訊量低；資料收完後較有意義的是敏感度分析（能偵測的最小效應量）。[S9]
- 檢定力低的研究即使顯著，也更可能是偽陽性或高估效果（Ioannidis 的推論之一）。[S3]

## 人物與機構

- Ronald Fisher（已故）：提出 p 值與 5% 的慣例。[S1]
- Stuart Hurlbert（生態學家）：命名偽重複。[S2]
- John Ioannidis（史丹佛大學醫學院）：2005 年論文是再現性運動的引爆點之一。[S3][S10]
- Joseph Simmons、Leif Nelson、Uri Simonsohn：「研究者自由度」與 p-hacking 的示範者。[S5]
- 開放科學中心（Center for Open Science）：2015 年大型重複計畫的推動單位，共同創辦人 Brian Nosek。[S6]

## 卡片

### Q1（層級 1）
- 問題：「再現性危機」指的是什麼？舉一個代表性的數字。
- 參考答案：許多已發表的顯著結果，別人重做時得不到。例如 2015 年開放科學合作計畫重做 100 個心理學研究，原研究 97% 顯著，重做只有 36% 顯著，效果量平均縮水到不到一半。
- 評分要點：已發表的顯著結果重做時得不到；例如 97% 顯著重做只剩 36%
- 提示：這不代表 64% 的原研究「是假的」：重做不顯著也可能是重做的檢定力不夠。
- 出處：[S6]

### Q2（層級 1）
- 問題：用一句話說，什麼是「研究者自由度」？它為什麼會讓偽陽性變多？
- 參考答案：研究者在看到資料後還能自由選擇何時停止收資料、報告哪個指標、放哪些共變項、刪哪些資料。每多一個選擇就多一次「試到顯著」的機會，偽陽性率可從 5% 升到 61%。
- 評分要點：看資料後才做的分析選擇；每多一個選擇就多一次試到顯著的機會
- 提示：Simmons 等人用「聽披頭四會讓你年輕 1.4 歲」示範，結果 p = .040。
- 出處：[S5]

### Q3（層級 2）
- 問題：Ioannidis（2005）說一個「顯著」發現為真的機率取決於哪三件事？
- 參考答案：假說本來為真的先驗機率、研究的檢定力、研究中的偏誤。
- 評分要點：先驗機率；檢定力；偏誤
- 提示：Jager 與 Leek 用頂尖醫學期刊摘要中的 p 值估計，偽陽性率約 14%。
- 出處：[S3][S4]

### Q4（層級 2）
- 問題：「偽重複」是什麼？它最早在哪個領域被命名？
- 參考答案：重複單位彼此不獨立（或處理根本沒有重複），卻當作獨立樣本做檢定。生態學家 Hurlbert 1984 年命名，例如同一個水池取十個樣本，被當成十個獨立的水池。
- 評分要點：不獨立的單位被當成獨立樣本；生態學（Hurlbert 1984）
- 提示：fMRI 中把所有受試者的 trial 混在一起檢定，就是偽重複的現代版（見 inference-levels.md）。
- 出處：[S2]

### Q5（層級 3）
- 問題：ASA 2016 年 p 值聲明的六個原則中，舉出三個。
- 參考答案：任三個：p 值可以表示資料與特定模型不相容的程度；p 值不是假說為真的機率，也不是資料純屬偶然的機率；結論不應只看 p 值是否跨過門檻；需要完整報告與透明；p 值不衡量效果大小或重要性；單獨的 p 值是很弱的證據。
- 評分要點：p 值不是假說為真的機率；結論不應只看是否跨過門檻；p 值不衡量效果大小
- 提示：最常被誤解的是第二條：p = .03 不代表「虛無假說為真的機率是 3%」。
- 出處：[S7][S8]
