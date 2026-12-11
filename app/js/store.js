// 本機儲存。資料模型對應企劃書第 8 節：Attempt、CardState，以及預留給空間 B 的 projects。
const KEY = 'polymath.v1';

function blank() {
  return {
    version: 1,
    settings: {},
    topic: null, // 目前選的主題，null 表示全部
    cardState: {}, // cardId -> { status, intervalDays, due, deepen, lastSeen }
    attempts: [], // { cardId, at, answer, unsure, got, missing }
    projects: [], // 空間 B（第二階段）：{ name, whereStopped, nextStep }
  };
}

let mem = null;
const storage = typeof localStorage !== 'undefined' ? localStorage : null;

export function load() {
  if (mem) return mem;
  try {
    mem = { ...blank(), ...JSON.parse(storage?.getItem(KEY) || '{}') };
  } catch {
    mem = blank();
  }
  return mem;
}

export function save() {
  try {
    storage?.setItem(KEY, JSON.stringify(mem));
  } catch {
    /* 儲存空間滿了也不擋使用者 */
  }
}

export function update(fn) {
  fn(load());
  save();
}

// 作答紀錄只留最近 500 筆，避免無限長大
export function addAttempt(a) {
  update((s) => {
    s.attempts.push(a);
    if (s.attempts.length > 500) s.attempts.splice(0, s.attempts.length - 500);
  });
}

// 清除作答紀錄與卡片狀態，保留設定（含模型連線）
export function reset() {
  const keep = load().settings;
  mem = { ...blank(), settings: keep };
  save();
}
