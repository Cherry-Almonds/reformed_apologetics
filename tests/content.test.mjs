import test from "node:test"; import assert from "node:assert/strict";
import { CONTENT } from "../js/content.js";
import { answers, answerById, nextAnswer, searchAnswers, gradeProgress } from "../js/engine.js";

const sentences = s => s.split(/(?<=[.!?])\s+/).filter(Boolean);
test("12 holistic answers, correct response always 2 sentences", () => {
  assert.equal(CONTENT.questions.length, 12);
  assert.equal(new Set(CONTENT.questions.map(q => q.correct)).size, 12);
  for (const q of CONTENT.questions) {
    assert.equal(sentences(q.correct).length, 2, q.id + ": " + q.correct);
    assert.ok(q.correct.length > 90, q.id);
    assert.ok(Array.isArray(q.keywords) && q.keywords.length >= 5, q.id + " keywords");
  }
});
test("every holistic answer complete with substance", () => {
  for (const q of CONTENT.questions) {
    assert.ok(q.question.length > 20, q.id);
    assert.ok(Array.isArray(q.why) && q.why.length >= 4, q.id);
    assert.ok(q.why.join(" ").length > 350, q.id + " why substance");
    assert.equal(q.sayIt.length, 3, q.id);
    assert.ok(q.moves.length >= 3, q.id);
    assert.ok(q.verses.length >= 2, q.id);
    assert.ok(q.followupAnswer.length > 100, q.id);
    assert.equal(q.answers, undefined, q.id + " no matrix answers");
  }
});
test("defined theme tabs cover all questions", () => {
  assert.deepEqual(CONTENT.themes,
    ["God, evil, suffering", "Bible, science, evidence", "Jesus and doctrine", "Ethics and church"]);
  for (const q of CONTENT.questions) assert.ok(CONTENT.themes.includes(q.theme), q.id);
  for (const t of CONTENT.themes) assert.ok(CONTENT.questions.some(q => q.theme === t), t);
  assert.equal(answerById("evil").theme, "God, evil, suffering");
  assert.equal(answerById("resurrection").theme, "Jesus and doctrine");
});
test("search by keywords, arguments, verses, moves", () => {
  assert.ok(searchAnswers(answers(), "borrowed capital").length >= 3);
  assert.ok(searchAnswers(answers(), "empty tomb").some(q => q.id === "resurrection"));
  assert.ok(searchAnswers(answers(), "Romans 9").some(q => q.id === "election"));
  assert.ok(searchAnswers(answers(), "operational science").some(q => q.id === "science"));
  assert.equal(searchAnswers(answers(), "zzzznope").length, 0);
});
test("spaced repeat grading, no scores", () => {
  const now = 1000000;
  const again = gradeProgress({}, "again", now);
  assert.equal(again.level, 0); assert.equal(again.due, now);
  const hard = gradeProgress(again, "hard", now);
  assert.ok(hard.due > now);
  const got = gradeProgress(hard, "got", now);
  assert.ok(got.due >= now + 3 * 86400000);
  assert.ok(nextAnswer(answers(), { evil: again }, () => 0, now));
});
test("guideline clickable workflow steps complete", () => {
  assert.deepEqual(CONTENT.guideline.steps.map(s => s.title),
    ["Listen", "Clarify", "No neutral ground", "Internal critique", "Borrowed capital",
     "Scripture authority", "Evidence support", "Gospel pivot", "Gentleness and respect"]);
  for (const s of CONTENT.guideline.steps) assert.ok(s.do && s.say && s.avoid && s.verse, s.title);
  assert.ok(CONTENT.guideline.intro.length > 150);
});
test("opponent pack structure placeholder", () => {
  assert.ok(CONTENT.opponentPacks.length >= 5);
  assert.equal(CONTENT.opponentPacks[0].status, "active");
  assert.ok(CONTENT.opponentPacks.some(p => p.status === "coming soon"));
});
