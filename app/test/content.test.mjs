// 執行：node --test app/test/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePublish, parseContentItem, reviewMatches } from '../js/content.js';
import { assess, conceptScore } from '../js/grader.js';
import { normalize } from '../js/llm.js';
import { pickSet, afterAnswer } from '../js/scheduler.js';

const SAMPLE = `---
id: sample-item   # 註解
topic: 測試主題
status: 待審
updated: 2026-12-10
sources:
  - id: S1
    type: 論文
    citation: 作者, 2020, 標題, 期刊
    url: https://example.org/a#b
  - id: S2
    type: 書
    citation: 另一本
---

## 重點
- 說法一。[S1]
- 說法二。[S2]

## 卡片
### Q1（層級 1）
- 問題：測試問題一？
- 參考答案：參考答案一。
- 評分要點：量測方式；樣本來源
- 提示：一則提示。
- 出處：[S1]

### Q2（層級 3）
- 問題：測試問題二？
- 參考答案：參考答案二，
  接續的一行。
- 評分要點：
  - 第一點
  - 第二點
- 出處：[S1][S2]
`;

test('parsePublish 讀表格、略過表頭與分隔列、取出連結目標', () => {
  const md = `| 內容 id | 內容檔 | 查核紀錄 | 登記日期 |
|---|---|---|---|
| \`sample-item\` | [x](content/測試/sample.md) | review/sample-item.md | 2026-12-11 |

（目前沒有內容）`;
  assert.deepEqual(parsePublish(md), [
    { id: 'sample-item', version: null, contentPath: 'content/測試/sample.md', reviewPath: 'review/sample-item.md', date: '2026-12-11' },
  ]);
  assert.deepEqual(parsePublish('| 內容 id | 內容檔 | 查核紀錄 | 登記日期 |\n|---|---|---|---|'), []);
});

test('parseContentItem 轉出卡片', () => {
  const cards = parseContentItem(SAMPLE);
  assert.equal(cards.length, 2);
  const [a, b] = cards;
  assert.equal(a.id, 'sample-item#Q1');
  assert.equal(a.topic, '測試主題');
  assert.equal(a.level, 1);
  assert.deepEqual(a.rubric, ['量測方式', '樣本來源']);
  assert.deepEqual(a.cite, ['S1']);
  assert.equal(a.sources[0].url, 'https://example.org/a#b');
  assert.deepEqual(a.keyPoints, ['說法一。[S1]', '說法二。[S2]']);
  assert.equal(b.level, 3);
  assert.equal(b.answer, '參考答案二，接續的一行。');
  assert.deepEqual(b.rubric, ['第一點', '第二點']);
  assert.equal(b.sources.length, 2);
});

test('parsePublish 依表頭名稱取欄，支援內容版本欄與不同欄序', () => {
  const md = `登記條件說明。

| 內容 id | 內容版本 | 內容檔 | 查核紀錄 | 登記日期 |
|---|---|---|---|---|
| wellbeing-history | 2026-12-10.v2 | content/幸福感/history.md | review/wellbeing-history.md | 2026-12-10 |
| ml-eval-pitfalls | 2026-12-10 | content/統計與ML陷阱/eval-pitfalls.md | review/ml-eval-pitfalls.md | 2026-12-10 |
`;
  const rows = parsePublish(md);
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[0], {
    id: 'wellbeing-history', version: '2026-12-10.v2',
    contentPath: 'content/幸福感/history.md', reviewPath: 'review/wellbeing-history.md', date: '2026-12-10',
  });
  assert.equal(rows[1].version, '2026-12-10');
  const swapped = parsePublish('| 查核紀錄 | 內容 id | 內容檔 |\n|:--|:--|:--|\n| review/a.md | a | content/a.md |');
  assert.deepEqual(swapped, [{ id: 'a', version: null, contentPath: 'content/a.md', reviewPath: 'review/a.md', date: '' }]);
});

