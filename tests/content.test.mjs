import test from "node:test"; import assert from "node:assert/strict";
import { CONTENT } from "../js/content.js";
import { KO } from "../js/content-ko.js";
import { answers, answerById, localize, guidelineFor, searchAnswers,
  askAnswers, askSuggestions, nextAnswer, testPoolFor,
  dailyAnswer, dailyOrder, enabledAnswers, topicCounts, closestTopics } from "../js/engine.js";

const sentences = s => s.split(/(?<=[.!?])\s+/).filter(Boolean);
test("36 holistic answers, correct response always 2 sentences", () => {
  assert.equal(CONTENT.questions.length, 36);
  assert.equal(new Set(CONTENT.questions.map(q => q.correct)).size, 36);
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
    assert.equal(q.moves, undefined, q.id + " no key moves");
    assert.ok(q.verses.length >= 2, q.id);
    assert.ok(q.followupAnswer.length > 100, q.id);
    assert.equal(q.answers, undefined, q.id + " no matrix answers");
  }
});
test("defined theme tabs cover all questions", () => {
  assert.deepEqual(CONTENT.themes,
    ["Knowing God", "Trusting the Bible", "Jesus and Salvation", "Christian Life", "Islam and Heresy", "Reformed Doctrine"]);
  for (const th of CONTENT.themes) assert.ok(!th.includes("/"), th);
  assert.equal(CONTENT.topicInfo, undefined, "topic descriptions removed");
  for (const q of CONTENT.questions) assert.ok(CONTENT.themes.includes(q.theme), q.id);
  for (const t of CONTENT.themes) assert.ok(CONTENT.questions.some(q => q.theme === t), t);
  assert.equal(answerById("evil").theme, "Knowing God");
  assert.equal(answerById("resurrection").theme, "Jesus and Salvation");
  assert.equal(answerById("islam-trinity").theme, "Islam and Heresy");
  assert.equal(answerById("faith-parts").theme, "Reformed Doctrine");
  assert.equal(CONTENT.questions.filter(q => q.theme === "Reformed Doctrine").length, 10);
});
test("search by keywords, arguments, verses, synonyms, Korean", () => {
  assert.ok(searchAnswers(answers(), "borrowed capital").length >= 3);
  assert.ok(searchAnswers(answers(), "empty tomb").some(q => q.id === "resurrection"));
  assert.ok(searchAnswers(answers(), "Romans 9").some(q => q.id === "election"));
  assert.ok(searchAnswers(answers(), "operational science").some(q => q.id === "science"));
  assert.ok(searchAnswers(answers(), "부활").some(q => q.id === "resurrection"));
  assert.ok(searchAnswers(answers(), "eternal punishment").some(q => q.id === "hell"));
  assert.ok(searchAnswers(answers(), "muslim quran").length >= 3);
  assert.ok(searchAnswers(answers(), "unborn").some(q => q.id === "abortion"));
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
    assert.equal(k.moves, undefined, q.id + " ko no key moves");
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
  const narrowed = askAnswers(answers(), "God", "Jesus and Salvation");
  assert.ok(narrowed.length && narrowed.every(r => r.q.theme === "Jesus and Salvation"));
  const sug = askSuggestions(answers(), "evil suffering", "en");
  assert.ok(sug.themes.includes("Knowing God"));
  assert.ok(sug.keywords.length >= 3);
  const sugKo = askSuggestions(answers(), "부활", "ko");
  assert.ok(sugKo.keywords.some(w => /[가-힣]/.test(w)));
});
test("three test types and simple next", () => {
  assert.equal(testPoolFor("all", null, answers(), {}).length, 36);
  assert.ok(testPoolFor("theme", "Jesus and Salvation", answers(), {})
    .every(q => q.theme === "Jesus and Salvation"));
  assert.deepEqual(testPoolFor("bookmarked", null, answers(), { evil: true, hell: true })
    .map(q => q.id).sort(), ["evil", "hell"]);
  assert.equal(testPoolFor("bookmarked", null, answers(), {}).length, 0);
  assert.notEqual(nextAnswer(answers(), "evil", () => 0).id, "evil");
});
test("removed complexity stays out of content", () => {
  assert.equal(CONTENT.sharedPrinciples, undefined);
  assert.equal(CONTENT.opponentPacks, undefined);
});

