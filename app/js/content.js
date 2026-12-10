// 內容載入：只讀 PUBLISH.md 登記的項目，把 content/ 的 Markdown 轉成卡片物件。
// 卡片物件的形狀見 app/schema/card.schema.json。
// 這個檔案不碰 DOM，可以在 Node 裡測試。

/**
 * 解析 PUBLISH.md 的表格，依「表頭名稱」找欄位，不依位置。
 * 回傳 [{ id, version, contentPath, reviewPath, date }]；沒有「內容版本」欄時 version 為 null。
 */
export function parsePublish(md) {
  const COLS = { id: '內容 id', version: '內容版本', contentPath: '內容檔', reviewPath: '查核紀錄', date: '登記日期' };
  const rows = [];
  let index = null; // 欄位名稱 -> 位置
  for (const line of md.split(/\r?\n/)) {
    const t = line.trim();
    if (!t.startsWith('|')) {
      index = null; // 表格結束
      continue;
    }
    const cells = t.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue; // 分隔列
    if (!index) {
      const norm = (c) => stripCode(c).replace(/\s+/g, ' ');
      const found = {};
      for (const [key, name] of Object.entries(COLS)) {
        const i = cells.findIndex((c) => norm(c) === name);
        if (i >= 0) found[key] = i;
      }
      if (found.id !== undefined && found.contentPath !== undefined && found.reviewPath !== undefined) index = found;
      continue;
    }
    const get = (key) => (index[key] === undefined ? '' : cells[index[key]] || '');
    const id = stripCode(get('id'));
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) continue;
    rows.push({
      id,
      version: index.version === undefined ? null : stripCode(get('version')),
      contentPath: linkTarget(get('contentPath')),
      reviewPath: linkTarget(get('reviewPath')),
      date: stripCode(get('date')),
    });
  }
  return rows;
}

