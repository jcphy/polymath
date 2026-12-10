---
content_id: quantum-history
content_updated: 2026-12-10.v2
verdict: 通過
reviewed: 2026-12-10
reviewed_commit: de5e581   # 內容分支 claude/project-thread-ncu4qs
---

查核日期 2026-12-10。

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | Wiesner 約 1970 年研究生時寫「共軛編碼」，被 IEEE 退稿；Bennett 保留一份；1983 年才發表 | 通過 | https://arxiv.org/pdf/quant-ph/0604072 | 1983 年刊於 SIGACT News 15(1)。Brassard 寫「投 IEEE Transactions on Information Theory」是他的推測 |
| 2 | 約 1982：Feynman 用量子系統模擬量子系統的動機（依使用者筆記） | 通過 | 使用者筆記第 47 行；https://research.ibm.com/blog/2025-turing-award | IBM 文章：Feynman 1981 年在 MIT Endicott House 會議提出 "computers ought to be quantum because the world is quantum"。建議加這個來源，並寫成「1981 年演講、1982 年論文」 |
| 3 | 1984 年 Bennett 與 Brassard 在印度班加羅爾 IEEE 研討會發表 BB84 | 通過 | Brassard 2006 | 1984 年 12 月。Brassard 也提到協定 1983 年就已在 IEEE ISIT 詳細描述過 |
| 4 | 1989 年 10 月第一次秘密量子傳輸，32.5 公分 | 通過 | 同上 | |
| 5 | Shor 1994：多項式時間分解質因數與離散對數 | 通過 | https://arxiv.org/abs/quant-ph/9508027 | FOCS 1994；擴充版 SIAM J. Comput. 26 (1997) |
| 6 | 威脅 RSA 等公開金鑰加密 | 通過 | 同上 | 摘要：這兩個問題 "have been used as the basis of several proposed cryptosystems" |
| 7 | Preskill 2018 提出 NISQ：幾十到幾百個沒有糾錯的量子位元 | 通過 | https://arxiv.org/abs/1801.00862 | 摘要寫 "50-100 qubits"；期刊 Quantum 2, 79 |
| 8 | Google 2019：53 量子位元 Sycamore、200 秒、超級電腦約一萬年；IBM 稱約 2.5 天 | 通過 | https://www.npr.org/2019/10/23/772710977/google-claims-to-achieve-quantum-supremacy-ibm-pushes-back | |
| 9 | 2022 諾貝爾：Aspect、Clauser、Zeilinger，糾纏光子、Bell 不等式、開創量子資訊科學 | 通過 | https://www.nobelprize.org/prizes/physics/2022/summary/ | |
| 10 | 2025 諾貝爾：Clarke、Devoret、Martinis，「電路中的巨觀量子穿隧與能量量子化」 | 通過 | https://www.nobelprize.org/prizes/physics/2025/press-release/ | |
| 11 | Q5 提示：「巨觀」指整個電路像單一量子粒子 | 通過 | 同上 | 新聞稿："behaved as if they were a single particle that filled the entire circuit" |
| 12 | 人物：Bennett（IBM）、Brassard（蒙特婁大學） | 通過 | IBM Research 2026-03-18 | Bennett 是 IBM Fellow。補充：兩人獲 2025 年 ACM 圖靈獎，可考慮加入 |
| 13 | 人物：Shor（MIT） | 通過 | https://math.mit.edu/directory/profile.html?pid=247 | MIT 應用數學 Morss 講座教授。1994 年論文時在 AT&T |
| 14 | 人物：Preskill（加州理工） | 通過 | https://www.preskill.caltech.edu | |
| 15 | Q2 提示：NIST 2024 年發布後量子密碼標準 | 通過 | https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards | |
| 16 | Q4 提示：未糾錯機器尚未展示明確、有實用價值的量子優勢 | 通過 | 使用者筆記第 157 行 | 這是筆記的判斷，內容有標明 |

## 總判定

全部通過。建議（非必要）：Feynman 改加 IBM 來源與 1981 年；Bennett 與 Brassard 的 2025 圖靈獎。

---

## 評分要點改版核對（2026-12-10.v2，2026-12-10，內容 commit de5e581）

內容策劃依 App 的要求只改了每張卡片的「評分要點」一行（以 `git diff ce518be de5e581` 確認，其他行除 `updated` 外都沒動）。逐張對照：新要點都出自同張卡片的參考答案或內文，沒有新增事實。

**判定：通過（維持）。**
