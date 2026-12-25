import test from "node:test"; import assert from "node:assert/strict";
import { CONTENT } from "../js/content.js";
import { KO } from "../js/content-ko.js";
import { answers, answerById, localize, guidelineFor, searchAnswers,
  askAnswers, askSuggestions, nextAnswer, testPoolFor,
  advanceDailyState, enabledAnswers, topicCounts, closestTopics,
  localDateKey, shouldShowPurpose, sanitizeState, sanitizeReadPrefs,
  escapeHtml, highlightText, DIALOGUES, dialogueMessages, testWeight, weightedNextAnswer } from "../js/engine.js";

const sentences = s => s.split(/(?<=[.!?])\s+/).filter(Boolean);
test("36 simple answers, Say it like this always 2-3 sentences", () => {
  assert.equal(CONTENT.questions.length, 36);
  assert.equal(new Set(CONTENT.questions.map(q => q.sayIt)).size, 36);
  for (const q of CONTENT.questions) {
    assert.ok(sentences(q.sayIt).length >= 2 && sentences(q.sayIt).length <= 3, q.id + ": " + q.sayIt);
    assert.ok(q.sayIt.length > 150, q.id + " say substantial");
    assert.equal(q.correct, undefined, q.id + " no Correct duplication");
    assert.equal(q.why, undefined, q.id + " no Why duplication");
    assert.ok(Array.isArray(q.keywords) && q.keywords.length >= 5, q.id + " keywords");
  }
});
test("every holistic answer complete with substance", () => {
  for (const q of CONTENT.questions) {
    assert.ok(q.question.length > 20, q.id);
    assert.ok(Array.isArray(q.context) && q.context.length === 3, q.id + " context exactly 3");
    assert.ok(q.context.join(" ").length > 150, q.id + " context substance");
    assert.equal(typeof q.sayIt, "string", q.id);
    assert.equal(q.moves, undefined, q.id + " no key moves");
    assert.equal(q.verses.length, 2, q.id + " scripture exactly 2 verses");
    for (const v of q.verses) assert.ok(v.ref && v.phrase.length >= 15, q.id + " brief excerpt");
    assert.ok(q.followupCritique.length > 5, q.id + " follow-up critique");
    assert.ok(q.followupAnswer.length > 140 && sentences(q.followupAnswer).length >= 2,
      q.id + " follow-up substantial");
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
test("guideline 5 steps in shared Say Context follow-up Scripture style", () => {
  assert.deepEqual(CONTENT.guideline.steps.map(s => s.title),
    ["Listen and clarify", "No neutral ground", "Show borrowed capital",
     "Answer from Scripture", "Point to Christ gently"]);
  assert.equal(KO.guideline.steps.length, 5);
  for (const g of [CONTENT.guideline, KO.guideline]) {
    assert.equal(g.intro, undefined, "no duplicate intro/live-it text");
    for (const step of g.steps) {
      assert.ok(step.sayIt.length > 55, step.title + " say substantial");
      assert.equal(step.context.length, 3, step.title + " context exactly 3");
      assert.ok(step.followupCritique && step.followupAnswer.length > 65,
        step.title + " answer follow-up substantial");
      assert.equal(step.verses.length, 2, step.title + " scripture excerpts");
      for (const v of step.verses) assert.ok(v.ref && v.phrase.length >= 12, step.title);
      assert.equal(step.do, undefined); assert.equal(step.say, undefined);
      assert.equal(step.avoid, undefined); assert.equal(step.verse, undefined);
    }
  }
  assert.deepEqual(KO.guideline.steps.map(s => s.verses.map(v => v.ref)),
    CONTENT.guideline.steps.map(s => s.verses.map(v => v.ref)), "refs stay English");
  assert.equal(guidelineFor("ko"), KO.guideline);
  assert.equal(guidelineFor("en"), CONTENT.guideline);
});
test("Korean full content for every question", () => {
  assert.deepEqual(Object.keys(KO.questions).sort(),
    CONTENT.questions.map(q => q.id).sort());
  for (const q of CONTENT.questions) {
    const k = KO.questions[q.id], v = localize(q, "ko");
    assert.ok(/[가-힣]/.test(k.question) && /[가-힣]/.test(k.sayIt), q.id);
    assert.ok(sentences(k.sayIt).length >= 2 && sentences(k.sayIt).length <= 3, q.id + " ko say 2-3 sentences");
    assert.equal(k.correct, undefined, q.id + " ko no Correct duplication");
    assert.equal(k.why, undefined, q.id + " ko no Why duplication");
    assert.equal(k.context.length, 3, q.id + " ko context exactly 3");
    assert.ok(k.context.join(" ").length > 90, q.id + " ko context substance");
    assert.equal(k.moves, undefined, q.id + " ko no key moves");
    assert.equal(k.versePhrases.length, 2, q.id + " ko scripture exactly 2 excerpts");
    assert.ok(k.followupCritique.length > 5 && k.followupAnswer.length > 85 && sentences(k.followupAnswer).length >= 2, q.id + " ko follow-up substantial");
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

test("daily queue no repeats, hidden/added do not reshuffle, empty guard", () => {
  const start = new Date(2026, 0, 1);
  let state = null;
  const seen = [];
  for (let i = 0; i < 36; i++) {
    const d = new Date(start); d.setDate(d.getDate() + i);
    const r = advanceDailyState(state, answers(), d, {});
    state = r.state; seen.push(r.id);
    // Same day again: same question, state stable.
    assert.equal(advanceDailyState(state, answers(), d, {}).id, r.id);
  }
  assert.equal(new Set(seen).size, 36, "no repeats in cycle");
  const nextCycle = [];
  for (let i = 36; i < 72; i++) {
    const d = new Date(start); d.setDate(d.getDate() + i);
    const r = advanceDailyState(state, answers(), d, {});
    state = r.state; nextCycle.push(r.id);
  }
  assert.equal(new Set(nextCycle).size, 36);
  assert.notDeepEqual(nextCycle, seen, "reshuffled next cycle");
  assert.notEqual(nextCycle[0], seen[35], "no repeat across cycle boundary");

  // Hiding an unrelated queued question must not reshuffle today/tomorrow.
  let s2 = advanceDailyState(null, answers(), start, {}).state;
  const today = s2.currentId, tomorrow = s2.queue[0];
  const unrelated = s2.queue[5];
  const afterHide = advanceDailyState(s2, answers(), start, { [unrelated]: true });
  assert.equal(afterHide.id, today, "today unchanged by unrelated hide");
  const nextDay = new Date(start); nextDay.setDate(nextDay.getDate() + 1);
  assert.equal(advanceDailyState(afterHide.state, answers(), nextDay,
    { [unrelated]: true }).id, tomorrow, "tomorrow unchanged by unrelated hide");

  // Hiding today's question takes the next queued question, same day.
  const replaced = advanceDailyState(s2, answers(), start, { [today]: true });
  assert.equal(replaced.id, tomorrow);

  // A newly added question joins the remaining queue without repeats.
  const extra = { ...answers()[0], id: "new-question" };
  const withExtra = advanceDailyState(s2, [...answers(), extra], start, {});
  assert.equal(withExtra.id, today);
  assert.ok(withExtra.state.queue.includes("new-question"));
  assert.equal(new Set([withExtra.id, ...withExtra.state.queue]).size, 37);

  // Gap of several days advances through the queue, no repeats.
  let s3 = advanceDailyState(null, answers(), start, {}).state;
  const gapDay = new Date(start); gapDay.setDate(gapDay.getDate() + 5);
  const gapResult = advanceDailyState(s3, answers(), gapDay, {});
  assert.equal(gapResult.id, s3.queue[4]);

  const offAll = Object.fromEntries(answers().map(q => [q.id, true]));
  assert.equal(advanceDailyState(null, answers(), start, offAll).id, null);
  assert.equal(advanceDailyState(s2, answers(), start, offAll).id, null);
});
test("purpose popup once per local day", () => {
  const d = new Date(2026, 11, 24, 23, 59);
  assert.equal(localDateKey(d), "2026-12-24");
  assert.equal(shouldShowPurpose(null, d), true);
  assert.equal(shouldShowPurpose("2026-12-24", d), false);
  assert.equal(shouldShowPurpose("2026-12-23", d), true);
  assert.equal(shouldShowPurpose("garbage", d), true);
});
test("storage sanitizing and migration safety", () => {
  const ids = answers().map(q => q.id);
  const clean = sanitizeState({
    lang: "fr", bookmarks: { evil: true, nope: true, hell: false },
    off: ["evil"], readPrefs: { size: "huge", theme: "dark", spacing: "relaxed" },
    purposeLastShown: "24/12/2026",
    daily: { lastDate: "2026-12-24", currentId: "evil",
      queue: ["hell", "hell", 42, "morality"], cycle: -2 }
  }, ids);
  assert.equal(clean.version, 2);
  assert.equal(clean.lang, "en");
  assert.deepEqual(clean.bookmarks, { evil: true });
  assert.deepEqual(clean.off, {});
  assert.deepEqual(clean.readPrefs, { size: "normal", theme: "dark", spacing: "relaxed", popup: "daily", animation: "on" });
  assert.equal(clean.purposeLastShown, null);
  assert.deepEqual(clean.daily.queue, ["hell", "morality"]);
  assert.equal(clean.daily.cycle, 0);
  assert.deepEqual(sanitizeState("junk", ids).bookmarks, {});
  assert.deepEqual(sanitizeReadPrefs(null),
    { size: "normal", theme: "warm", spacing: "normal", popup: "daily", animation: "on" });
});
test("search highlight escapes HTML without corrupting entities", () => {
  assert.equal(highlightText("fish & chips", "amp"), "fish &amp; chips");
  assert.equal(highlightText("<script>alert(1)</script>", "script"),
    "&lt;<mark>script</mark>&gt;alert(1)&lt;/<mark>script</mark>&gt;");
  assert.equal(highlightText("mark mark", "mark mark"),
    "<mark>mark</mark> <mark>mark</mark>");
  assert.equal(highlightText('a "quoted" <b>', "quoted"),
    "a &quot;<mark>quoted</mark>&quot; &lt;b&gt;");
  assert.equal(escapeHtml("<a href='x'>&</a>"),
    "&lt;a href=&#39;x&#39;&gt;&amp;&lt;/a&gt;");
  assert.equal(highlightText("Romans 9", "romans"), "<mark>Romans</mark> 9");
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
    "image of God","common grace","means of grace","not doing what God requires"]) {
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

test("guideline purpose popup exact Alex text, Korean, no steps in purpose", () => {
  assert.equal(CONTENT.guideline.purpose,
    "A Reformed Christian answers from Scripture, with a clear mind and a gentle heart. We do not need to win by pressure. We tell the truth, expose false starting points, and point to Christ. In daily life this means prayer, holiness, honest work, love for neighbor, and readiness to give a reason for our hope. Live it: pray, repent quickly, work honestly, love your neighbor, protect the weak, and stay ready to answer with gentleness and respect.");
  assert.ok(/[가-힣]/.test(KO.guideline.purpose));
  for (const term of ["개혁주의 그리스도인", "압박으로 이기려 하지 않습니다",
    "잘못된 출발점", "그리스도를 가리킵니다", "약한 자를 보호", "온유와 존중"])
    assert.ok(KO.guideline.purpose.includes(term), term);
  assert.equal(CONTENT.guideline.steps.length, 5);
});
test("evidence chain internal inconsistencies, prove scientifically, Korean", () => {
  const q = answerById("evidence"), k = KO.questions.evidence;
  for (const term of ["Prove God scientifically", "fails itself", "not a thing in a lab",
    "Logic, morality, creation, conscience, Christ, and Scripture",
    "unfalsifiable", "does not make a belief irrational"]) {
    assert.ok(JSON.stringify(q).includes(term), term);
  }
  assert.deepEqual(q.verses.map(v => v.ref), ["Psalm 19:1", "Romans 1:20"]);
  assert.equal(k.versePhrases.length, 2);
  for (const term of ["과학적으로 증명", "스스로 실패", "종류가 다른 것", "실험실에서 검사할 수 없다고"]) {
    assert.ok(JSON.stringify(k).includes(term), term);
  }
  assert.ok(searchAnswers(answers(), "unfalsifiable").some(x => x.id === "evidence"));
  assert.ok(searchAnswers(answers(), "과학적으로 증명").some(x => x.id === "evidence"));
});

test("plain language limits and natural Korean, all 36 reviewed", () => {
  const words = x => x.trim().split(/\s+/).length;
  for (const q of CONTENT.questions) {
    assert.ok(q.sayIt.length <= 340, q.id + " say length " + q.sayIt.length);
    for (const sentence of sentences(q.sayIt)) assert.ok(words(sentence) <= 34, q.id + ": " + sentence);
    assert.equal(q.context.length, 3, q.id + " context exactly 3");
    assert.ok(q.context.join(" ").length <= 500, q.id + " context brief");
    for (const bullet of q.context) {
      assert.ok(bullet.length <= 230, q.id + " context bullet brief: " + bullet);
      for (const sentence of sentences(bullet))
        assert.ok(words(sentence) <= 32, q.id + " context sentence: " + sentence);
    }
    assert.ok(q.sayIt.length >= 150, q.id + " say-it substantial in cheatsheet");
    assert.ok(words(q.followupAnswer) <= 85, q.id + " follow-up length");
    const k = KO.questions[q.id];
    assert.ok(sentences(k.sayIt).length >= 2 && sentences(k.sayIt).length <= 3, q.id + " ko say sentences");
    assert.ok(k.sayIt.length <= 210, q.id + " ko say length " + k.sayIt.length);
    assert.equal(k.context.length, 3, q.id + " ko context exactly 3");
    assert.ok(k.context.join(" ").length <= 330, q.id + " ko context brief");
    assert.ok(/[가-힣]/.test(k.sayIt), q.id + " ko say");
    assert.ok(k.sayIt.length >= 100, q.id + " ko say-it substantial");
  }
  const koText = JSON.stringify(KO);
  for (const awkward of ["숨 쉬어 주", "셈해", "접붙", "유효한 부르심", "거짓 고백자", "과학만 셈", "범주의 잘못"])
    assert.ok(!koText.includes(awkward), "awkward Korean removed: " + awkward);
  const enText = JSON.stringify(CONTENT.questions);
  for (const confusing of ["self-attesting", "disordered desires", "false professors", "bodily autonomy", "magisterium"])
    assert.ok(!enText.includes(confusing), "confusing term simplified: " + confusing);
});

test("v0.9 simple structure order fields, sin exact, no catechism jargon", () => {
  for (const q of CONTENT.questions) {
    assert.deepEqual(Object.keys(q).slice(6),
      ["question","sayIt","context","verses","followupCritique","followupAnswer"], q.id + " field order");
    const k = KO.questions[q.id];
    assert.deepEqual(Object.keys(k).slice(4),
      ["question","sayIt","context","versePhrases","followupCritique","followupAnswer"], q.id + " ko field order");
  }
  const sin = answerById("what-is-sin");
  assert.equal(sin.sayIt, "Sin is not only bad behavior. It is a fallen state, and every failure to reflect God’s image and law in heart, motive, intention, action, omission, and results, all the time. We need Christ’s perfect righteousness.");
  assert.deepEqual(sin.context, [
    "Sin means not doing what God requires, or doing what He forbids, including the heart.",
    "God requires perfect love always, not a human average.",
    "Even our best deeds fall short, so good deeds cannot save."]);
  assert.equal(sin.followupCritique, "I am a good person.");
  assert.equal(sin.followupAnswer, "By whose standard? Compared with people, maybe. Before a holy God, the standard is perfect love in motive, intention, action, and results, all the time. That is why the gospel is not self-improvement. It is Christ for sinners.");
  assert.deepEqual(sin.verses, [
    {ref:"Romans 3:23", phrase:"all have sinned and fall short of the glory of God"},
    {ref:"Matthew 5:48", phrase:"be perfect, as your heavenly Father is perfect"}]);
  const allText = JSON.stringify(CONTENT) + JSON.stringify(KO);
  for (const jargon of ["WSC","Westminster","Heidelberg","Belgic","Catechism","Confession",
    "웨스트민스터","하이델베르크","벨직","소요리문답","신앙고백"])
    assert.ok(!allText.includes(jargon), "plain substitute, no jargon: " + jargon);
});

test("dialogue 14 natural, opponent apologist x3 scripture, Korean", () => {
  assert.deepEqual(DIALOGUES.map(d => d.id),
    ["evidence","evil","morality","bible","science","hell","resurrection",
     "hypocrisy","trinity","sexuality","slavery","election",
     "islam-trinity","islam-jesus"]);
  for (const [i, d] of DIALOGUES.entries()) {
    const { messages } = dialogueMessages(i, "en");
    assert.equal(messages.length, 7, d.id);
    assert.deepEqual(messages.map(m => m.who),
      ["opponent","apologist","opponent","apologist","opponent","apologist","scripture"]);
    assert.ok(messages[6].text.includes(d.scripture.ref));
    for (const m of messages.slice(0, 6)) assert.ok(m.text.length > 15 && m.text.length < 340, d.id);
    const ko = dialogueMessages(i, "ko");
    assert.equal(ko.messages.length, 7);
    for (const m of ko.messages.slice(0, 6)) assert.ok(/[가-힣]/.test(m.text), d.id + " Korean every message");
    assert.ok(/[가-힣]/.test(ko.dialogue.title), d.id + " Korean title");
    assert.ok(ko.messages[6].text.includes(d.scripture.ref));
    assert.ok(/[가-힣]/.test(ko.messages[6].text), d.id + " Korean scripture phrase");
    const q = answers().find(x => x.id === d.questionId);
    assert.ok(q && !d.messages.join(" ").includes(q.sayIt), d.id + " reworded");
  }
});
test("test all weighted common often, specialized irregular", () => {
  const byId = Object.fromEntries(answers().map(q => [q.id, q]));
  for (const id of ["evidence", "evil", "morality", "bible", "science", "hell"])
    assert.ok(testWeight(byId[id]) >= 6, id);
  for (const id of ["islam-trinity", "faith-parts", "law-gospel"])
    assert.equal(testWeight(byId[id]), 1, id);
  assert.equal(weightedNextAnswer([byId.evidence, byId["faith-parts"]], null, () => 0).id, "evidence");
  assert.equal(weightedNextAnswer([byId.evidence, byId["faith-parts"]], "evidence", () => 0).id, "faith-parts");
  const d = new Date(2026, 11, 24);
  assert.equal(shouldShowPurpose("2026-12-24", d, "every"), true);
  assert.equal(shouldShowPurpose(null, d, "off"), false);
});
