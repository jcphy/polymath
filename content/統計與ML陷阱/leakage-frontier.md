---
id: ml-leakage-frontier
topic: 統計與 ML 陷阱
status: 待審
updated: 2026-12-10.v4
sources:
  - id: S1
    type: 論文
    citation: Kapoor, S., & Narayanan, A., 2023, Leakage and the reproducibility crisis in machine-learning-based science, Patterns, 4(9), 100804
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856
  - id: S2
    type: 論文
    citation: Zech, J. R., Badgeley, M. A., Liu, M., Costa, A. B., Titano, J. J., & Oermann, E. K., 2018, Variable generalization performance of a deep learning model to detect pneumonia in chest radiographs: A cross-sectional study, PLOS Medicine, 15(11), e1002683
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764
  - id: S3
    type: 論文
    citation: Geirhos, R., Jacobsen, J.-H., Michaelis, C., Zemel, R., Brendel, W., Bethge, M., & Wichmann, F. A., 2020, Shortcut learning in deep neural networks, Nature Machine Intelligence, 2, 665–673
    url: https://arxiv.org/abs/2004.07780v3
  - id: S4
    type: 網站
    citation: Scientific American blog, 2012, IgNobel Prize in Neuroscience: The dead salmon study（Bennett 等人的死鮭魚 fMRI 示範）
    url: https://www.scientificamerican.com/blog/scicurious-brain/ignobel-prize-in-neuroscience-the-dead-salmon-study/
  - id: S5
    type: 筆記
    citation: 使用者筆記《Linear_probe_重新訓練最後一層》限制一節（擺拍資料庫中張嘴只出現在 surprised 與 fearful）
    url: Obsidian Vault/Notes/Linear_probe_重新訓練最後一層.md
  - id: S6
    type: 書
    citation: Narayanan, A., & Kapoor, S., 2024, AI Snake Oil, Princeton University Press
    url: https://press.princeton.edu/books/hardcover/9780691249131/ai-snake-oil
  - id: S7
    type: 網站
    citation: UC Berkeley School of Information, 2026-07-28, Sayash Kapoor joins UC Berkeley（到任新聞）
    url: https://www.ischool.berkeley.edu/news/2026/sayash-kapoor-joins-uc-berkeley-focus-artificial-intelligence
---

## 重點

### 1. ML 版的再現性危機：資料洩漏

- Kapoor 與 Narayanan（2023，論文發表時兩人皆在普林斯頓）整理 22 篇指出洩漏問題的文獻，發現至少 **17 個領域、294 篇論文**受資料洩漏影響。[S1]
- 他們把洩漏分成 **8 類**，從教科書級錯誤（例如沒有分開訓練與測試集）到仍未解決的研究問題；並提出含 21 個問題的「模型資訊表」（model info sheet），要求作者論證三件事：訓練與測試乾淨分開、特徵是正當的、測試集的分佈符合想推論的對象。[S1]
- 案例：內戰預測。12 篇符合條件、有公開程式與資料的論文中，**4 篇有錯誤**，而且剛好就是那 4 篇聲稱複雜 ML 模型勝過傳統 logistic regression；修正後，複雜模型不再明顯勝出。12 篇中有 9 篇沒有任何顯著性檢定或不確定性估計。[S1]

### 2. 跨院失靈：模型學到的是醫院，不是肺炎

- Zech 等人（2018）用三個醫院系統共 158,323 張胸部 X 光訓練肺炎偵測模型。[S2]
- 在 5 組比較中有 3 組，模型在自家醫院的表現優於外院；例如合併兩院訓練的模型，內部 AUC 0.931，到第三家醫院只剩 0.815。[S2]
- 關鍵發現：CNN 光看 X 光就能以 95% 以上的準確率認出影像來自哪個醫院系統；而各院肺炎盛行率差很多（34.2% vs. 約 1%），只用「醫院盛行率」不看影像就能得到 AUC 0.861。模型可能學的是「這是哪家醫院」，而不是病灶。[S2]

### 3. 捷徑學習（shortcut learning）

- Geirhos 等人（2020）把上述現象統稱為捷徑學習：模型學到一些在標準測試上表現很好、但換到真實情境就失效的決策規則。他們指出這不只出現在深度學習，比較心理學與教育中也有類似現象（例如學生背答案而非理解）。[S3]
- 使用者自己的例子：台灣臉部表情資料庫是擺拍的，張嘴幾乎只出現在 surprised 與 fearful，所以 linear probe 學到「張嘴 = 驚訝」，在自然說話的影片中就誤判。[S5]

