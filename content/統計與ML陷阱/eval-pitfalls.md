---
id: ml-eval-pitfalls
topic: 統計與 ML 陷阱
status: 待審
updated: 2026-12-10.v2
sources:
  - id: S1
    type: 筆記
    citation: 使用者筆記《ML_basics》第一到四節（三個評估陷阱、null benchmark；含她自己跑的模擬數字）
    url: Obsidian Vault/Notes/ML_basics.md
  - id: S2
    type: 論文
    citation: Kriegeskorte, N., Simmons, W. K., Bellgowan, P. S. F., & Baker, C. I., 2009, Circular analysis in systems neuroscience: The dangers of double dipping, Nature Neuroscience, 12(5), 535–540
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC2841687
  - id: S3
    type: 筆記
    citation: 使用者筆記《臉部情緒辨識_模型階梯與驗證設計》（GroupKFold、identity leakage、macro-F1）
    url: Obsidian Vault/Notes/臉部情緒辨識_模型階梯與驗證設計.md
---

## 重點

三個陷阱的共同點：**判斷「高於或低於 chance」之前，先確認 chance 到底是多少。** 以下模擬數字都來自使用者自己的筆記。[S1]

### 陷阱 1：用訓練資料評估 → 假性「高於 chance」

- 現象：特徵是純隨機雜訊、3 類各 50 筆，k-NN（k=3）在訓練資料上準確率仍約 0.63，而不是 0.33。[S1]
- 原因：每個點的最近鄰就是它自己（距離 0），一開始就帶著一票正確答案。k=1 時訓練準確率是 1.00；改用 5-fold 交叉驗證就回到約 0.33。[S1]
- 真實版本：**fMRI 的 double dipping（循環分析）**。用全部 trial 挑出反應最強的 voxel，再用同一批 trial 訓練與測試，就算是純雜訊也會高於 chance。[S1] Kriegeskorte 等人（2009）調查 2008 年 *Nature*、*Science*、*Nature Neuroscience*、*Neuron*、*J Neurosci* 的 134 篇 fMRI 論文，42%（57 篇）至少有一次這種非獨立的選擇性分析，另有 14% 描述不清無法判斷。[S2]
- 解法：特徵選擇也要放進交叉驗證迴圈，只用每個 fold 的訓練資料來選（sklearn 用 `Pipeline` 包起來）。[S1]

### 陷阱 2：交叉驗證沒有 shuffle → 假性「低於 chance」

- 現象：同樣是雜訊特徵，`KFold(5)` 不打亂時 SVC 準確率只有約 0.05，遠低於 0.33；`KFold(3)` 時正好是 0。[S1]
- 原因：iris 的標籤是排好序的（50 個 0、50 個 1、50 個 2）。不打亂直接切，測試集裡的類別剛好是訓練集中最少的類別；模型只能偏向多數類，於是和測試集「反相關」。[S1]
- 解法：`KFold(shuffle=True)` 或 `StratifiedKFold`；但資料有分組或時間結構時，**不能**隨便 shuffle，要用 `GroupKFold`、leave-one-run-out 或 `TimeSeriesSplit`。[S1]
- 教訓：低於 chance 和高於 chance 一樣可疑，代表訓練與測試分佈不一致，不是模型「反向學習」。[S1]

### 陷阱 3：類別不平衡 → 看似很高的準確率

- 現象：90:10 的資料、雜訊特徵、正確的 leave-one-out，準確率 0.90。[S1]
- 原因：永遠猜多數類就有 90%。混淆矩陣的第二欄全是 0，模型從沒預測過少數類；balanced accuracy 只有 0.50。[S1]
- 解法：先看混淆矩陣；報 balanced accuracy、各類 recall、macro-F1 或 AUC；用 `DummyClassifier` 當 baseline；用 permutation test。[S1][S3]
- 真實版本：盛行率 1% 的疾病，「永遠說健康」的模型準確率 99%，卻一個病人都抓不到；所以醫學報告 sensitivity、specificity 與 AUC。[S1]

### 萬用檢查：null benchmark（打亂 Y）

- 打亂 Y 而不是把 X 換成隨機數：打亂 Y 保留了 X 的所有結構與 Y 的類別比例，最接近「同一份資料、但沒有關係」。[S1]
- **整條 pipeline**（前處理、特徵選擇、調參、訓練）都要在每次打亂後重做，否則抓不到 double dipping。[S1]
- 打亂要符合資料結構（exchangeability）：trial 之間不獨立時，在 run 或受試者內打亂，或整塊交換。[S1]
- 它抓不到的：混淆變因（例如病人組頭動較多，分類器其實在判斷頭動）、由 Y 衍生出來的特徵、部署時的分佈改變。[S1]

