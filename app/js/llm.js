// 用語言模型逐點判讀回答。接任何「OpenAI 相容」的 chat completions 端點：
//   本機 Ollama：     http://localhost:11434/v1        （需設 OLLAMA_ORIGINS 允許此網站）
//   LM Studio：       http://localhost:1234/v1
//   Google Gemini：   https://generativelanguage.googleapis.com/v1beta/openai
// 網址、模型與金鑰只存在這台裝置的 localStorage，不會進 repo。
// 回傳形狀與 grader.assess() 相同，另外多了 partial 與每點的說明。

const SYSTEM = `你是一位溫和、精確的學習夥伴，幫使用者對照自己的回答和參考答案。
規則：
- 不打分數、不寫「滿分」「答錯」「部分正確」這類評語。
- 逐條看「要點」，判斷使用者的回答有沒有講到同一件事。換句話說、舉例說明都算講到。
  - got：講到了。
  - partial：方向對但少了關鍵的一半。
  - missing：沒有講到。
- 對 got 與 partial，從使用者回答中「原文」引一小段（quote），不可改寫或捏造。
- note 一句話（30 字內）：got 時說他抓到了什麼；partial 時說還差哪一半；missing 時留空字串。
- 只能用參考答案與要點裡的資訊補充。參考答案沒提到的事，不要自己補，必要時寫「參考資料沒有提到」。
- 另外評估「延伸」：使用者有沒有超出要點，正確地補充原因、例子、相關概念或推論。
  只能用「參考答案」與「來源內容」查證。查證不到的說法放進 unverified（原文引用），不要判斷它對或錯。
  與來源矛盾的說法放進 conflicts，並用一句話說來源怎麼寫。
  elaboration.level：
  0 = 沒有超出要點（只講要點完全沒問題，這不是缺點）
  1 = 有延伸，但較淺，或大多無法從來源查證
  2 = 正確延伸：補了原因、例子或條件，且來源支持
  3 = 延伸並連到其他概念或做出合理推論，且來源支持
- 用詞溫和、具體，不寫「答錯」。
- 只輸出 JSON，不要 Markdown。格式：
{"points":[{"i":0,"verdict":"got|partial|missing","quote":"","note":""}],
 "elaboration":{"level":0,"note":"","unverified":[],"conflicts":[{"quote":"","source_says":""}]}}
elaboration.note：一句話（40 字內），說他延伸了什麼；level 0 時留空字串。`;

function userPrompt(card, answer) {
  const points = card.rubric.map((r, i) => `${i}. ${r}`).join('\n');
  return `問題：${card.question}

參考答案：${card.answer}

來源內容（同一個內容項目的重點，已查核）：
${(card.keyPoints || []).map((k) => '- ' + k).join('\n') || '（無）'}

要點：
${points}

使用者的回答：
${answer}`;
}

export function isConfigured(cfg) {
  return !!(cfg && cfg.enabled && cfg.baseUrl && cfg.model);
}

function endpoint(baseUrl) {
  return baseUrl.replace(/\/+$/, '') + '/chat/completions';
}

function parseJson(text) {
  const t = String(text || '').trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
  try {
    return JSON.parse(t);
  } catch {
    const m = t.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
    throw new Error('模型沒有回傳 JSON');
  }
}

async function call(cfg, messages, { timeoutMs = 25000, json = true } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (cfg.apiKey) headers.Authorization = `Bearer ${cfg.apiKey}`;
    const body = { model: cfg.model, messages, temperature: 0.2 };
    if (json) body.response_format = { type: 'json_object' };
    const res = await fetch(endpoint(cfg.baseUrl), { method: 'POST', headers, body: JSON.stringify(body), signal: ctrl.signal });
    if (!res.ok) {
      const detail = (await res.text().catch(() => '')).slice(0, 200);
      throw new Error(`連線失敗（${res.status}）${detail ? '：' + detail : ''}`);
    }
    const data = await res.json();
    return data?.choices?.[0]?.message?.content ?? '';
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('等太久沒有回應');
    if (e instanceof TypeError) throw new Error('連不到這個網址（可能是 CORS、網址錯誤，或手機連不到電腦上的 http 服務）');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

/** 把模型輸出整理成 App 用的形狀；任何不合格的欄位都保守處理 */
export function normalize(card, raw, answer) {
  const n = card.rubric.length;
  const verdicts = new Array(n).fill(null);
  const notes = {};
  for (const p of Array.isArray(raw?.points) ? raw.points : []) {
    const i = Number(p?.i);
    if (!Number.isInteger(i) || i < 0 || i >= n || verdicts[i]) continue;
    const v = ['got', 'partial', 'missing'].includes(p.verdict) ? p.verdict : 'missing';
    let quote = typeof p.quote === 'string' ? p.quote.trim() : '';
    // 引文必須真的出現在回答裡，否則丟掉，避免模型捏造使用者說過的話
    if (quote && !answer.includes(quote)) quote = '';
    verdicts[i] = v;
    notes[i] = { quote, note: typeof p.note === 'string' ? p.note.trim().slice(0, 80) : '' };
  }
  const got = [];
  const partial = [];
  const missing = [];
  verdicts.forEach((v, i) => (v === 'got' ? got : v === 'partial' ? partial : missing).push(i));
  const e = raw?.elaboration || {};
  const lv = Number(e.level);
  const inAnswer = (q) => typeof q === 'string' && q.trim() && answer.includes(q.trim());
  const elaboration = {
    level: Number.isInteger(lv) && lv >= 0 && lv <= 3 ? lv : 0,
    note: typeof e.note === 'string' ? e.note.trim().slice(0, 100) : '',
    unverified: (Array.isArray(e.unverified) ? e.unverified : []).filter(inAnswer).map((q) => q.trim()).slice(0, 3),
    conflicts: (Array.isArray(e.conflicts) ? e.conflicts : [])
      .filter((c) => c && inAnswer(c.quote) && typeof c.source_says === 'string')
      .map((c) => ({ quote: c.quote.trim(), sourceSays: c.source_says.trim().slice(0, 120) }))
      .slice(0, 3),
  };
  return { unsure: false, got, partial, missing, notes, elaboration, by: 'model' };
}

export async function assessWithModel(cfg, card, answer) {
  const text = await call(cfg, [
    { role: 'system', content: SYSTEM },
    { role: 'user', content: userPrompt(card, answer) },
  ]);
  return normalize(card, parseJson(text), answer);
}

/** 設定頁的「測試連線」 */
export async function ping(cfg) {
  const text = await call(cfg, [{ role: 'user', content: '只回覆 JSON：{"ok":true}' }], { timeoutMs: 15000 });
  parseJson(text);
  return true;
}

export const PRESETS = [
  { label: 'Ollama（本機）', baseUrl: 'http://localhost:11434/v1', model: 'qwen2.5:7b' },
  { label: 'LM Studio（本機）', baseUrl: 'http://localhost:1234/v1', model: '' },
  { label: 'Gemini', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-flash-latest' },
];
