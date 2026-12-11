import { DEFAULTS, MAX_SET_SIZE, PATHS } from './config.js';
import { loadPublishedCards } from './content.js';
import { assess, coverage, conceptScore } from './grader.js';
import { pickSet, stateOf, afterAnswer, later } from './scheduler.js';
import * as store from './store.js';
import { icon } from './icons.js';
import { assessWithModel, isConfigured, ping, PRESETS } from './llm.js';

const LAYER_NAMES = { 1: '講得出大架構', 2: '知道去哪查、怎麼拆', 3: '細節' };

const view = document.getElementById('view');
const bar = document.getElementById('bar');

const app = {
  cards: [],
  demo: false,
  loadNote: '',
  session: null, // { set, i, phase, answer, result }
};

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** 內容裡只允許少量行內 Markdown：**粗體**、*斜體*、`程式碼`、[S1] 出處標記。先跳脫再替換，不接受 HTML。 */
const md = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/((?:\[S\d+\])+)/g, (m) => `<span class="cite">${m.replace(/[\[\]]/g, ' ').trim().replace(/\s+/g, '・')}</span>`);

function settings() {
  const s = { ...DEFAULTS, ...store.load().settings };
  s.setSize = Math.max(1, Math.min(MAX_SET_SIZE, Number(s.setSize) || MAX_SET_SIZE));
  return s;
}

function topics() {
  const seen = new Map();
  for (const c of app.cards) seen.set(c.topic, (seen.get(c.topic) || []).concat(c));
  return seen;
}

function currentCards() {
  const t = store.load().topic;
  const list = t ? app.cards.filter((c) => c.topic === t) : app.cards;
  return list.length ? list : app.cards;
}

/* ---------- 載入 ---------- */

async function fetchText(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
}

async function boot() {
  renderLoading();
  const { cards, skipped, error } = await loadPublishedCards(PATHS, fetchText);
  if (skipped.length) console.warn('[polymath] 略過的內容項目', skipped);
  app.cards = cards;
  app.demo = false;
  if (!cards.length && settings().showDemoWhenEmpty) {
    try {
      app.cards = JSON.parse(await fetchText(PATHS.demo));
      app.demo = true;
    } catch {
      app.cards = [];
    }
  }
  if (error) app.loadNote = '讀不到發布清單，可能是用檔案直接開啟。請從 repo 根目錄啟動本機伺服器。';
  const t = store.load().topic;
  if (t && !app.cards.some((c) => c.topic === t)) store.update((s) => (s.topic = null));
  renderHome();
}

/* ---------- 共用 ---------- */

function setBar(html) {
  bar.innerHTML = html;
}

function homeBar() {
  setBar(`
    <span class="wordmark">Polymath</span>
    <nav class="bar-actions" aria-label="其他頁面">
      <button class="icon-btn" data-go="topics" aria-label="主題">${icon.strata()}<span>主題</span></button>
      <button class="icon-btn" data-go="settings" aria-label="設定">${icon.sliders()}<span>設定</span></button>
    </nav>`);
}

function backBar(label = '回首頁', title = '') {
  setBar(`
    <button class="icon-btn back" data-go="home">${icon.back()}<span>${label}</span></button>
    ${title ? `<span class="bar-title">${esc(title)}</span>` : ''}`);
}

function show(html, focusSel) {
  stopMic();
  view.innerHTML = html;
  view.scrollTop = 0;
  window.scrollTo(0, 0);
  const f = focusSel && view.querySelector(focusSel);
  if (f) f.focus({ preventScroll: true });
}

/** 地層圖：三層由下往上，標出這張卡片在哪一層 */
function strata(level, { animate = false } = {}) {
  const rows = [3, 2, 1]
    .map(
      (n) => `<div class="stratum ${n === level ? 'is-here' : ''} ${animate && n === level ? 'reveal' : ''}" data-layer="${n}">
        <span class="stratum-num">${n}</span><span class="stratum-name">${LAYER_NAMES[n]}</span>
      </div>`
    )
    .join('');
  return `<div class="strata" role="img" aria-label="第 ${level} 層：${LAYER_NAMES[level]}">${rows}</div>`;
}