test("daily randomized no repeats per cycle, respects off, empty guard", () => {
  let start = new Date(2026, 0, 1);
  while (Math.floor(Date.UTC(start.getFullYear(), start.getMonth(), start.getDate()) / 86400000) % 36 !== 0)
    start.setDate(start.getDate() + 1);
  const seen = [];
  for (let i = 0; i < 36; i++) {
    const d = new Date(start); d.setDate(d.getDate() + i);
    seen.push(dailyAnswer(answers(), d, {}).id);
  }
  assert.equal(new Set(seen).size, 36, "no repeats in cycle");
  const nextCycle = [];
  for (let i = 36; i < 72; i++) {
    const d = new Date(start); d.setDate(d.getDate() + i);
    nextCycle.push(dailyAnswer(answers(), d, {}).id);
  }
  assert.equal(new Set(nextCycle).size, 36);
  assert.notDeepEqual(nextCycle, seen, "reshuffled next cycle");
  const offAll = Object.fromEntries(answers().map(q => [q.id, true]));
  assert.equal(dailyAnswer(answers(), start, offAll), null);
  assert.notEqual(dailyAnswer(answers(), start, { [seen[0]]: true }).id, seen[0]);
});
test("manage on/off skipped everywhere, counts, empty pools", () => {
  const off = { evil: true, hell: true };
  assert.equal(enabledAnswers(answers(), off).length, 34);
  assert.ok(!testPoolFor("all", null, answers(), {}, off).some(q => off[q.id]));
  assert.ok(!testPoolFor("bookmarked", null, answers(), { evil: true }, off).length);
  const counts = topicCounts(answers(), off);
  assert.equal(counts.reduce((a, c) => a + c.total, 0), 36);
  assert.equal(counts.find(c => c.theme === "Knowing God").enabled,
    counts.find(c => c.theme === "Knowing God").total - 2);
  const offAll = Object.fromEntries(answers().map(q => [q.id, true]));
  assert.equal(testPoolFor("all", null, answers(), {}, offAll).length, 0);
  assert.ok(closestTopics(answers(), "zzzznope").length >= 1);
});
test("Korean fallback when translation missing", () => {
  const fake = { ...answers()[0], id: "no-such-id" };
  const v = localize(fake, "ko");
  assert.equal(v.question, fake.question);
  assert.ok(v.themeLabel.length > 0);
});

test("Reformed Doctrine core, sourced, no neo-Calvinist thinkers", () => {
  const ids = ["faith-pistis","faith-parts","what-is-sin","total-depravity",
    "justification","sanctification-union","regeneration-repentance",
    "assurance-perseverance","covenant-election","law-gospel"];
  for (const id of ids) assert.ok(answerById(id), id);
  const text = JSON.stringify(CONTENT.questions.filter(q => q.theme === "Reformed Doctrine"));
  for (const term of ["pistis","noticia","assensus","fiducia","perfect",
    "image of God","Westminster","Heidelberg","Belgic","common grace","means of grace"]) {
    assert.ok(text.toLowerCase().includes(term.toLowerCase()), term);
  }
  const allText = JSON.stringify(CONTENT) + JSON.stringify(KO);
  for (const name of ["Kuyper","Bavinck","Dooyeweerd","Van Til","neo-Calvin","neo Calvin"]) {
    assert.ok(!allText.includes(name), "deferred: " + name);
  }
  assert.ok(searchAnswers(answers(), "fiducia").some(q => q.id === "faith-parts"));
  assert.ok(searchAnswers(answers(), "피두키아").some(q => q.id === "faith-parts"));
  assert.ok(searchAnswers(answers(), "칭의").some(q => q.id === "justification"));
});

