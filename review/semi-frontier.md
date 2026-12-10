---
content_id: semi-frontier
content_updated: 2026-12-10.v2
reviewed: 2026-12-10
reviewed_commit: 67dc578   # 內容分支 claude/project-thread-ncu4qs（半導體內容自 ce518be 起只有評分要點一行有改）
verdict: 通過
---

| # | 說法 | 判定 | 查證來源 | 備註 |
|---|---|---|---|---|
| 1 | N2 是台積電第一個 GAA 奈米片製程；2025 年第四季在高雄 Fab 22 量產 | 通過 | https://www.techspot.com/news/110755-tsmc-2nm-n2-process-officially-enters-volume-production.html | 原文 "first implementation of gate-all-around (GAA) nanosheet transistors"、"volume production began in 4Q25"、"Fab 22 facility near Kaohsiung"；報導日期 2025-12-30 |
| 2 | 台積電官網：N2 已於 2025 年進入量產 | 通過 | https://www.tsmc.com/english/dedicatedfoundry/technology/platform_HPC_tech_advancedTech | "entered volume production in 2025"（2026-12-10 擷取）|
| 3 | N2P 沿用 N2 設計規則；對 N3E 同功耗快 18%、同速度省 36%、邏輯密度 1.2 倍 | 通過 | 同上 | 一致 |
| 4 | A16 奈米片＋Super Power Rail 背面供電，讓出正面佈線、降低 IR drop；2026 年可量產；對 N2P 快 8–10% 或省 15–20% | 通過 | 同上 | 官網 "targeting to be production ready in 2026" |
| 5 | EUV 13.5 nm、DUV 193 nm；NXE NA 0.33 → EXE 0.55；關鍵尺寸 13 → 8 nm | 通過 | https://www.asml.com/en/company/stories/2024/5-things-high-na-euv | 一致 |
| 6 | Intel 2023 年 12 月收到第一台 High-NA 系統的模組；客戶 2025–2026 年進入大量生產 | 通過 | 同上 | "shipped the first modules of the first High NA EUV lithography system to Intel in December 2023"；"high-volume manufacturing in 2025–2026" |
| 7 | Q4「減少多重曝光、簡化製程」 | 通過 | 同上 | ASML 原文說晶片廠為了繞過解析度限制改用「更複雜的製程」，EXE 的 8 nm 讓製程簡化。原文沒有寫 multi-patterning 這個詞，但它指的就是這類繞道做法，判定通過 |
| 8 | 2023 年 Nvidia 主管表示瓶頸在封裝；H 系列用台積電 2.5D CoWoS；台積電估約 1.5 年消化積壓 | 通過 | https://www.tomshardware.com/news/nvidia-gpu-supply-packaging-chip-wafers | 主管是 DGX 副總裁 Charlie Boyle；2023-08-04 |
| 9 | Q2 提示：「問題不在 GPU，而在板子上某些元件的積壓」 | 通過 | 同上 | 與 Boyle 原話一致 |
| 10 | 2Q25 代工營收 417 億美元創新高；台積電約 302 億、70.2%；三星 7.3%、中芯 5.1%、聯電 4.4%、格芯 3.9% | 通過 | https://www.trendforce.com/presscenter/news/20250901-12691.html | 台積電 302.4 億美元；名次一致。這是前十大代工廠的統計，屬單季快照，內容已標季度 |
| 11 | 人物與機構表、評分要點 | 通過 | 同上各條 | |

**總判定：通過。** 時效提醒：市占與製程時程是 2025–2026 年的快照，日後有新季度資料時建議更新。
