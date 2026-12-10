// 輕量間隔複習。只在背景決定抽哪幾張，不產生「今天到期 N 張」之類的數字。
// status: new（沒看過）→ touched（看過、還在長）→ got（這張搞懂了一格）
const HOUR = 3600e3;
const DAY = 24 * HOUR;

export function stateOf(store, id) {
  return store.cardState[id] || { status: 'new', intervalDays: 0, due: 0, deepen: false, lastSeen: 0 };
}

function shuffle(arr, rand = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 抽一小組。優先順序：已到時間的 → 新卡片 → 其他（最早該出現的先）。
 * 永遠抽得到東西：不打開不會累積，打開也不會「沒得玩」。
 */
export function pickSet(cards, store, size, now = Date.now(), rand = Math.random) {
  const withState = cards.map((c) => ({ c, s: stateOf(store, c.id) }));
  const due = shuffle(withState.filter((x) => x.s.status !== 'new' && x.s.due <= now), rand);
  const fresh = shuffle(withState.filter((x) => x.s.status === 'new'), rand).sort((a, b) => a.c.level - b.c.level);
  const rest = withState.filter((x) => x.s.status !== 'new' && x.s.due > now).sort((a, b) => a.s.due - b.s.due);
  const picked = [];
  const seen = new Set();
  for (const x of [...due, ...fresh, ...rest]) {
    if (picked.length >= size) break;
    if (seen.has(x.c.id)) continue;
    seen.add(x.c.id);
    picked.push(x.c);
  }
  return picked;
}

/** 依作答結果更新狀態 */
export function afterAnswer(prev, result, now = Date.now()) {
  const s = { ...prev, lastSeen: now };
  const total = result.got.length + result.missing.length;
  const all = total > 0 && result.missing.length === 0;
  if (result.unsure) {
    s.status = s.status === 'got' ? 'got' : 'touched';
    s.intervalDays = 0.5;
  } else if (all) {
    s.status = 'got';
    s.intervalDays = Math.min(60, Math.max(2, (s.intervalDays || 1) * 2.5));
  } else {
    s.status = s.status === 'got' ? 'got' : 'touched';
    s.intervalDays = Math.max(1, Math.min(s.intervalDays || 1, 4));
  }
  s.due = now + s.intervalDays * DAY;
  return s;
}

/** 「之後再看」：幾個小時後再出現，不影響理解狀態 */
export function later(prev, now = Date.now()) {
  return { ...prev, status: prev.status === 'new' ? 'touched' : prev.status, due: now + 4 * HOUR, lastSeen: now };
}
