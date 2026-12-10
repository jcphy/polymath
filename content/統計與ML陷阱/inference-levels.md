---
id: stats-inference-levels
topic: 統計與 ML 陷阱
status: 待審
updated: 2026-12-10.v2
sources:
  - id: S1
    type: 筆記
    citation: 使用者筆記《ML_basics》第五節（sample-level vs. group-level inference、pseudo-replication）
    url: Obsidian Vault/Notes/ML_basics.md
  - id: S2
    type: 論文
    citation: Hurlbert, S. H., 1984, Pseudoreplication and the design of ecological field experiments, Ecological Monographs, 54(2), 187–211
    url: https://www.zoology.ubc.ca/~bio501/R/readings/hurlbert%201984%20ecol%20monogr%20-%20pseudoreplication.pdf
  - id: S3
    type: 論文
    citation: Allefeld, C., Görgen, K., & Haynes, J.-D., 2016, Valid population inference for information-based imaging: From the second-level t-test to prevalence inference, NeuroImage, 141, 378–392
    url: https://arxiv.org/abs/1512.00810v1
  - id: S4
    type: 論文
    citation: Varoquaux, G., 2018, Cross-validation failure: Small sample sizes lead to large error bars, NeuroImage, 180, 68–77
    url: https://ar5iv.labs.arxiv.org/html/1706.07581
  - id: S5
    type: 論文
    citation: Marek, S., Tervo-Clemmens, B., ... Dosenbach, N. U. F., 2022, Reproducible brain-wide association studies require thousands of individuals, Nature, 603, 654–660
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8991999
---

## 重點

核心原則：**你想推廣到哪個層級，就用那個層級的單位做交叉驗證和統計檢定。**[S1]

### 1. 偽重複：把不獨立的資料當成獨立

- Hurlbert（1984）的定義：重複單位彼此不獨立，卻用推論統計檢定處理效果。[S2]
- 現代版本：把所有受試者的 trial 混在一起，當獨立樣本做 KFold。後果有二：（1）同一人的 trial 同時在訓練與測試集，模型靠「認人」答對；（2）用 trial 數當自由度，n 被誇大幾百倍，p 值極小卻不代表族群效果。[S1]

### 2. Sample-level 與 group-level 是兩個不同的問題

| | Sample-level | Group-level |
|---|---|---|
| 單位 | trial、時間點 | 受試者 |
| 問題 | 這個人的腦資料能不能解碼？ | 一般人的腦中是否帶有這個資訊？ |
| 推廣到 | 只限這個人 | 未被抽到的新受試者 |

[S1]

- **兩階段法**：每人各自解碼，再對 N 個準確率做 t 檢定。但 Allefeld 等人（2016）指出，真實準確率不會低於 chance，所以「平均 > chance」只能說明「至少有些人帶有資訊」，不能推論「典型的人都有」；他們提出 prevalence inference，估計族群中帶有資訊者的比例。[S1][S3]
- **合併訓練法**：所有人的資料一起訓練，用 leave-one-subject-out 驗證。問的是「表徵是否跨人共通」，比兩階段法更嚴格。[S1]

### 3. 小樣本：誤差棒比你以為的大

- Varoquaux（2018）：許多神經影像研究的樣本數，天生帶來很大的誤差棒，例如 100 個樣本時約 ±10%；而跨 fold 的標準誤會嚴重低估這個誤差。[S4]
- Marek 等人（2022）合併 ABCD、HCP、UK Biobank 約 5 萬人：神經影像研究的中位樣本數約 25 人；腦與行為的單變量關聯中位效果只有 |r| ≈ 0.01；樣本小於 500 時重複成功率約 5%；樣本外的效果平均比樣本內小約 63%。結論：可靠的全腦關聯研究需要數千人。[S5]

### 和使用者研究的連結

若預測目標是受試者層級的變項（例如幸福感、TPM entropy），每人多筆資料應先彙總到受試者層級，或用混合效應模型；樣本數是**人數**，不是資料筆數。[S1]

## 人物與機構

- Gaël Varoquaux（法國 Inria；scikit-learn 的核心開發者之一）：提醒小樣本交叉驗證的誤差。[S4]（現職與 scikit-learn 角色本檔未附來源，不確定，不做成卡片。）
- Scott Marek 與 Nico Dosenbach（華盛頓大學聖路易）：2022 年「需要數千人」論文的作者。[S5]（所屬單位依論文，未另行查證。）
- John-Dylan Haynes（柏林 Bernstein 計算神經科學中心）：fMRI 解碼與 prevalence inference。[S3]（所屬單位未另行查證，不確定。）

## 卡片

### Q1（層級 1）
- 問題：你有 20 位受試者、每人 300 個 trial。想說「一般人的腦中都帶有這個資訊」，你的樣本數是多少？
- 參考答案：20（受試者數），不是 6,000（trial 數）。推論的單位要和你想推廣的層級一致。
- 評分要點：有效樣本數是 20 位受試者；推論單位要和推廣的層級一致
- 提示：把 6,000 個 trial 當獨立樣本，就是偽重複的現代版。
- 出處：[S1][S2]

### Q2（層級 1）
- 問題：把所有受試者的 trial 混在一起做 KFold 交叉驗證，會出什麼問題？
- 參考答案：同一人的 trial 會同時出現在訓練與測試集，模型可能靠「認出這個人」答對，準確率被灌水；應該用 leave-one-subject-out（GroupKFold）。
- 評分要點：同一人的 trial 跨訓練與測試；模型可能靠認人答對；改用 GroupKFold
- 提示：使用者的情緒辨識筆記把這叫 identity leakage。
- 出處：[S1]

### Q3（層級 2）
- 問題：每位受試者各自解碼，再對準確率做「平均是否大於 chance」的 t 檢定。這個檢定顯著，能推論出什麼？不能推論什麼？
- 參考答案：能推論「族群中至少有些人帶有這個資訊」；不能推論「典型的人都帶有」。因為真實準確率不會低於 chance，少數人有就能把平均拉高。Allefeld 等人建議用 prevalence inference。
- 評分要點：只能說族群中有些人帶有資訊；不能說典型的人都帶有
- 提示：這和「平均數掩蓋分布形狀」是同一類問題。
- 出處：[S3]

### Q4（層級 2）
- 問題：一篇神經影像研究用 25 人找到腦區與某個行為特質 r = 0.4 的相關。根據 Marek 等人（2022），你應該怎麼看？
- 參考答案：要很懷疑。n = 25 時抽樣誤差極大，光靠機率就能產生很大的相關；大樣本中這類關聯的中位效果只有 |r| ≈ 0.01，小於 500 人時重複成功率約 5%。
- 評分要點：小樣本抽樣誤差大、效果可能被高估；大樣本中位效果約 |r| ≈ 0.01
- 提示：25 人剛好是他們統計到的神經影像研究中位樣本數。
- 出處：[S5]

### Q5（層級 3）
- 問題：100 個樣本的交叉驗證準確率，誤差大約有多大？為什麼不能只看跨 fold 的標準誤？
- 參考答案：Varoquaux（2018）估計約 ±10%；他也指出跨 fold 的標準誤會嚴重低估這個誤差。（常見的解釋是各 fold 的訓練集高度重疊、彼此不獨立，但本檔沒有從原文確認這是作者給的理由。）
- 評分要點：誤差約 ±10%；跨 fold 標準誤會低估誤差
- 提示：所以 70% 對 75% 的差別，在 100 個樣本下可能毫無意義。
- 出處：[S4]
