import test from "node:test"; import assert from "node:assert/strict";
import { CONTENT } from "../js/content.js"; import { answers, answerById, nextAnswer } from "../js/engine.js";

test("12 holistic answers, one per question", () => {
  assert.equal(CONTENT.questions.length, 12);
  assert.equal(answers().length, 12);
  assert.equal(new Set(CONTENT.questions.map(q => q.id)).size, 12);
  assert.equal(new Set(CONTENT.questions.map(q => q.correct)).size, 12);
});
test("every holistic answer complete with substance", () => {
  for (const q of CONTENT.questions) {
    assert.ok(q.question.length > 20, q.id);
    assert.ok(q.correct.length > 40, q.id);
    assert.ok(Array.isArray(q.why) && q.why.length >= 4, q.id);
    assert.ok(q.why.join(" ").length > 350, q.id + " why substance");
    assert.equal(q.sayIt.length, 3, q.id);
    assert.ok(q.moves.length >= 3, q.id);
    assert.ok(q.verses.length >= 2, q.id);
    assert.ok(q.followupCritique.length > 15, q.id);
    assert.ok(q.followupAnswer.length > 100, q.id);
    assert.equal(q.answers, undefined, q.id + " no matrix answers");
    assert.equal(q.say, undefined, q.id + " shared say moved out");
    assert.equal(q.avoid, undefined, q.id + " shared avoid moved out");
  }
});
test("answer lookup and next", () => {
  assert.equal(answerById("evil").topic, "Evil and suffering");
  assert.ok(nextAnswer(answers(), { evil: true }, () => 0));
});
test("cheatsheet themes cover all questions", () => {
  assert.deepEqual(CONTENT.themes, ["God & evil", "Bible & evidence", "Doctrine", "Ethics & church"]);
  for (const q of CONTENT.questions) assert.ok(CONTENT.themes.includes(q.theme), q.id);
  for (const t of CONTENT.themes) assert.ok(CONTENT.questions.some(q => q.theme === t), t);
});
test("shared principles separate with say/avoid", () => {
  assert.ok(CONTENT.sharedPrinciples.length >= 6);
  for (const p of CONTENT.sharedPrinciples) { assert.ok(p.title && p.say && p.avoid); }
  assert.ok(JSON.stringify(CONTENT.sharedPrinciples).includes("operational science"));
  assert.ok(JSON.stringify(CONTENT.sharedPrinciples).includes("facts do not interpret themselves"));
});