function stripCode(s) {
  return s.replace(/`/g, '').trim();
}
function linkTarget(cell) {
  const m = cell.match(/\]\(([^)]+)\)/);
  return stripCode(m ? m[1] : cell);
}

/** 把 --- 包住的 frontmatter 拆出來。只支援 ROLES.md 用到的簡單 YAML。 */
export function splitFrontmatter(md) {
  const m = md.match(/^﻿?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: md };
  return { meta: parseYaml(m[1]), body: m[2] };
}

function stripComment(v) {
  // 去掉 # 註解，但保留 URL 裡的 #（前面要有空白才算註解）
  return v.replace(/\s+#.*$/, '').trim();
}
function unquote(v) {
  return v.replace(/^(['"])(.*)\1$/, '$2');
}

function parseYaml(text) {
  const meta = {};
  let listKey = null;
  let current = null;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const top = raw.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (top) {
      const value = unquote(stripComment(top[2]));
      if (value === '') {
        listKey = top[1];
        meta[listKey] = [];
      } else {
        meta[top[1]] = value;
        listKey = null;
      }
      current = null;
      continue;
    }
    if (!listKey) continue;
    const item = raw.match(/^\s+-\s+(?:([\w-]+):\s*)?(.*)$/);
    if (item) {
      if (item[1]) {
        current = { [item[1]]: unquote(stripComment(item[2])) };
        meta[listKey].push(current);
      } else {
        meta[listKey].push(unquote(stripComment(item[2])));
        current = null;
      }
      continue;
    }
    const kv = raw.match(/^\s+([\w-]+):\s*(.*)$/);
    if (kv && current) current[kv[1]] = unquote(stripComment(kv[2]));
  }
  return meta;
}

/** 依 "## 標題" 切段，回傳 { 標題: 內文 } */
function sections(body, level) {
  const out = {};
  const marker = '#'.repeat(level) + ' ';
  let name = null;
  let buf = [];
  for (const line of body.split(/\r?\n/)) {
    if (line.startsWith(marker)) {
      if (name !== null) out[name] = buf.join('\n');
      name = line.slice(marker.length).trim();
      buf = [];
    } else if (name !== null) {
      buf.push(line);
    }
  }
  if (name !== null) out[name] = buf.join('\n');
  return out;
}

function bullets(text) {
  return (text || '')
    .split(/\r?\n/)
    .filter((l) => /^-\s+/.test(l))
    .map((l) => l.replace(/^-\s+/, '').trim())
    .filter(Boolean);
}

const FIELD_NAMES = {
  問題: 'question',
  參考答案: 'answer',
  評分要點: 'rubric',
  提示: 'tip',
  出處: 'cite',
};

/** 解析 "### Q1（層級 1）" 底下的欄位 */
function parseCardBlock(heading, text) {
  const level = Number((heading.match(/層級\s*([123])/) || [])[1] || 1);
  const key = (heading.match(/^(Q\d+)/i) || [])[1] || heading.split(/\s|（|\(/)[0];
  const fields = {};
  let field = null;
  for (const line of text.split(/\r?\n/)) {
    const top = line.match(/^-\s+([^：:]+)[：:]\s*(.*)$/);
    if (top && FIELD_NAMES[top[1].trim()]) {
      field = FIELD_NAMES[top[1].trim()];
      fields[field] = top[2].trim() ? [top[2].trim()] : [];
      continue;
    }
    if (!field) continue;
    const nested = line.match(/^\s+[-*]\s+(.*)$/);
    if (nested) {
      fields[field].push(nested[1].trim());
    } else if (line.trim() && /^\s/.test(line)) {
      // 縮排的續行：接在上一行後面
      const arr = fields[field];
      if (arr.length) arr[arr.length - 1] += line.trim();
      else arr.push(line.trim());
    }
  }
  const join = (k) => (fields[k] || []).join('\n').trim();
  let rubric = fields.rubric || [];
  if (rubric.length === 1) rubric = rubric[0].split(/[；;]/).map((s) => s.trim()).filter(Boolean);
  const cite = (join('cite').match(/S\d+/g) || []);
  return { key, level, question: join('question'), answer: join('answer'), rubric, tip: join('tip'), cite };
}

/** 把一個內容檔轉成卡片陣列 */
export function parseContentItem(md, fallbackId) {
  const { meta, body } = splitFrontmatter(md);
  const top = sections(body, 2);
  const keyPoints = bullets(top['重點']);
  const cardSection = top['卡片'] || '';
  const blocks = sections(cardSection, 3);
  const itemId = meta.id || fallbackId;
  const sources = Array.isArray(meta.sources) ? meta.sources.filter((s) => typeof s === 'object') : [];
  return Object.entries(blocks)
    .map(([heading, text]) => {
      const c = parseCardBlock(heading, text);
      return {
        id: `${itemId}#${c.key}`,
        itemId,
        topic: meta.topic || '未分類',
        space: 'A',
        level: c.level,
        question: c.question,
        answer: c.answer,
        rubric: c.rubric,
        tip: c.tip,
        cite: c.cite,
        sources: sources.filter((s) => !c.cite.length || c.cite.includes(s.id)),
        keyPoints,
        updated: meta.updated || '',
      };
    })
    .filter((c) => c.question && c.answer);
}

/** 查核紀錄必須「通過」，且查核時的版本與目前內容版本完全相同（字串比對，含 .vN） */
export function reviewMatches(reviewMd, contentUpdated) {
  const { meta } = splitFrontmatter(reviewMd);
  return meta.verdict === '通過' && String(meta.content_updated) === String(contentUpdated);
}

/** 在瀏覽器中載入所有已發布卡片 */
export async function loadPublishedCards(paths, fetchText) {
  let publishMd;
  try {
    publishMd = await fetchText(paths.publish);
  } catch {
    return { cards: [], skipped: [], error: 'publish-unreachable' };
  }
  const cards = [];
  const skipped = [];
  for (const row of parsePublish(publishMd)) {
    try {
      const md = await fetchText(paths.root + row.contentPath);
      const { meta } = splitFrontmatter(md);
      const review = await fetchText(paths.root + row.reviewPath);
      if (meta.id && meta.id !== row.id) throw new Error('id 不一致');
      // 版本一律以完整字串比對（例如 2026-12-10.v2；舊資料可能只有日期）
      if (row.version !== null && row.version !== String(meta.updated)) throw new Error(`登記版本 ${row.version} 不等於內容檔 ${meta.updated}`);
      if (!reviewMatches(review, meta.updated)) throw new Error('查核紀錄不是目前版本的「通過」');
      cards.push(...parseContentItem(md, row.id));
    } catch (e) {
      skipped.push({ id: row.id, reason: e.message });
    }
  }
  return { cards, skipped, error: null };
}
