import { CONTENT } from "./content.js";
export function answers(content = CONTENT) { return content.questions; }
export function answerById(id, content = CONTENT) { return content.questions.find(q => q.id === id) || null; }
export function nextAnswer(list, weak = {}, rng = Math.random) {
  const weakList = list.filter(q => weak[q.id]);
  const pool = weakList.length && rng() < 0.6 ? weakList : list;
  return pool[Math.floor(rng() * pool.length)];
}
