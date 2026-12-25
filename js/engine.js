import { CONTENT } from "./content.js";
import { KO } from "./content-ko.js";
import { DIALOGUES, DIALOGUES_KO, DIALOGUE_TONES } from "./dialogues.js";

export function answers(content = CONTENT) { return content.questions; }
export function answerById(id, content = CONTENT) {
  return content.questions.find(q => q.id === id) || null;
}
export function enabledAnswers(list, off = {}) {
  return list.filter(q => !off[q.id]);
}
export function topicCounts(list, off = {}) {
  return CONTENT.themes.map(theme => {
    const inTopic = list.filter(q => q.theme === theme);
    return { theme, total: inTopic.length,
      enabled: inTopic.filter(q => !off[q.id]).length };
  });
}

// One view of a question in the chosen language. Verse refs never change.
// Missing Korean falls back to English field by field.
const isText = v => typeof v === "string" && v.trim().length > 0;
const isTextList = (v, n) => Array.isArray(v) && v.length === n && v.every(isText);
export function localize(q, lang = "en") {
  if (lang !== "ko") return { ...q, themeLabel: q.theme };
  const k = KO.questions[q.id] || {};
  const out = { ...q, id: q.id, theme: q.theme,
    themeLabel: KO.themes[q.theme] || q.theme };
  for (const field of ["topic", "opponent", "tone", "question", "sayIt",
    "followupCritique", "followupAnswer"]) {
    if (isText(k[field])) out[field] = k[field];
  }
  if (isTextList(k.context, 3)) out.context = k.context;
  if (Array.isArray(k.keywords) && k.keywords.every(isText)) out.keywords = k.keywords;
  out.verses = q.verses.map((v, i) => ({
    ref: v.ref,
    phrase: isText((k.versePhrases || [])[i]) ? k.versePhrases[i] : v.phrase
  }));
  return out;
}
function validGuideline(g) {
  return g && isText(g.purpose) && isText(g.title) &&
    Array.isArray(g.steps) && g.steps.length === 5 && g.steps.every(step =>
      isText(step.title) && isText(step.sayIt) && isTextList(step.context, 3) &&
      isText(step.followupCritique) && isText(step.followupAnswer) &&
      Array.isArray(step.verses) && step.verses.length === 2 &&
      step.verses.every(v => isText(v.ref) && isText(v.phrase)));
}
export function guidelineFor(lang = "en") {
  return lang === "ko" && validGuideline(KO.guideline)
    ? KO.guideline : CONTENT.guideline;
}
export function themeLabel(theme, lang = "en") {
  return lang === "ko" ? (KO.themes[theme] || theme) : theme;
}

