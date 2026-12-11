// 本機的回饋比對：不打分數，只把評分要點分成「你答到的」和「可以補上的」。
// 比對方式是字元雙字組重疊，很粗略，所以畫面上每一條都可以由使用者自己移過去。
// 之後若接 Claude API，只要換掉 assess()，回傳同樣的形狀即可。

const CJK = /[㐀-鿿豈-﫿]/;

function tokens(text) {
  const t = String(text || '').toLowerCase();
  const grams = new Set();
  // 中文：相鄰兩字一組
  const han = t.replace(/[^㐀-鿿豈-﫿]+/g, ' ').split(' ');
  for (const run of han) {
    if (run.length === 1) grams.add(run);
    for (let i = 0; i < run.length - 1; i++) grams.add(run.slice(i, i + 2));
  }
  // 拉丁字母與數字：整個字
  for (const w of t.match(/[a-z0-9]+/g) || []) if (w.length > 1) grams.add(w);
  return grams;
}

export function coverage(point, answer) {
  const p = tokens(point);
  if (!p.size) return 0;
  const a = tokens(answer);
  let hit = 0;
  for (const g of p) if (a.has(g)) hit++;
  return hit / p.size;
}

export const THRESHOLD = 0.34;

/**
 * @returns {{ unsure: boolean, got: number[], missing: number[] }} 索引指向 card.rubric
 */
export function assess(card, answer, { unsure = false } = {}) {
  const idx = card.rubric.map((_, i) => i);
  if (unsure || !String(answer || '').trim()) return { unsure: true, got: [], missing: idx };
  const got = [];
  const missing = [];
  for (const i of idx) (coverage(card.rubric[i], answer) >= THRESHOLD ? got : missing).push(i);
  return { unsure: false, got, missing };
}

/** 重要概念分數：講到 1、講到一半 0.5。回傳 { value, max } */
export function conceptScore(r) {
  const max = r.got.length + (r.partial?.length || 0) + r.missing.length;
  return { value: r.got.length + 0.5 * (r.partial?.length || 0), max };
}

export { CJK };
