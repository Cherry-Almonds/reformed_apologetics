import test from "node:test"; import assert from "node:assert/strict";
import { CONTENT } from "../js/content.js";
import { KO } from "../js/content-ko.js";
import { answers, answerById, localize, guidelineFor, searchAnswers,
  askAnswers, askSuggestions, nextAnswer, testPoolFor } from "../js/engine.js";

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
test("search by keywords, arguments, verses, moves, Korean", () => {
  assert.ok(searchAnswers(answers(), "borrowed capital").length >= 3);
  assert.ok(searchAnswers(answers(), "empty tomb").some(q => q.id === "resurrection"));
  assert.ok(searchAnswers(answers(), "Romans 9").some(q => q.id === "election"));
  assert.ok(searchAnswers(answers(), "operational science").some(q => q.id === "science"));
  assert.ok(searchAnswers(answers(), "부활").some(q => q.id === "resurrection"));
  assert.equal(searchAnswers(answers(), "zzzznope").length, 0);
});
test("guideline is a shorter 5-step workflow, both languages", () => {
  assert.deepEqual(CONTENT.guideline.steps.map(s => s.title),
    ["Listen and clarify", "No neutral ground and internal critique", "Borrowed capital",
     "Scripture authority and evidence", "Gospel with gentleness"]);
  assert.equal(KO.guideline.steps.length, 5);
  for (const g of [CONTENT.guideline, KO.guideline]) {
    assert.ok(g.intro.length > 100);
    for (const s of g.steps) assert.ok(s.do && s.say && s.avoid && s.verse, s.title);
  }
  assert.equal(guidelineFor("ko"), KO.guideline);
  assert.equal(guidelineFor("en"), CONTENT.guideline);
});
test("Korean full content for every question", () => {
  assert.deepEqual(Object.keys(KO.questions).sort(),
    CONTENT.questions.map(q => q.id).sort());
  for (const q of CONTENT.questions) {
    const k = KO.questions[q.id], v = localize(q, "ko");
    assert.ok(/[가-힣]/.test(k.question) && /[가-힣]/.test(k.correct), q.id);
    assert.equal(sentences(k.correct).length, 2, q.id + " ko correct 2 sentences");
    assert.ok(k.why.length >= 4 && k.why.join(" ").length > 250, q.id + " ko why");
    assert.equal(k.sayIt.length, 3, q.id);
    assert.ok(k.moves.length >= 3, q.id);
    assert.equal(k.versePhrases.length, q.verses.length, q.id + " ko verse phrases");
    assert.ok(k.followupCritique.length > 5 && k.followupAnswer.length > 50, q.id);
    assert.ok(k.keywords.length >= 5, q.id + " ko keywords");
    assert.equal(v.question, k.question, q.id);
    assert.deepEqual(v.verses.map(x => x.ref), q.verses.map(x => x.ref), q.id + " refs stay");
    assert.ok(/[가-힣]/.test(v.themeLabel), q.id + " ko theme");
  }
  for (const t of CONTENT.themes) assert.ok(/[가-힣]/.test(KO.themes[t]), t);
});
test("ask logic finds the correct answer offline, with narrowing", () => {
  assert.equal(askAnswers(answers(), "why is there evil and suffering")[0].q.id, "evil");
  assert.equal(askAnswers(answers(), "hell forever loving God")[0].q.id, "hell");
  assert.equal(askAnswers(answers(), "지옥 영원 사랑")[0].q.id, "hell");
  assert.equal(askAnswers(answers(), "trinity three persons one God")[0].q.id, "trinity");
  assert.equal(askAnswers(answers(), "zzzznope").length, 0);
  const narrowed = askAnswers(answers(), "God", "Jesus and doctrine");
  assert.ok(narrowed.length && narrowed.every(r => r.q.theme === "Jesus and doctrine"));
  const sug = askSuggestions(answers(), "evil suffering", "en");
  assert.ok(sug.themes.includes("God, evil, suffering"));
  assert.ok(sug.keywords.length >= 3);
  const sugKo = askSuggestions(answers(), "부활", "ko");
  assert.ok(sugKo.keywords.some(w => /[가-힣]/.test(w)));
});
test("three test types and simple next", () => {
  assert.equal(testPoolFor("all", null, answers(), {}).length, 12);
  assert.ok(testPoolFor("theme", "Jesus and doctrine", answers(), {})
    .every(q => q.theme === "Jesus and doctrine"));
  assert.deepEqual(testPoolFor("bookmarked", null, answers(), { evil: true, hell: true })
    .map(q => q.id).sort(), ["evil", "hell"]);
  assert.equal(testPoolFor("bookmarked", null, answers(), {}).length, 0);
  assert.notEqual(nextAnswer(answers(), "evil", () => 0).id, "evil");
});
test("removed complexity stays out of content", () => {
  assert.equal(CONTENT.sharedPrinciples, undefined);
  assert.equal(CONTENT.opponentPacks, undefined);
});