test("guideline purpose popup text both languages, no steps in purpose", () => {
  assert.equal(CONTENT.guideline.purpose,
    "Train to answer hard questions with gentleness and respect, from a Reformed perspective, pointing to Scripture and Christ. No neutral ground. No winning by pride. Truth with love.");
  assert.ok(/[가-힣]/.test(KO.guideline.purpose));
  assert.ok(KO.guideline.purpose.includes("중립 지대"));
  assert.equal(CONTENT.guideline.steps.length, 5);
});
test("evidence chain internal inconsistencies, prove scientifically, Korean", () => {
  const q = answerById("evidence"), k = KO.questions.evidence;
  for (const term of ["Prove God scientifically", "fails itself", "category mistake",
    "logic and morality", "creation, conscience, Christ, and Scripture",
    "unfalsifiable", "does not make a belief irrational"]) {
    assert.ok(JSON.stringify(q).includes(term), term);
  }
  assert.deepEqual(q.verses.map(v => v.ref),
    ["Psalm 19:1", "Romans 1:20", "Hebrews 11:1", "1 Peter 3:15"]);
  assert.equal(k.versePhrases.length, 4);
  for (const term of ["과학적으로 증명", "스스로 실패", "종류가 다른 것", "실험실에서 검사할 수 없다고"]) {
    assert.ok(JSON.stringify(k).includes(term), term);
  }
  assert.ok(searchAnswers(answers(), "unfalsifiable").some(x => x.id === "evidence"));
  assert.ok(searchAnswers(answers(), "과학적으로 증명").some(x => x.id === "evidence"));
});

test("plain language limits and natural Korean, all 36 reviewed", () => {
  const words = x => x.trim().split(/\s+/).length;
  for (const q of CONTENT.questions) {
    assert.ok(q.correct.length <= 285, q.id + " correct length " + q.correct.length);
    for (const sentence of sentences(q.correct)) assert.ok(words(sentence) <= 28, q.id + ": " + sentence);
    assert.ok(q.why.join(" ").length <= 765, q.id + " why length");
    for (const bullet of q.why) for (const sentence of sentences(bullet))
      assert.ok(words(sentence) <= 28, q.id + " why sentence: " + sentence);
    assert.equal(q.sayIt.length, 3, q.id + " say-it bubble lines");
    for (const line of q.sayIt) assert.ok(words(line) <= 24, q.id + " say: " + line);
    assert.ok(q.sayIt.join(" ").length >= 90, q.id + " say-it substantial in cheatsheet");
    assert.ok(words(q.followupAnswer) <= 85, q.id + " follow-up length");
    const k = KO.questions[q.id];
    assert.equal(sentences(k.correct).length, 2, q.id + " ko correct sentences");
    assert.ok(k.correct.length <= 175, q.id + " ko correct length " + k.correct.length);
    assert.ok(k.why.join(" ").length <= 485, q.id + " ko why length");
    assert.equal(k.sayIt.length, 3, q.id + " ko say-it bubble lines");
    for (const line of k.sayIt) assert.ok(/[가-힣]/.test(line), q.id + " ko say");
    assert.ok(k.sayIt.join(" ").length >= 55, q.id + " ko say-it substantial");
  }
  const koText = JSON.stringify(KO);
  for (const awkward of ["숨 쉬어 주", "셈해", "접붙", "유효한 부르심", "거짓 고백자", "과학만 셈", "범주의 잘못"])
    assert.ok(!koText.includes(awkward), "awkward Korean removed: " + awkward);
  const enText = JSON.stringify(CONTENT.questions);
  for (const confusing of ["self-attesting", "disordered desires", "false professors", "bodily autonomy", "magisterium"])
    assert.ok(!enText.includes(confusing), "confusing term simplified: " + confusing);
});
