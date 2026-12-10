---
content_id: ml-leakage-frontier
content_updated: 2026-12-10.v4
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: 67dc578   # 內容分支 claude/project-thread-ncu4qs
---

查核對象：分支 `claude/project-thread-ncu4qs` 的 `content/統計與ML陷阱/leakage-frontier.md`。查證日期皆為 2026-12-10。

## 逐條查核

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | Kapoor & Narayanan 2023（普林斯頓）整理 22 篇文獻，至少 17 個領域、294 篇受影響 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856 | 作者稱這是下限 |
| 2 | 洩漏分成 8 類；模型資訊表 21 題；要論證的三件事 | 通過 | 同上 | |
| 3 | 內戰預測：12 篇中 4 篇有錯，正是聲稱複雜 ML 勝過 logistic regression 的 4 篇；修正後不再明顯勝出 | 通過 | 同上 | 其中一篇 AUC 差距由 0.14 縮到 0.01 |
| 4 | 12 篇中 9 篇沒有顯著性檢定或不確定性估計 | 通過 | 同上 | |
| 5 | Zech 等 2018：三個醫院系統 158,323 張胸部 X 光 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764 | |
| 6 | 5 組比較中 3 組內部優於外部；合併模型內部 AUC 0.931、外院 0.815 | 通過 | 同上 | |
| 7 | CNN 認出醫院系統準確率 95% 以上 | 通過 | 同上 | 99.95%／99.98%／95.59% |
| 8 | 肺炎盛行率 34.2% vs. 約 1%；只用盛行率 AUC 0.861 | 通過 | 同上 | NIH 1.2%、IU 1.0% |
| 9 | Geirhos 等 2020 定義捷徑學習 | 通過 | https://arxiv.org/abs/2004.07780v3 | 摘要原文定義吻合 |
| 10 | 不只深度學習，比較心理學與教育也有（學生背答案而非理解） | 通過 | https://arxiv.org/pdf/2004.07780v3 | 摘要提比較心理學、教育；正文用學生 Bob 前一晚把整章背下來（surface learning）為例，內容的類比正確 |
| 11 | 使用者例子：擺拍資料庫張嘴只出現在 surprised 與 fearful | 通過 | 使用者筆記《Linear_probe_重新訓練最後一層》第 29 行 | |
| 12 | Bennett 等死鮭魚 fMRI：判斷照片中人物感受；未校正有「活化」，校正後消失 | 通過 | https://www.scientificamerican.com/blog/scicurious-brain/ignobel-prize-in-neuroscience-the-dead-salmon-study/ | 大西洋鮭魚吻合 |
| 13 | 獲搞笑諾貝爾神經科學獎，年份「一般記為 2012，不確定」 | 通過 | https://www.scientificamerican.com/blog/scicurious-brain/announcing-the-2012-ignobel-prizes/ | **可以解除**：2012 年得獎名單列出 Bennett、Baird、Miller、Wolford（神經科學獎）。請加這個來源 |
| 14 | 人物：Narayanan 與 Kapoor（普林斯頓大學） | **錯誤** | https://press.princeton.edu/books/hardcover/9780691249131/ai-snake-oil | Narayanan 仍在普林斯頓；Kapoor 現為**加州大學柏克萊分校資訊學院助理教授**。可寫「論文發表時皆在普林斯頓」 |
| 15 | 兩人合著《AI Snake Oil》（內容標不確定、未做卡片） | 通過 | 同上 | 普林斯頓大學出版社 2024 年出版，可解除不確定 |
| 16 | 人物：Zech、Oermann 等「論文發表時於西奈山醫院系統」 | **錯誤** | PMC6219764 | 論文作者欄：第一作者 Zech 屬 California Pacific Medical Center（舊金山）；通訊作者 Oermann 屬 Icahn School of Medicine（西奈山）。改為「Oermann 等（西奈山伊坎醫學院）」 |
| 17 | 人物：Geirhos、Wichmann、Bethge（圖賓根大學） | 通過 | arXiv PDF 作者欄 | 論文發表時的單位；現職未查，內容已註明 |
| 18 | 人物：Craig Bennett | 通過 | 2012 Ig Nobel 名單 | |

## 要改的地方

- #14：Kapoor 現職不是普林斯頓。
- #16：Zech 的單位寫錯。
- 建議：#13、#15 可以解除不確定並補來源。

---

## 重審（v2，2026-12-10，內容 commit aa282ae）

上方是第一輪（v1）紀錄。v2 逐條對照第一輪要改的條目並查核新增說法；未改動的條目沿用原判定。

| # | v2 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| #14 | Kapoor「現為加州大學柏克萊分校資訊學院助理教授」 | **錯誤** | https://www.ischool.berkeley.edu/news/2026/sayash-kapoor-joins-uc-berkeley-focus-artificial-intelligence | **這是我第一輪給錯的資訊。** 柏克萊 2026-07-28 的新聞寫他的職位 "will start in July 2027"。第一輪我依普林斯頓大學出版社的作者介紹寫「現為」，沒有查到到任日期。正確寫法：「已獲聘為柏克萊資訊學院助理教授，2027 年 7 月到任」，目前仍不能寫成現職 |
| #16 | Zech 屬 California Pacific Medical Center；Oermann 屬西奈山伊坎醫學院 | 通過 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764 | |
| #13 | 死鮭魚 2012 年搞笑諾貝爾獎 | 通過 | https://www.scientificamerican.com/blog/scicurious-brain/announcing-the-2012-ignobel-prizes/ | 建議把這個 2012 得獎名單頁加為來源，目前 [S4] 那頁沒寫年份 |
| #15 | 《AI Snake Oil》2024，普林斯頓大學出版社 | 通過 | https://press.princeton.edu/books/hardcover/9780691249131/ai-snake-oil | |

**v2 總判定：退回。** 只剩 Kapoor 到任時間一處。

---

## 重審（v4，2026-12-10，內容 commit 67dc578）

| # | v4 的處理 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| Kapoor | 「已獲聘為加州大學柏克萊分校資訊學院助理教授，2027 年 7 月到任」 | 通過 | https://www.ischool.berkeley.edu/news/2026/sayash-kapoor-joins-uc-berkeley-focus-artificial-intelligence | 與柏克萊新聞 "will start in July 2027" 一致 |
| 評分要點 | 改為以「；」分隔的內容要點 | 通過 | 同張卡片的參考答案與內文 | #Q2 新要點「換醫院後分佈改變」：內文與提示都談外部驗證，Zech 等 2018 的外院 AUC 較低（第一輪 #6 已核對），有依據。 |

**v4 總判定：通過。**