function demoNote() {
  if (!app.demo) return '';
  return `<p class="demo-note"><strong>示範卡片</strong>目前還沒有查核通過的內容。這幾張只在介紹 App 怎麼用，不是要記住的知識。</p>`;
}

/* ---------- 首頁 ---------- */

function renderLoading() {
  homeBar();
  show(`<section class="home"><div class="skeleton" aria-hidden="true"></div><p class="sr-only">載入中</p></section>`);
}

function renderHome(note = '') {
  app.session = null;
  homeBar();
  const tmap = topics();
  const current = store.load().topic;
  if (!app.cards.length) {
    show(`<section class="home">
      <h1 class="home-title">還沒有卡片</h1>
      <p class="lede">內容查核通過、登記到發布清單之後，就會出現在這裡。不急，也不會因為空著而累積任何東西。</p>
      ${app.loadNote ? `<p class="quiet">${esc(app.loadNote)}</p>` : ''}
    </section>`);
    return;
  }
  const chips =
    tmap.size > 1
      ? `<div class="chips" role="radiogroup" aria-label="主題">
          <button class="chip" role="radio" aria-checked="${!current}" data-topic="">全部</button>
          ${[...tmap.keys()]
            .map((t) => `<button class="chip" role="radio" aria-checked="${current === t}" data-topic="${esc(t)}">${esc(t)}</button>`)
            .join('')}
        </div>`
      : `<p class="topic-single">${esc([...tmap.keys()][0])}</p>`;
  show(`<section class="home">
    ${note ? `<p class="after-note" role="status">${esc(note)}</p>` : ''}
    <h1 class="home-title">搞懂一點點</h1>
    ${chips}
    <button class="primary big" data-act="start">${icon.plus()}<span>來一小組</span></button>
    <p class="quiet">一兩分鐘。隨時可以離開。</p>
    ${demoNote()}
    ${app.loadNote ? `<p class="quiet">${esc(app.loadNote)}</p>` : ''}
  </section>`);
}

/* ---------- 一小組 ---------- */

function startSet() {
  const s = settings();
  const set = pickSet(currentCards(), store.load(), s.setSize);
  if (!set.length) return renderHome();
  app.session = { set, i: 0, mode: s.mode };
  renderCard();
}

function card() {
  return app.session.set[app.session.i];
}

function renderCard() {
  const c = card();
  const sess = app.session;
  sess.answer = '';
  sess.result = null;
  if (sess.mode === 'read-first' && c.keyPoints?.length) return renderRead();
  renderQuestion();
}

