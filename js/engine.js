import { CONTENT } from "./content.js";
import { KO } from "./content-ko.js";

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
  return [q.id, q.topic, q.theme, q.opponent, q.tone, q.question, q.correct,
    ...(q.keywords || []), ...(q.why || []), ...(q.sayIt || []),
    ...(q.verses || []).flatMap(v => [v.ref, v.phrase]),
    q.followupCritique, q.followupAnswer,
    k.topic, k.question, k.correct, ...(k.keywords || []), ...(k.why || []),
    ...(k.sayIt || []), ...(k.versePhrases || []),
    k.followupCritique, k.followupAnswer].join(" ").toLowerCase();
}
export function searchAnswers(list, term) {
  const words = String(term || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  const expanded = expandQuery(term);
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
  let next = list[Math.floor(rng() * list.length)];
  if (currentId && next.id === currentId) {
    next = list[(list.findIndex(q => q.id === next.id) + 1) % list.length];
  }
  return next;
}
export function testPoolFor(type, theme, list, bookmarks = {}, off = {}) {
  const enabled = enabledAnswers(list, off);
  if (type === "theme") return enabled.filter(q => q.theme === theme);
  if (type === "bookmarked") return enabled.filter(q => bookmarks[q.id]);
  return enabled;
}

// Daily: date-seeded permutation cycle. Every enabled question appears
// once per cycle, then the order reshuffles for the next cycle.
function seededRng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function dailyOrder(list, cycle) {
  const arr = [...list].sort((a, b) => a.id.localeCompare(b.id));
  const rng = seededRng(0x9e3779b9 ^ (cycle * 2654435761));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export function dailyAnswer(list, date = new Date(), off = {}) {
  const enabled = enabledAnswers(list, off);
  if (!enabled.length) return null;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  const n = enabled.length;
  const cycle = Math.floor(day / n);
  const index = ((day % n) + n) % n;
  return dailyOrder(enabled, cycle)[index];
}
