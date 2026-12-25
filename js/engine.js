import { CONTENT } from "./content.js";
import { KO } from "./content-ko.js";

export function answers(content = CONTENT) { return content.questions; }
export function answerById(id, content = CONTENT) {
  return content.questions.find(q => q.id === id) || null;
}

// One view of a question in the chosen language. Verse refs never change.
export function localize(q, lang = "en") {
  if (lang !== "ko") return { ...q, themeLabel: q.theme };
  const k = KO.questions[q.id] || {};
  return {
    ...q, ...k, id: q.id, theme: q.theme,
    themeLabel: KO.themes[q.theme] || q.theme,
    verses: q.verses.map((v, i) => ({ ref: v.ref, phrase: (k.versePhrases || [])[i] || v.phrase }))
  };
}
export function guidelineFor(lang = "en") {
  return lang === "ko" ? KO.guideline : CONTENT.guideline;
}
export function themeLabel(theme, lang = "en") {
  return lang === "ko" ? (KO.themes[theme] || theme) : theme;
}

export function searchText(q) {
  const k = KO.questions[q.id] || {};
  return [q.id, q.topic, q.theme, q.opponent, q.tone, q.question, q.correct,
    ...(q.keywords || []), ...(q.why || []), ...(q.sayIt || []), ...(q.moves || []),
    ...(q.verses || []).flatMap(v => [v.ref, v.phrase]),
    q.followupCritique, q.followupAnswer,
    k.topic, k.question, k.correct, ...(k.keywords || []), ...(k.why || []),
    ...(k.sayIt || []), ...(k.moves || []), ...(k.versePhrases || []),
    k.followupCritique, k.followupAnswer].join(" ").toLowerCase();
}
export function searchAnswers(list, term) {
  const words = String(term || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter(q => words.every(w => searchText(q).includes(w)));
}

// Ask logic: score every question against the typed words in both languages.
// Topic, keywords, and the question itself weigh most; body text weighs less.
export function askScore(q, query) {
  const words = String(query || "").toLowerCase().split(/[\s,.;:!?'"“”‘’()]+/).filter(w => w.length > 1);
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
// Guided narrowing: themes and keywords that appear in the best matches.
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

export function nextAnswer(list, currentId = null, rng = Math.random) {
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  let next = list[Math.floor(rng() * list.length)];
  if (currentId && next.id === currentId) {
    next = list[(list.findIndex(q => q.id === next.id) + 1) % list.length];
  }
  return next;
}
export function testPoolFor(type, theme, list, bookmarks = {}) {
  if (type === "theme") return list.filter(q => q.theme === theme);
  if (type === "bookmarked") return list.filter(q => bookmarks[q.id]);
  return list;
}