/** 先讀模式只給一小段：從內容項目的重點裡挑和這張卡片最相關的兩條 */
function readingFor(c, max = 2) {
  const target = `${c.question} ${c.answer}`;
  return (c.keyPoints || [])
    .map((p, i) => ({ p, i, score: coverage(p, target) + ((p.match(/S\d+/g) || []).some((s) => c.cite?.includes(s)) ? 0.05 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.p);
}

function renderRead() {
  const c = card();
  const points = readingFor(c);
  backBar('離開', c.topic);
  show(
    `<article class="pane">
      <h1 class="read-title">先讀一小段</h1>
      <ul class="points">${points.map((p) => `<li>${md(p)}</li>`).join('')}</ul>
      ${c.demo ? '<p class="demo-tag">示範</p>' : ''}
      <div class="actions"><button class="primary" data-act="to-question">${icon.arrow()}<span>讀好了，問我吧</span></button></div>
    </article>`,
    '[data-act="to-question"]'
  );
}

function renderQuestion() {
  const c = card();
  backBar('離開', c.topic);
  show(
    `<article class="pane">
      <h1 class="question" id="q">${md(c.question)}</h1>
      ${c.demo ? '<p class="demo-tag">示範</p>' : ''}
      <form class="answer-form" data-form="answer">
        <label class="sr-only" for="answer">你的回答</label>
        <div class="answer-box">
          <textarea id="answer" name="answer" rows="5" aria-describedby="q" placeholder="${Speech ? '用自己的話說或寫，幾個關鍵字也可以。' : '用自己的話寫，或按鍵盤上的麥克風用說的。'}"></textarea>
          ${micButton()}
        </div>
        <div class="actions">
          <button type="submit" class="primary" data-act="submit">${icon.arrow()}<span>看回饋</span></button>
          <button type="button" class="secondary" data-act="unsure">我不確定</button>
        </div>
        <p class="mic-note quiet small" role="status"></p>
        <p class="hint-keys">⌘ / Ctrl + Enter 送出</p>
      </form>
    </article>`,
    '#answer'
  );
}

function llmConfig() {
  return store.load().settings.llm || {};
}

/** 排程只分「全部講到」與否：講到一半的算還沒講到 */
const forSchedule = (r) => ({ ...r, missing: [...r.missing, ...(r.partial || [])] });

async function submit(unsure) {
  const c = card();
  const sess = app.session;
  const answer = unsure ? '' : (view.querySelector('#answer')?.value || '').trim();
  let result = assess(c, answer, { unsure });
  if (!result.unsure && isConfigured(llmConfig())) {
    renderJudging(c, answer);
    try {
      result = await assessWithModel(llmConfig(), c, answer);
    } catch (e) {
      result.fallback = e.message;
    }
    if (app.session !== sess || card() !== c) return; // 使用者已離開
  }
  sess.answer = answer;
  sess.result = result;
  store.addAttempt({
    cardId: c.id, at: Date.now(), answer, unsure: result.unsure,
    got: result.got, partial: result.partial || [], missing: result.missing, by: result.by || 'local',
    concept: result.unsure ? null : conceptScore(result), elaboration: result.elaboration?.level ?? null,
  });
  sess.prevState = stateOf(store.load(), c.id);
  store.update((s) => (s.cardState[c.id] = afterAnswer(sess.prevState, forSchedule(result))));
  renderFeedback(true);
}

function renderJudging(c, answer) {
  backBar('離開', c.topic);
  show(`<article class="pane feedback" aria-busy="true">
    <p class="asked">${md(c.question)}</p>
    <section class="fb">
      <h2>正在對照你的回答</h2>
      <blockquote class="yours">${esc(answer)}</blockquote>
      <div class="judging" aria-hidden="true"><span></span><span></span><span></span></div>
    </section>
  </article>`);
}

function moveToGot(idx) {
  const r = app.session.result;
  r.missing = r.missing.filter((i) => i !== idx);
  r.partial = (r.partial || []).filter((i) => i !== idx);
  r.got = [...r.got, idx].sort((a, b) => a - b);
  if (r.notes?.[idx]) r.notes[idx].note = '';
  r.unsure = false;
  const c = card();
  // 使用者自己判斷有答到：用修正後的結果重算這張卡片的狀態
  store.update((s) => {
    const now = stateOf(s, c.id);
    let next = { ...afterAnswer(app.session.prevState, forSchedule(r)), deepen: now.deepen };
    if (app.session.laterFor === c.id) next = { ...later(next), prevDue: next.due };
    s.cardState[c.id] = next;
  });
  renderFeedback(false);
}

const ELAB = ['沒有超出要點', '有延伸', '正確延伸', '延伸並連結'];

function elaborationBlock(e) {
  if (!e) return '';
  const parts = [];
  if (e.note) parts.push(`<p class="extra">${icon.plus()}<span>${esc(e.note)}</span></p>`);
  if (e.conflicts?.length)
    parts.push(`<ul class="check-list">${e.conflicts
      .map((c) => `<li><q>${esc(c.quote)}</q><span>來源的寫法：${esc(c.sourceSays)}</span></li>`)
      .join('')}</ul>`);
  if (e.unverified?.length)
    parts.push(`<p class="quiet small">這些說法這張卡片的來源沒有提到，無法查證：${e.unverified.map((q) => `<q>${esc(q)}</q>`).join('、')}</p>`);
  return parts.join('');
}

/** 分數列：低調、只看這一題，不累計 */
function scoreStrip(r) {
  if (r.unsure) return '';
  const cs = conceptScore(r);
  if (!cs.max) return '';
  const seg = [
    ...r.got.map(() => 'full'),
    ...(r.partial || []).map(() => 'half'),
    ...r.missing.map(() => 'empty'),
  ].map((k) => `<span class="seg-${k}"></span>`).join('');
  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
  const e = r.elaboration;
  const elab = e
    ? `<div class="score"><span class="score-label">延伸</span><span class="dots" aria-hidden="true">${[1, 2, 3]
        .map((n) => `<span class="${n <= e.level ? 'on' : ''}"></span>`)
        .join('')}</span><span class="score-val">${e.level} / 3・${ELAB[e.level]}</span></div>`
    : `<div class="score is-off"><span class="score-label">延伸</span><span class="score-val">要接語言模型才看得出來</span></div>`;
  return `<div class="scores" aria-label="這一題的對照">
    <div class="score"><span class="score-label">重要概念</span><span class="meter" aria-hidden="true">${seg}</span><span class="score-val">${fmt(cs.value)} / ${cs.max}</span></div>
    ${elab}
  </div>`;
}

function rightBlock(c, r, answer) {
  if (r.unsure) {
    return `<p>你選了「不確定」。這是有用的訊號：這張卡片會早一點再回來，下面直接把完整的樣子攤開。</p>`;
  }
  const yours = `<blockquote class="yours">${esc(answer)}</blockquote>`;
  const partial = r.partial || [];
  const extra = elaborationBlock(r.elaboration);
  if (!r.got.length && !partial.length) {
    return `${yours}${extra}<p>下面這幾點，對照看看你是不是用別的說法講到了同一件事，是的話按「我有答到」。</p>`;
  }
  const detail = (i) => {
    const n = r.notes?.[i];
    if (!n || (!n.quote && !n.note)) return '';
    return `<span class="why">${n.quote ? `<q>${esc(n.quote)}</q>` : ''}${n.note ? `<span>${esc(n.note)}</span>` : ''}</span>`;
  };
  const items = [
    ...r.got.map((i) => `<li class="is-got">${icon.check()}<span class="pt"><span>${md(c.rubric[i])}</span>${detail(i)}</span></li>`),
    ...partial.map(
      (i) => `<li class="is-half"><span class="half" aria-hidden="true"></span><span class="pt"><span>${md(c.rubric[i])}<span class="tag">講到一半</span></span>${detail(i)}<button class="text-btn" data-got="${i}">我有講完整</button></span></li>`
    ),
  ].join('');
  return `${yours}<ul class="got">${items}</ul>${extra}`;
}

function renderFeedback(animate) {
  const c = card();
  const sess = app.session;
  const r = sess.result;
  const st = stateOf(store.load(), c.id);
  const last = sess.i >= sess.set.length - 1;
  const laterOn = sess.laterFor === c.id;
  backBar('離開', c.topic);
  const missing = r.missing.length
    ? `<ul class="missing">${r.missing
        .map(
          (i) => `<li><span>${md(c.rubric[i])}</span>${
            r.unsure ? '' : `<button class="text-btn" data-got="${i}">我有答到</button>`
          }</li>`
        )
        .join('')}</ul>`
    : `<p>要點都講到了。</p>`;
  const sources = (c.sources || [])
    .map((s) => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.citation)}</a>` : esc(s.citation)}</li>`)
    .join('');
  show(
    `<article class="pane feedback ${animate ? 'enter' : ''}">
      <p class="asked">${md(c.question)}</p>
      ${scoreStrip(r)}
      <section class="fb fb-right" aria-labelledby="h-right">
        <h2 id="h-right">${r.unsure ? '先停在這裡也可以' : r.got.length || r.partial?.length ? '你答對的部分' : '你寫下的版本'}</h2>
        ${rightBlock(c, r, sess.answer)}
        ${r.fallback ? `<p class="quiet small">這次改用本機比對：${esc(r.fallback)}</p>` : ''}
      </section>
      <section class="fb fb-missing" aria-labelledby="h-missing">
        <h2 id="h-missing">${r.unsure ? '完整的樣子' : '補上缺的部分'}</h2>
        ${missing}
        <details class="reference" ${r.unsure ? 'open' : ''}>
          <summary>參考答案</summary>
          <p>${md(c.answer)}</p>
          ${sources ? `<ul class="sources" aria-label="出處">${sources}</ul>` : ''}
        </details>
      </section>
      ${c.tip ? `<section class="fb fb-tip" aria-labelledby="h-tip"><h2 id="h-tip">小提示</h2><p>${md(c.tip)}</p></section>` : ''}
      <section class="fb fb-layer" aria-labelledby="h-layer">
        <h2 id="h-layer">這張在第 ${c.level} 層</h2>
        ${strata(c.level, { animate })}
        ${c.level <= 2 && st.status === 'got' ? '<p class="quiet">前兩層就算搞懂了一格。</p>' : ''}
      </section>
      ${c.demo ? '<p class="demo-tag">示範</p>' : ''}
      <div class="actions fb-actions">
        <button class="primary" data-act="next">${icon.arrow()}<span>${last ? '結束' : '下一張'}</span></button>
        <button class="toggle" aria-pressed="${laterOn}" data-act="later">${icon.clock()}<span>之後再看</span></button>
        <button class="toggle" aria-pressed="${!!st.deepen}" data-act="deepen">${icon.bookmark()}<span>這張我想深入</span></button>
      </div>
    </article>`,
    animate ? '#h-right' : null
  );
}

function next() {
  const sess = app.session;
  if (sess.i >= sess.set.length - 1) return renderHome('這組玩完了。想再來一組也可以，離開也可以。');
  sess.i++;
  renderCard();
}

/* ---------- 主題頁 ---------- */

function renderTopics() {
  backBar('回首頁');
  const s = store.load();
  const blocks = [...topics()]
    .map(([name, cards]) => {
      const layers = [3, 2, 1]
        .map((n) => {
          const inLayer = cards.filter((c) => c.level === n);
          const cells = inLayer
            .map((c) => {
              const st = stateOf(s, c.id).status;
              const label = st === 'got' ? '搞懂了' : st === 'touched' ? '碰過' : '還沒碰過';
              return `<span class="cell ${st}" title="${esc(c.question)}（${label}）"></span>`;
            })
            .join('');
          return `<div class="core-row"><span class="core-label">${n}　${LAYER_NAMES[n]}</span><span class="cells">${cells || '<span class="none">這層還沒有卡片</span>'}</span></div>`;
        })
        .join('');
      const deep = cards.filter((c) => stateOf(s, c.id).deepen);
      return `<section class="topic">
        <h2>${esc(name)}</h2>
        <div class="core">${layers}</div>
        ${
          deep.length
            ? `<h3>想深入的</h3><ul class="deep">${deep.map((c) => `<li>${esc(c.question)}</li>`).join('')}</ul>`
            : ''
        }
      </section>`;
    })
    .join('');
  show(`<article class="pane">
    <h1 class="page-title">主題</h1>
    <p class="legend"><span class="cell got"></span>搞懂了<span class="cell touched"></span>碰過<span class="cell new"></span>還沒碰過</p>
    ${blocks || '<p class="quiet">還沒有卡片。</p>'}
    ${demoNote()}
  </article>`);
}

/* ---------- 設定 ---------- */

function judgeSetting() {
  const c = llmConfig();
  const on = !!c.enabled;
  return `<section class="setting" aria-labelledby="h-judge">
    <h2 id="h-judge">回饋怎麼對照</h2>
    <div class="seg" role="radiogroup" aria-label="回饋怎麼對照">
      <button role="radio" aria-checked="${!on}" data-llm-enabled="false">本機比對</button>
      <button role="radio" aria-checked="${on}" data-llm-enabled="true">語言模型</button>
    </div>
    <p class="quiet">${on
      ? '逐條判斷每個要點講到、講到一半或還沒講到，引用你的原話，只用參考答案補充。'
      : '用關鍵字粗略比對，不需要網路。對不上的要點可以自己按「我有答到」。'}</p>
    ${on ? `<div class="llm-form">
      <div class="presets" role="group" aria-label="常用設定">${PRESETS.map(
        (p, i) => `<button class="chip" data-preset="${i}" aria-pressed="${c.baseUrl === p.baseUrl}">${esc(p.label)}</button>`
      ).join('')}</div>
      <label class="field"><span>網址</span><input id="llm-baseUrl" type="url" inputmode="url" autocomplete="off" spellcheck="false" value="${esc(c.baseUrl || '')}" placeholder="https://…/v1"></label>
      <label class="field"><span>模型</span><input id="llm-model" type="text" autocomplete="off" spellcheck="false" value="${esc(c.model || '')}" placeholder="例如 gemini-flash-latest"></label>
      <label class="field"><span>金鑰</span><input id="llm-apiKey" type="password" autocomplete="off" spellcheck="false" value="${esc(c.apiKey || '')}" placeholder="本機模型可以留空"></label>
      <p class="quiet small">網址、模型與金鑰只存在這台裝置，不會上傳到 repo。手機請用 Gemini 這類 https 服務；電腦上的本機模型手機連不到。</p>
      <div class="actions"><button class="secondary" data-act="ping">測試連線</button><span class="ping-status" role="status"></span></div>
    </div>` : ''}
  </section>`;
}

function saveLlm(patch) {
  store.update((s) => (s.settings.llm = { ...(s.settings.llm || {}), ...patch }));
}

function renderSettings() {
  backBar('回首頁');
  const s = settings();
  const seg = (name, value, options) =>
    `<div class="seg" role="radiogroup" aria-label="${name}">${options
      .map(([v, label]) => `<button role="radio" aria-checked="${String(value) === String(v)}" data-set="${name}" data-val="${v}">${label}</button>`)
      .join('')}</div>`;
  show(`<article class="pane settings">
    <h1 class="page-title">設定</h1>
    <section class="setting">
      <h2>一小組幾張</h2>
      ${seg('setSize', s.setSize, [[1, '1'], [2, '2'], [3, '3']])}
      <p class="quiet">最多 3 張，累的時候選 1 張。</p>
    </section>
    <section class="setting">
      <h2>順序</h2>
      ${seg('mode', s.mode, [['ask-first', '先問再解釋'], ['read-first', '先讀再問']])}
    </section>
    ${judgeSetting()}
    <section class="setting">
      <h2>示範卡片</h2>
      ${seg('showDemoWhenEmpty', s.showDemoWhenEmpty, [[true, '沒有內容時顯示'], [false, '不顯示']])}
    </section>
    <section class="setting">
      <h2>研究重啟</h2>
      <p class="quiet">綁在手上研究的小工具，第二階段才會出現。</p>
    </section>
    <section class="setting">
      <h2>本機紀錄</h2>
      <p class="quiet">作答紀錄只存在這台裝置。</p>
      <button class="secondary danger" data-act="reset">清除本機紀錄</button>
    </section>
  </article>`);
}

/* ---------- 事件 ---------- */

document.addEventListener('click', (e) => {
  const el = e.target.closest('button, [data-go]');
  if (!el) return;
  const { go, act, topic, set, val, got } = el.dataset;
  if (go === 'home') return renderHome();
  if (go === 'topics') return renderTopics();
  if (go === 'settings') return renderSettings();
  if (topic !== undefined) {
    store.update((s) => (s.topic = topic || null));
    for (const b of view.querySelectorAll('[data-topic]')) b.setAttribute('aria-checked', String(b === el));
    return;
  }
  if (set) {
    const v = val === 'true' ? true : val === 'false' ? false : /^\d+$/.test(val) ? Number(val) : val;
    store.update((s) => (s.settings[set] = v));
    for (const b of el.parentElement.children) b.setAttribute('aria-checked', String(b === el));
    if (set === 'showDemoWhenEmpty') boot().then(renderSettings);
    return;
  }
  if (got !== undefined) return moveToGot(Number(got));
  if (el.dataset.llmEnabled !== undefined) {
    saveLlm({ enabled: el.dataset.llmEnabled === 'true' });
    renderSettings();
    view.querySelector('#h-judge')?.scrollIntoView({ block: 'start' });
    return;
  }
  if (el.dataset.preset !== undefined) {
    const p = PRESETS[Number(el.dataset.preset)];
    saveLlm({ baseUrl: p.baseUrl, model: p.model || llmConfig().model || '' });
    renderSettings();
    view.querySelector('#h-judge')?.scrollIntoView({ block: 'start' });
    return;
  }
  if (act === 'mic') return toggleMic(el);
  switch (act) {
    case 'start':
      return startSet();
    case 'to-question':
      return renderQuestion();
    case 'unsure':
      stopMic();
      return submit(true);
    case 'next':
      return next();
    case 'later': {
      const c = card();
      const on = app.session.laterFor !== c.id;
      store.update((s) => {
        const prev = stateOf(s, c.id);
        if (on) s.cardState[c.id] = { ...later(prev), prevDue: prev.due };
        else s.cardState[c.id] = { ...prev, due: prev.prevDue ?? prev.due };
      });
      app.session.laterFor = on ? c.id : null;
      el.setAttribute('aria-pressed', String(on));
      return;
    }
    case 'deepen': {
      const c = card();
      let on;
      store.update((s) => {
        const prev = stateOf(s, c.id);
        on = !prev.deepen;
        s.cardState[c.id] = { ...prev, deepen: on };
      });
      el.setAttribute('aria-pressed', String(on));
      return;
    }
    case 'ping': {
      const status = view.querySelector('.ping-status');
      el.disabled = true;
      status.textContent = '連線中…';
      status.className = 'ping-status';
      ping(llmConfig())
        .then(() => {
          status.textContent = '連得上，可以用了。';
          status.classList.add('ok');
        })
        .catch((err) => {
          status.textContent = err.message;
          status.classList.add('err');
        })
        .finally(() => (el.disabled = false));
      return;
    }
    case 'reset':
      if (el.dataset.armed) {
        store.reset();
        el.textContent = '已清除';
        el.disabled = true;
      } else {
        el.dataset.armed = '1';
        el.textContent = '再按一次確認清除';
      }
      return;
  }
});

document.addEventListener('input', (e) => {
  const m = e.target.id?.match(/^llm-(baseUrl|model|apiKey)$/);
  if (m) saveLlm({ [m[1]]: e.target.value.trim() });
});

/* ---------- 語音輸入 ---------- */

const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;

function micButton() {
  if (!Speech) return '';
  return `<button type="button" class="mic" data-act="mic" aria-pressed="false" aria-label="用說的回答">${icon.mic()}<span>用說的</span></button>`;
}

function stopMic() {
  if (rec) {
    try { rec.stop(); } catch { /* 已停止 */ }
  }
}

function toggleMic(btn) {
  if (rec) return stopMic();
  const ta = view.querySelector('#answer');
  if (!ta) return;
  const base = ta.value ? ta.value.replace(/\s*$/, '') + (/[。，！？,.!?]$/.test(ta.value.trim()) ? '' : '，') : '';
  let finalText = '';
  rec = new Speech();
  rec.lang = store.load().settings.speechLang || 'zh-TW';
  rec.continuous = true;
  rec.interimResults = true;
  rec.onresult = (ev) => {
    let interim = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const r = ev.results[i];
      if (r.isFinal) finalText += r[0].transcript;
      else interim += r[0].transcript;
    }
    ta.value = base + finalText + interim;
  };
  const end = () => {
    rec = null;
    btn.setAttribute('aria-pressed', 'false');
    btn.querySelector('span').textContent = '用說的';
    ta.value = base + finalText || ta.value;
  };
  rec.onend = end;
  rec.onerror = (ev) => {
    const msg = ev.error === 'not-allowed' ? '沒有麥克風權限。也可以用鍵盤上的聽寫。' : ev.error === 'no-speech' ? '' : '語音辨識暫時不能用，可以改用鍵盤上的聽寫。';
    const hint = view.querySelector('.mic-note');
    if (hint && msg) hint.textContent = msg;
  };
  try {
    rec.start();
    btn.setAttribute('aria-pressed', 'true');
    btn.querySelector('span').textContent = '說完了';
  } catch {
    rec = null;
  }
}

document.addEventListener('submit', (e) => {
  if (e.target.dataset.form !== 'answer') return;
  e.preventDefault();
  stopMic();
  const v = view.querySelector('#answer').value.trim();
  submit(!v);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target.id === 'answer') {
    e.preventDefault();
    e.target.form.requestSubmit();
  }
  if (e.key === 'Escape' && app.session) renderHome();
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

boot();