### 4. 多重比較：死鮭魚

- Bennett 等人把一條死掉的大西洋鮭魚放進 fMRI，「請它」判斷照片中人物的感受。沒有做多重比較校正時，鮭魚腦部出現統計顯著的「活化」；校正後就消失。[S4] 這個示範在 2012 年獲得搞笑諾貝爾獎（神經科學類）。[S4]

### 共通訊息

這些例子不是「ML 不可信」，而是**評估流程決定了結論的可信度**：樣本外驗證、依群組切分、外部資料集、簡單 baseline、不確定性估計，缺一個都可能讓漂亮的數字失真。

## 人物與機構

- Arvind Narayanan（普林斯頓大學）與 Sayash Kapoor（論文發表時在普林斯頓，已獲聘為加州大學柏克萊分校資訊學院助理教授，2027 年 7 月到任）：資料洩漏與 ML 再現性研究；兩人也合著《AI Snake Oil》（Princeton University Press, 2024）。[S1][S6][S7]
- Eric Oermann 等（西奈山伊坎醫學院）；第一作者 John Zech 屬 California Pacific Medical Center：跨院泛化研究。[S2]
- Robert Geirhos、Felix Wichmann、Matthias Bethge（德國圖賓根大學）：捷徑學習。[S3]（所屬單位依 arXiv 與圖賓根大學典藏頁，未另行查證現職。）
- Craig Bennett：死鮭魚示範。[S4]

## 卡片

### Q1（層級 1）
- 問題：什麼是「資料洩漏」？為什麼說它造成了 ML 研究的再現性危機？
- 參考答案：評估時用到了模型在真實使用時不會有的資訊（例如測試資料參與了訓練或特徵選擇），讓表現被高估。Kapoor 與 Narayanan（2023）發現至少 17 個領域、294 篇論文受影響。
- 評分要點：評估用到真實使用時不會有的資訊；表現被高估；至少 17 個領域、294 篇論文受影響
- 提示：使用者筆記中的 double dipping、沒有依受試者切分，都是洩漏的一種。
- 出處：[S1]

### Q2（層級 1）
- 問題：一個肺炎 X 光模型在自家醫院 AUC 0.93，到別家醫院掉到 0.82。最可能的原因是什麼？
- 參考答案：模型學到了醫院特有的線索（影像特徵、各院不同的肺炎盛行率），而不只是病灶。Zech 等人發現 CNN 光看 X 光就能認出醫院，只用醫院盛行率就有 AUC 0.86。
- 評分要點：模型學到醫院特有線索而不只是病灶；換醫院後分佈改變
- 提示：這是混淆變因，permutation test 抓不到，只有外部驗證能抓到。
- 出處：[S2]

### Q3（層級 2）
- 問題：「捷徑學習」是什麼？舉一個你自己可能遇過的例子。
- 參考答案：模型學到在訓練與標準測試中有效、但換到真實情境就失效的規則。例如擺拍表情資料中張嘴只出現在驚訝與恐懼，模型就學成「張嘴 = 驚訝」，到自然說話影片就誤判。
- 評分要點：在訓練與標準測試有效、真實情境失效的規則；一個具體例子
- 提示：Geirhos 等人指出學生背考古題也是一種捷徑學習。
- 出處：[S3][S5]

### Q4（層級 2）
- 問題：Kapoor 與 Narayanan 重新檢查內戰預測文獻，發現了什麼？
- 參考答案：12 篇可重現的論文中有 4 篇有洩漏錯誤，而且正好是聲稱複雜 ML 勝過 logistic regression 的那 4 篇；修正後複雜模型不再明顯勝出。
- 評分要點：4 篇有洩漏錯誤；正好是聲稱 ML 勝過 logistic regression 的那些；修正後不再明顯勝出
- 提示：所以看到「深度模型大勝傳統方法」時，先問有沒有洩漏、有沒有和簡單 baseline 公平比較。
- 出處：[S1]

### Q5（層級 3）
- 問題：死鮭魚 fMRI 研究想示範什麼？
- 參考答案：fMRI 同時檢定成千上萬個 voxel，如果不做多重比較校正，連死魚都能出現「顯著活化」；校正後就消失。
- 評分要點：同時檢定大量 voxel；需要多重比較校正
- 提示：Kapoor 與 Narayanan 的模型資訊表要求作者論證三件事：訓練與測試乾淨分開、特徵正當、測試分佈符合推論對象。
- 出處：[S4][S1]