test('reviewMatches 以完整字串比對版本', () => {
  const r = (v, d) => `---\ncontent_updated: ${d}\nverdict: ${v}\n---\n`;
  assert.equal(reviewMatches(r('通過', '2026-12-10.v2'), '2026-12-10.v2'), true);
  assert.equal(reviewMatches(r('通過', '2026-12-10.v1'), '2026-12-10.v2'), false);
  assert.equal(reviewMatches(r('通過', '2026-12-10'), '2026-12-10.v2'), false);
});

test('reviewMatches 要求通過且版本相同', () => {
  const r = (v, d) => `---\ncontent_id: x\ncontent_updated: ${d}\nverdict: ${v}\n---\n`;
  assert.equal(reviewMatches(r('通過', '2026-12-10'), '2026-12-10'), true);
  assert.equal(reviewMatches(r('退回', '2026-12-10'), '2026-12-10'), false);
  assert.equal(reviewMatches(r('通過', '2026-12-09'), '2026-12-10'), false);
});

test('assess 分出答到與可補上的，不確定時全部攤開', () => {
  const card = { rubric: ['自陳量表', '經驗取樣法'] };
  assert.deepEqual(assess(card, '他們用自陳量表問受試者'), { unsure: false, got: [0], missing: [1] });
  assert.deepEqual(assess(card, '', {}), { unsure: true, got: [], missing: [0, 1] });
  assert.deepEqual(assess(card, '有寫', { unsure: true }).unsure, true);
});

test('pickSet 最多抽 size 張、新卡片先出低層級，afterAnswer 拉長間隔', () => {
  const cards = [1, 2, 3, 1, 2].map((level, i) => ({ id: `c${i}`, level }));
  const store = { cardState: {} };
  const set = pickSet(cards, store, 3, 0, () => 0.5);
  assert.equal(set.length, 3);
  assert.equal(set[0].level, 1);
  const s1 = afterAnswer({ status: 'new', intervalDays: 0 }, { unsure: false, got: [0], missing: [] }, 0);
  assert.equal(s1.status, 'got');
  const s2 = afterAnswer(s1, { unsure: false, got: [0], missing: [] }, 0);
  assert.ok(s2.intervalDays > s1.intervalDays);
  const s3 = afterAnswer(s2, { unsure: true, got: [], missing: [0] }, 0);
  assert.equal(s3.status, 'got');
  assert.equal(s3.intervalDays, 0.5);
});

test('conceptScore：講到 1、一半 0.5', () => {
  assert.deepEqual(conceptScore({ got: [0], partial: [1], missing: [2] }), { value: 1.5, max: 3 });
  assert.deepEqual(conceptScore({ got: [], missing: [0, 1] }), { value: 0, max: 2 });
});

test('normalize：丟掉不在回答裡的引文，限制延伸等級，忽略重複與越界的要點', () => {
  const card = { rubric: ['甲', '乙'] };
  const answer = '我覺得甲很重要，因為丙';
  const r = normalize(card, {
    points: [
      { i: 0, verdict: 'got', quote: '甲很重要', note: 'ok' },
      { i: 0, verdict: 'missing', quote: '' },
      { i: 5, verdict: 'got' },
      { i: 1, verdict: 'weird', quote: '捏造的引文' },
    ],
    elaboration: { level: 9, note: '補了丙', unverified: ['因為丙', '不在回答裡'], conflicts: [{ quote: '丙', source_says: '來源寫丁' }, { quote: '不存在', source_says: 'x' }] },
  }, answer);
  assert.deepEqual([r.got, r.partial, r.missing], [[0], [], [1]]);
  assert.equal(r.notes[0].quote, '甲很重要');
  assert.equal(r.notes[1].quote, '');
  assert.equal(r.elaboration.level, 0);
  assert.deepEqual(r.elaboration.unverified, ['因為丙']);
  assert.deepEqual(r.elaboration.conflicts, [{ quote: '丙', sourceSays: '來源寫丁' }]);
});