### 使用者自己的例子：情緒辨識的 identity leakage

同一個人的照片若同時出現在訓練與測試集，模型可能靠「認得這張臉」答對，因此要用 `GroupKFold` 依人切分。[S3]

## 人物與機構

- Nikolaus Kriegeskorte：2009 年 double dipping 論文的第一作者，也是表徵相似性分析（RSA）的提出者。[S2]（RSA 與現職本檔未附來源，不確定，不做成卡片。）

## 卡片

### Q1（層級 1）
- 問題：一個分類器在純雜訊上得到明顯高於 chance 的準確率，最可能是哪裡出錯？
- 參考答案：評估流程有洩漏，最常見的是用訓練資料（或看過標籤的步驟）來評估，例如在全部資料上做特徵選擇再交叉驗證（double dipping）。
- 評分要點：評估流程有洩漏；用看過的資料評估（double dipping）
- 提示：k=1 的 k-NN 在訓練資料上永遠是 100%：每個點的最近鄰就是自己。
- 出處：[S1][S2]

### Q2（層級 1）
- 問題：資料 90% 是 A 類、10% 是 B 類，模型準確率 0.90。這個模型好嗎？你會先看什麼？
- 參考答案：不一定好，永遠猜 A 就有 0.90。先看混淆矩陣，以及 balanced accuracy 或 B 類的 recall；也要和 DummyClassifier 比。
- 評分要點：永遠猜 A 就有 0.90；看混淆矩陣、balanced accuracy 或 B 類 recall；和 DummyClassifier 比
- 提示：使用者筆記的模擬中，這種情況的 balanced accuracy 剛好是 0.50。
- 出處：[S1]

### Q3（層級 2）
- 問題：雜訊特徵的交叉驗證準確率遠「低於」chance（例如 0.05），可能是什麼原因？要怎麼修？
- 參考答案：資料依標籤排序又沒有 shuffle，導致每個 fold 的測試類別在訓練集中是少數，訓練與測試分佈反相關。修法是 shuffle 或 StratifiedKFold；但有分組或時間結構時要改用 GroupKFold 或 TimeSeriesSplit。
- 評分要點：fold 的類別分佈和訓練集反相關；shuffle 或 StratifiedKFold；分組資料改用 GroupKFold
- 提示：KFold(3) 加上排序好的 iris，每個測試 fold 都是訓練集中完全沒出現的類別，準確率正好是 0。
- 出處：[S1]

### Q4（層級 2）
- 問題：做 permutation test 時，為什麼要打亂 Y 而不是把 X 換成隨機數？
- 參考答案：打亂 Y 保留了 X 的所有結構（相關、分組、時間自相關）與 Y 的類別比例，只破壞 X 和 Y 的關係；換掉 X 會讓依賴這些結構的洩漏抓不到。
- 評分要點：打亂 Y 保留 X 的結構與類別比例；只破壞 X 與 Y 的關係
- 提示：而且整條 pipeline 都要在每次打亂後重跑，包括特徵選擇與調參。
- 出處：[S1]

### Q5（層級 3）
- 問題：Kriegeskorte 等人（2009）發現頂尖期刊的 fMRI 論文中，大約多少比例有循環分析？
- 參考答案：2008 年五本期刊的 134 篇論文中，42%（57 篇）至少有一次；另外 14% 描述不清無法判斷。
- 評分要點：約四成（42%）；另有 14% 無法判斷
- 提示：循環分析的定義是「分析的假設扭曲了結果」，double dipping 是其中最常見的形式。
- 出處：[S2]

### Q6（層級 3）
- 問題：permutation test 顯著，是否就代表模型學到了你想要的東西？舉一個它抓不到的問題。
- 參考答案：不一定。它抓不到混淆變因（例如病人組頭動較多，分類器其實在判斷頭動）、由標籤衍生出的特徵、以及部署時的分佈改變。
- 評分要點：顯著不代表學到想要的東西；抓不到混淆變因、標籤衍生特徵或分佈改變
- 提示：Zech 等人（2018）的肺炎 X 光模型就是混淆變因的真實例子（見 leakage-frontier.md）。
- 出處：[S1]
