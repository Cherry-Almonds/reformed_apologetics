import { CONTENT } from "./content.js";
export function answers(content = CONTENT) { return content.questions; }
export function answerById(id, content = CONTENT) { return content.questions.find(q => q.id === id) || null; }
export function searchText(q) {
  return [q.id, q.topic, q.theme, q.opponent, q.tone, q.question, q.correct,
    ...(q.keywords || []), ...(q.why || []), ...(q.sayIt || []), ...(q.moves || []),
    ...(q.verses || []).flatMap(v => [v.ref, v.phrase]),
    q.followupCritique, q.followupAnswer].join(" ").toLowerCase();
}
export function searchAnswers(list, term) {
  const words = String(term || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter(q => words.every(w => searchText(q).includes(w)));
}
export function nextAnswer(list, progress = {}, rng = Math.random, now = Date.now()) {
  if (!list.length) return null;
  const due = list.filter(q => { const p = progress[q.id]; return p && (p.due || 0) <= now && p.level < 3; });
  const weak = list.filter(q => { const p = progress[q.id]; return p && (p.again > (p.got || 0) || p.level === 0); });
  const pool = due.length && rng() < 0.7 ? due : (weak.length && rng() < 0.5 ? weak : list);
  return pool[Math.floor(rng() * pool.length)];
}
export function gradeProgress(prev = {}, grade, now = Date.now()) {
  const p = { level: 1, seen: 0, again: 0, hard: 0, got: 0, due: 0, ...prev };
  p.seen += 1;
  if (grade === "again") { p.again += 1; p.level = 0; p.due = now; }
  else if (grade === "hard") { p.hard += 1; p.level = Math.min(2, p.level + 1); p.due = now + 86400000; }
  else { p.got += 1; p.level = Math.min(4, p.level + 1); p.due = now + (p.level >= 3 ? 7 : 3) * 86400000; }
  return p;
}