export const SYNONYMS = {
  hell: ["eternal punishment", "judgment", "wrath"],
  evolution: ["creation", "genesis", "origins", "science"],
  creation: ["evolution", "genesis", "origins"],
  trinity: ["three persons", "one god", "essence", "shirk"],
  islam: ["muslim", "quran", "muhammad", "allah"],
  muslim: ["islam", "quran", "muhammad"],
  quran: ["islam", "muslim", "preservation"],
  catholic: ["rome", "tradition", "authority", "heresy"],
  mormon: ["book of mormon", "heresy", "authority"],
  abortion: ["unborn", "womb", "life"],
  prayer: ["unanswered", "ask", "father"],
  지옥: ["영원한 형벌", "심판"],
  진화: ["창조", "창세기", "기원"],
  이슬람: ["무슬림", "꾸란", "무함마드"],
  낙태: ["태아", "생명"],
  기도: ["응답 없음", "구함"],
  faith: ["pistis", "fiducia", "trust", "noticia", "assensus"],
  pistis: ["faith", "trust", "fiducia"],
  fiducia: ["faith", "trust", "noticia", "assensus"],
  sin: ["image of god", "fall short", "lawlessness", "perfect"],
  justification: ["declared righteous", "imputed", "faith alone"],
  sanctification: ["union with christ", "holiness", "means of grace"],
  regeneration: ["new birth", "new heart", "repentance"],
  election: ["covenant", "chosen", "predestination"],
  믿음: ["피스티스", "피두키아", "신뢰", "노티티아"],
  죄: ["하나님의 형상", "미치지 못함", "완전"],
  칭의: ["의롭다고 선언", "전가", "오직 믿음"],
  성화: ["그리스도와의 연합", "거룩", "은혜의 수단"],
  중생: ["새 출생", "새 마음", "회개"],
  선택: ["언약", "택함", "예정"]
};
export function expandQuery(query) {
  const words = String(query || "").toLowerCase()
    .split(/[\s,.;:!?'"“”‘’()]+/).filter(w => w.length > 1);
  const out = [...words];
  for (const w of words) for (const s of SYNONYMS[w] || []) out.push(s);
  return out;
}
export function searchText(q) {
  const k = KO.questions[q.id] || {};
  return [q.id, q.topic, q.theme, q.opponent, q.tone, q.question, q.sayIt,
    ...(q.keywords || []), ...(q.context || []),
    ...(q.verses || []).flatMap(v => [v.ref, v.phrase]),
    q.followupCritique, q.followupAnswer,
    k.topic, k.question, k.sayIt, ...(k.keywords || []), ...(k.context || []),
    ...(k.versePhrases || []),
    k.followupCritique, k.followupAnswer].join(" ").toLowerCase();
}
export function searchAnswers(list, term) {
  const words = String(term || "").toLowerCase()
    .split(/[\s,.;:!?'"“”‘’()]+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter(q => {
    const text = searchText(q);
    return words.every(w => text.includes(w) ||
      (SYNONYMS[w] || []).some(s => text.includes(s)));
  }).sort((a, b) => askScore(b, term) - askScore(a, term));
}

// Ask/Search scoring: topic, keywords, question weigh most.
export function askScore(q, query) {
  const words = expandQuery(query);
  if (!words.length) return 0;
  const k = KO.questions[q.id] || {};
  const strong = [q.topic, q.question, ...(q.keywords || []), k.topic, k.question, ...(k.keywords || [])]
    .join(" ").toLowerCase();
  const body = searchText(q);
  let score = 0;
  for (const w of words) {
    if (strong.includes(w)) score += 3;
    else if (body.includes(w)) score += 1;
  }
  return score;
}
export function askAnswers(list, query, theme = "All") {
  const pool = theme === "All" ? list : list.filter(q => q.theme === theme);
  return pool.map(q => ({ q, score: askScore(q, query) }))
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score || a.q.id.localeCompare(b.q.id));
}
export function askSuggestions(list, query, lang = "en") {
  const ranked = askAnswers(list, query);
  const themes = [...new Set(ranked.slice(0, 5).map(r => r.q.theme))];
  const keywords = [];
  for (const { q } of ranked.slice(0, 3)) {
    const words = lang === "ko" ? (KO.questions[q.id]?.keywords || []) : (q.keywords || []);
    for (const w of words) if (!keywords.includes(w)) keywords.push(w);
  }
  return { themes, keywords: keywords.slice(0, 8) };
}
export function closestTopics(list, query) {
  const ranked = askAnswers(list, query);
  if (ranked.length) return [...new Set(ranked.map(r => r.q.theme))].slice(0, 3);
  return CONTENT.themes.slice(0, 3);
}

export function nextAnswer(list, currentId = null, rng = Math.random) {
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  let next = list[Math.min(list.length - 1, Math.max(0, Math.floor(rng() * list.length)))];
  if (currentId && next.id === currentId) {
    next = list[(list.findIndex(q => q.id === next.id) + 1) % list.length];
  }
  return next;
}
// Test All weighting: common objections often, specialized irregularly.
export const TEST_WEIGHTS = {
  evidence: 6, evil: 6, morality: 6, bible: 6, science: 6, hell: 6,
  resurrection: 5, hypocrisy: 5, sexuality: 3, slavery: 3, prayer: 3,
  miracles: 3, abortion: 3, meaning: 3, otherreligions: 3, assurance: 3,
  trinity: 2, election: 2, consciousness: 2, freewill: 2
};
export function testWeight(q) {
  if (TEST_WEIGHTS[q.id]) return TEST_WEIGHTS[q.id];
  if (q.theme === "Islam and Heresy" || q.theme === "Reformed Doctrine") return 1;
  return 2;
}
export function weightedNextAnswer(list, currentId = null, rng = Math.random) {
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  const pool = list.filter(q => q.id !== currentId);
  const total = pool.reduce((sum, q) => sum + testWeight(q), 0);
  let roll = Math.min(total - 1e-9, Math.max(0, rng() * total));
  for (const q of pool) { roll -= testWeight(q); if (roll < 0) return q; }
  return pool[pool.length - 1];
}
export function testPoolFor(type, theme, list, bookmarks = {}, off = {}) {
  const enabled = enabledAnswers(list, off);
  if (type === "theme") return enabled.filter(q => q.theme === theme);
  if (type === "bookmarked") return enabled.filter(q => bookmarks[q.id]);
  return enabled;
}

// Daily state: a persisted queue, so hiding or adding a question does not
// reshuffle the whole cycle. Every enabled question appears once before
// the queue refills; newly enabled questions join the remaining queue.
function seededRng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function hashText(text) {
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function localDateKey(date = new Date()) {
  const pad = n => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
export function shouldShowPurpose(lastShown, date = new Date(), frequency = "daily") {
  if (frequency === "off") return false;
  if (frequency === "every") return true;
  return lastShown !== localDateKey(date);
}
export { DIALOGUES, DIALOGUE_TONES };
export function dialogueAt(index, lang = "en") {
  const d = DIALOGUES[((index % DIALOGUES.length) + DIALOGUES.length) % DIALOGUES.length];
  if (lang !== "ko") return d;
  const k = DIALOGUES_KO[d.id] || {};
  return { ...d, title: k.title || d.title, tones: k.tones || d.tones,
    apologist: k.apologist || d.apologist,
    apologist2: k.apologist2 || d.apologist2,
    scripture: { ref: d.scripture.ref, phrase: k.phrase || d.scripture.phrase } };
}
export function dialogueMessages(index, tone, lang = "en") {
  const d = dialogueAt(index, lang);
  const lines = d.tones[tone] || d.tones.curious;
  return { dialogue: d, messages: [
    { who: "hostile", text: lines[0] },
    { who: "apologist", text: d.apologist },
    { who: "hostile", text: lines[1] },
    { who: "apologist", text: d.apologist2 },
    { who: "scripture", text: `${d.scripture.ref} — “${d.scripture.phrase}”` }
  ] };
}
export function randomDialogueTone(rng = Math.random, avoid = null) {
  const pool = DIALOGUE_TONES.filter(tone => tone !== avoid);
  return pool[Math.min(pool.length - 1, Math.max(0, Math.floor(rng() * pool.length)))];
}
function dayNumber(dateKey) {
  const [y, m, d] = String(dateKey).split("-").map(Number);
  return Number.isFinite(y + m + d) ? Math.floor(Date.UTC(y, m - 1, d) / 86400000) : null;
}
function shuffled(ids, seedText) {
  const arr = [...ids];
  const rng = seededRng(hashText(seedText));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export function advanceDailyState(rawState, list, date = new Date(), off = {}) {
  const enabled = enabledAnswers(list, off).map(q => q.id);
  const enabledSet = new Set(enabled);
  const allIds = new Set(list.map(q => q.id));
  const today = localDateKey(date);
  const raw = rawState && typeof rawState === "object" && !Array.isArray(rawState)
    ? rawState : {};
  let cycle = Number.isInteger(raw.cycle) && raw.cycle >= 0 ? raw.cycle : 0;
  let currentId = typeof raw.currentId === "string" ? raw.currentId : null;
  let shown = Array.isArray(raw.shown)
    ? [...new Set(raw.shown.filter(id => allIds.has(id) && id !== currentId))]
    : [];
  let queue = Array.isArray(raw.queue)
    ? [...new Set(raw.queue.filter(id =>
        enabledSet.has(id) && id !== currentId && !shown.includes(id)))]
    : [];
  const lastDay = dayNumber(raw.lastDate);
  const todayDay = dayNumber(today);
  const gap = lastDay === null ? null : todayDay - lastDay;
  const finish = id => ({ id, state: { version: 1, lastDate: today,
    currentId: id, queue, shown, cycle } });

  if (!enabled.length) {
    if (currentId && allIds.has(currentId) && !shown.includes(currentId)) {
      shown.push(currentId);
    }
    currentId = null; queue = [];
    return finish(null);
  }
  const refill = previousId => {
    cycle += 1;
    shown = [];
    queue = shuffled(enabled, `daily:${cycle}:${enabled.join(",")}`);
    if (queue.length > 1 && queue[0] === previousId) {
      [queue[0], queue[1]] = [queue[1], queue[0]];
    }
  };
  const takeNext = () => {
    const previousId = currentId;
    if (previousId && allIds.has(previousId) && !shown.includes(previousId)) {
      shown.push(previousId);
    }
    if (!queue.length) refill(previousId);
    currentId = queue.shift();
  };
  const addNewlyEnabled = () => {
    const known = new Set([...shown, currentId, ...queue]);
    const added = enabled.filter(id => !known.has(id));
    if (added.length) {
      queue.push(...shuffled(added, `added:${today}:${added.join(",")}`));
    }
  };

  if (gap === null) {
    cycle = Math.max(0, cycle - 1);
    refill(null);
    currentId = queue.shift();
  } else if (gap <= 0) {
    addNewlyEnabled();
    if (!currentId || !enabledSet.has(currentId)) takeNext();
  } else {
    addNewlyEnabled();
    for (let i = 0; i < gap; i++) takeNext();
  }
  queue = queue.filter(id => enabledSet.has(id) && id !== currentId &&
    !shown.includes(id));
  return finish(currentId);
}

// Storage sanitizing: old or hand-edited localStorage must never crash
// the app or resurrect unknown ids / invalid read preferences.
export function sanitizeIdMap(value, validIds) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const valid = validIds ? new Set(validIds) : null;
  return Object.fromEntries(Object.entries(value)
    .filter(([id, on]) => on && (!valid || valid.has(id)))
    .map(([id]) => [id, true]));
}
export function sanitizeReadPrefs(value) {
  const v = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return {
    size: ["normal", "large", "extra-large"].includes(v.size) ? v.size : "normal",
    theme: ["warm", "high-contrast", "dark"].includes(v.theme) ? v.theme : "warm",
    spacing: ["compact", "normal", "relaxed"].includes(v.spacing) ? v.spacing : "normal",
    popup: ["daily", "every", "off"].includes(v.popup) ? v.popup : "daily"
  };
}
export function sanitizeState(raw, validIds) {
  const v = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const daily = v.daily && typeof v.daily === "object" && !Array.isArray(v.daily)
    ? v.daily : null;
  return {
    version: 2,
    lang: v.lang === "ko" ? "ko" : "en",
    bookmarks: sanitizeIdMap(v.bookmarks, validIds),
    off: sanitizeIdMap(v.off, validIds),
    readPrefs: sanitizeReadPrefs(v.readPrefs),
    purposeLastShown: /^\d{4}-\d{2}-\d{2}$/.test(v.purposeLastShown || "")
      ? v.purposeLastShown : null,
    daily: daily ? {
      version: 1,
      lastDate: /^\d{4}-\d{2}-\d{2}$/.test(daily.lastDate || "") ? daily.lastDate : null,
      currentId: typeof daily.currentId === "string" ? daily.currentId : null,
      queue: Array.isArray(daily.queue)
        ? [...new Set(daily.queue.filter(id => typeof id === "string"))] : [],
      shown: Array.isArray(daily.shown)
        ? [...new Set(daily.shown.filter(id => typeof id === "string"))] : [],
      cycle: Number.isInteger(daily.cycle) && daily.cycle >= 0 ? daily.cycle : 0
    } : null
  };
}

// Highlight without corrupting escaped entities or inserted <mark> tags:
// match on the raw text first, then escape each piece separately.
export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
export function highlightText(text, term) {
  const raw = String(text);
  const words = [...new Set(String(term || "").toLowerCase()
    .split(/\s+/).filter(w => w.length > 1))]
    .sort((a, b) => b.length - a.length);
  if (!words.length) return escapeHtml(raw);
  const pattern = new RegExp(words
    .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "ig");
  let out = "", last = 0;
  for (const match of raw.matchAll(pattern)) {
    out += escapeHtml(raw.slice(last, match.index)) +
      "<mark>" + escapeHtml(match[0]) + "</mark>";
    last = match.index + match[0].length;
  }
  return out + escapeHtml(raw.slice(last));
}
