---
content_id: ml-eval-pitfalls
content_updated: 2026-12-10.v2
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: de5e581   # 內容分支 claude/project-thread-ncu4qs
---

查核對象：分支 `claude/project-thread-ncu4qs` 的 `content/統計與ML陷阱/eval-pitfalls.md`。查證日期皆為 2026-12-10。模擬數字已在查核環境用 scikit-learn 重跑（iris 標籤、150×4 標準常態雜訊特徵）。

## 逐條查核

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | 雜訊特徵、3 類各 50 筆，k-NN（k=3）訓練準確率約 0.63 | 通過 | 使用者筆記《ML_basics》第 53、68 行；重跑 | 筆記推導 17/27 ≈ 0.63；200 次重跑平均 0.624 |
| 2 | k=1 訓練準確率 1.00；5-fold 約 0.33 | 通過 | 筆記第 67、70 行；重跑 | k=1 重跑 = 1.0 |
| 3 | double dipping：先用全部 trial 挑 voxel 再訓練測試，純雜訊也會高於 chance | 通過 | 筆記；https://pmc.ncbi.nlm.nih.gov/articles/PMC2841687 | |
| 4 | Kriegeskorte 等 2009：2008 年五本期刊 134 篇 fMRI 論文，42%（57 篇）至少一次非獨立選擇性分析，另 14% 無法判斷 | 通過 | PMC2841687 | 五本期刊名稱吻合 |
| 5 | 循環分析定義「分析的假設扭曲了結果」（Q5 提示） | 通過 | 同上 | 原文 "one whose assumptions distort its results" |
| 6 | 特徵選擇放進交叉驗證迴圈（Pipeline） | 通過 | 筆記 | |
| 7 | KFold(5) 不打亂時 SVC 約 0.05；KFold(3) 正好是 0 | 通過 | 筆記第 113–119 行；重跑 | 重跑：KFold(3) = 0.00；KFold(5) 50 次平均 0.044 |
| 8 | 原因：iris 標籤排序，測試類別在訓練集中是少數 | 通過 | 筆記第 99 行 | |
| 9 | 解法：shuffle／StratifiedKFold；分組或時間結構改用 GroupKFold、leave-one-run-out、TimeSeriesSplit | 通過 | 筆記第 124–134 行 | |
| 10 | 90:10、雜訊特徵、leave-one-out，準確率 0.90，balanced accuracy 0.50 | 通過 | 筆記第 148–171 行 | |
| 11 | 解法：混淆矩陣、balanced accuracy、macro-F1、AUC、DummyClassifier、permutation test | 通過 | 筆記第 175–177 行；《臉部情緒辨識》第 17–19 行 | |
| 12 | 盛行率 1% 疾病，「永遠說健康」準確率 99% | 通過 | 筆記 | 算術成立 |
| 13 | null benchmark：打亂 Y、整條 pipeline 重做、符合 exchangeability、抓不到混淆變因等 | 通過 | 筆記第四節（第 195 行起） | |
| 14 | identity leakage，用 GroupKFold 依人切分 | 通過 | 《臉部情緒辨識_模型階梯與驗證設計》第 17 行 | |
| 15 | 人物：Kriegeskorte 為 2009 論文第一作者；也是 RSA 的提出者（內容標不確定、未做卡片） | 通過 | PMC2841687；https://www.frontiersin.org/journals/systems-neuroscience/articles/10.3389/neuro.06.004.2008/pdf | RSA 可解除不確定：Kriegeskorte, Mur & Bandettini 2008 提出。現職：哥倫比亞大學心理學教授（https://www.vagelos.columbia.edu/profile/nikolaus-kriegeskorte-phd） |
| 16 | Q6 提示：Zech 2018 肺炎 X 光是混淆變因實例 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764 | |

## 總判定

全部條目通過，可以登記。建議（非必要）：Kriegeskorte 的 RSA 與現職可解除「不確定」。

---

## 評分要點改版核對（2026-12-10.v2，2026-12-10，內容 commit de5e581）

內容策劃依 App 的要求只改了每張卡片的「評分要點」一行（以 `git diff ce518be de5e581` 確認，其他行除 `updated` 外都沒動）。逐張對照：新要點都出自同張卡片的參考答案或內文，沒有新增事實。

**判定：通過（維持）。**
