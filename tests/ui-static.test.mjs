import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const read = p => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("PWA and relative paths, v1.2.1 cache v16, daily first, settings gear", () => {
  const h = read("index.html");
  assert.match(h, /apple-mobile-web-app-capable/);
  assert.match(h, /manifest\.webmanifest/);
  assert.doesNotMatch(h, /href="\//);
  assert.match(h, /v1\.2\.1/);
  assert.match(read("service-worker.js"), /apologetics-trainer-v16/);
  assert.match(read("service-worker.js"), /content-ko\.js/);
  for (const mode of ["learn", "test", "daily", "dialogue", "cheatsheet", "guideline"]) {
    assert.ok(h.includes(`data-mode="${mode}"`), mode);
  }
  assert.match(h, /id="settingsBtn"[^>]*>⚙ Settings</);
  assert.match(h, /id="settingsPanel"/);
  assert.ok(h.indexOf('data-mode="daily"') < h.indexOf('data-mode="learn"'), "daily first left");
  assert.ok(h.indexOf('data-mode="learn"') < h.indexOf('data-mode="test"'));
  assert.doesNotMatch(h, /Shared Principles|Opponent pack|Progress by theme|Export my notes/);
});
test("simplified: star, Test me, next only; removed options gone", () => {
  const m = read("js/main.js"), h = read("index.html"), all = m + h;
  for (const s of ["☆", "★", "data-star", "Test me!", "시험해 보세요!", "apologetics-state-v2"]) {
    assert.ok(all.includes(s), s);
  }
  assert.match(m, /id="testMe"/);
  assert.doesNotMatch(m, /Try again|다시 시도|id="tryAgain"/);
  assert.match(m, /id="next"/);
  for (const bad of ["Verse drill", "Follow-up drill", "Copy answer", "Hard",
    "Got it", "Next question", "Highlight selection", "My note", "Edit my copy",
    "Export my notes", "Import my notes", "Progress by theme", "Opponent pack",
    "gradeProgress", "apologetics-local-v1\""]) {
    // migrateBookmarks reads the old key once; everything else must be gone.
    if (bad === "apologetics-local-v1\"") continue;
    assert.ok(!all.includes(bad), "removed: " + bad);
  }
  assert.doesNotMatch(all, /score/i);
  assert.doesNotMatch(all, /Multiple choice|data-choice|data-block|id="format"/);
});
test("test three types, reveal Say Context follow-up Scripture order", () => {
  const m = read("js/main.js");
  for (const s of ['"all"', '"theme"', '"bookmarked"', "By theme", "주제별",
    "Say your answer out loud", "Reveal answer", "Context", "Answer follow-up", "Scripture", "맥락", "후속 질문에 답하기", "성경"]) {
    assert.ok(m.includes(s), s);
  }
  const testFn = m.slice(m.indexOf("function renderTest"), m.indexOf("function bindTestChips"));
  assert.match(testFn, /fullBoxes\(q\)/);
  assert.match(m, /function cardBoxes[\s\S]*sayBoxText\(card\.sayIt, term\) \+ contextBoxItems\(card\.context, term\) \+[\s\S]*followupBoxText\(card\.followupCritique, card\.followupAnswer, term\) \+[\s\S]*verseBoxItems\(card\.verses, term\)/);
  assert.match(m, /<ul>\$\{items\.map/); // context as bulleted list
});
test("cheatsheet search expandable with matched highlight", () => {
  const m = read("js/main.js");
  assert.match(m, /Ask a question, or search keywords, arguments, verses/);
  assert.match(m, /<details class="result/);
  assert.match(m, /highlightText as mark/);
  assert.match(m, /searchAnswers/);
});
test("guideline cards share Daily/Test/Learn style, Back/Next dots", () => {
  const m = read("js/main.js"), css = read("styles.css");
  assert.doesNotMatch(m, /workflowBox|tapNext|Tap this box/);
  assert.match(m, /function cardBoxes\(card, term = ""\)/);
  assert.match(m, /function fullBoxes\(q, term = ""\) \{ return cardBoxes\(L\(q\), term\); \}/);
  const guideFn = m.slice(m.indexOf("function renderGuideline"));
  assert.match(guideFn, /cardBoxes\(step\)/);
  assert.match(guideFn, /id="guideBack"/);
  assert.match(guideFn, /id="guideNext"/);
  assert.match(guideFn, /guideDots/);
  assert.match(guideFn, /guideStep = last \? 0 : guideStep \+ 1/);
  for (const label of ["Question", "Say it like this", "Context",
    "Answer follow-up", "Scripture"]) {
    assert.ok(m.includes(label), label);
  }
  for (const cls of ["box-question", "box-say", "box-context", "box-followup", "box-verses", "box-guideline"]) {
    assert.ok(css.includes(cls), cls);
  }
  for (const dead of [".workflowBox", ".box-moves", ".box-ask", ".box-principles", ".fileBtn", ".flow{"])
    assert.ok(!css.includes(dead), "dead CSS removed: " + dead);
});
test("merged ask/search, settings manage, learn topics, accessibility", () => {
  const m = read("js/main.js"), h = read("index.html"), css = read("styles.css");
  for (const s of ["askAnswers", "closestTopics", "Best match", "data-sheet-filter",
    "advanceDailyState", "data-hide-question", "data-unhide", "apologetics-state-v2",
    "renderSettings", "settingsPanel", "Hidden questions", "숨긴 질문",
    "data-learn-topic", "topicCounts", "All Questions",
    "aria-pressed", "aria-label", "맥락", "후속 질문에 답하기", "성경", "apologetics-lang-v1"]) {
    assert.ok((m + h).includes(s), s);
  }
  assert.ok(!h.includes('data-mode="ask"'), "ask tab merged into cheatsheet");
  assert.ok(!m.includes("Key moves"), "key moves box removed");
  assert.ok(css.includes("max-width:760px"), "collected centered column");
  assert.ok(css.includes("topicCard") && css.includes("focus-visible"));
});

test("settings reset confirmation, daily reveal no next, counts, no on toggle", () => {
  const m = read("js/main.js"), h = read("index.html"), css = read("styles.css");
  for (const s of ["resetHidden", "resetBookmarks", "confirmReset",
    "Show all hidden questions again?", "Remove all bookmarks?",
    "숨긴 질문을 모두 다시 보이게 하겠습니까?", "북마크를 모두 지우겠습니까?",
    "confirmResetBtn", "cancelResetBtn", "data-hide", "langToggle"]) {
    assert.ok(m.includes(s), s);
  }
  assert.ok(!m.includes("data-toggle") && !m.includes("toggleBtn"), "no on toggle next to questions");
  assert.ok(!m.includes("On/Off") && !m.includes('on:"On"'), "no On label");
  assert.ok(!m.includes("topicInfo") && !m.includes("allQuestionsInfo"), "descriptions removed");
  const dailyFn = m.slice(m.indexOf("function renderDaily"), m.indexOf("function renderTest"));
  assert.match(dailyFn, /id="reveal"/);
  assert.match(dailyFn, /fullBoxes\(q\)/);
  assert.doesNotMatch(dailyFn, /actions\(\)|testMe|id="next"|bindActions/);
  assert.match(m, /let mode = "daily"/);
  // test category counts, enabled only
  assert.match(m, /\$\{t\(\)\.all\} \(\$\{enabled\.length\}\)/);
  assert.match(m, /counts\.find\(c => c\.theme === th\)\.enabled/);
  assert.match(m, /bookmarked.*enabled\.filter/);
  // compact sticky actions, collected column
  assert.ok(css.includes("position:sticky") && css.includes("max-width:760px"));
  assert.ok(css.includes("manageRow") && css.includes("confirmBox"));
});

test("startup purpose popup, settings overlay, easier read, cheatsheet topic tabs", () => {
  const m = read("js/main.js"), h = read("index.html"), css = read("styles.css");
  for (const x of ["purposeOverlay", "shouldShowPurpose(state.purposeLastShown, new Date(), state.readPrefs.popup)",
    "state.purposeLastShown = localDateKey()", "renderPurpose", "dismissPurpose",
    'mode = "daily"', "Go to Daily.", "오늘의 질문으로 가기", "guidelineFor(lang)",
    "overlayBackdrop", "settingsCard", "settingsScroll", "settingsClose",
    "data-settings-backdrop", '"Escape"', "closeSettings",
    "Easier Read", "읽기 쉽게", "apologetics-read-v1", "applyReadPrefs",
    "data-read-", "extra-large", "high-contrast", "relaxed",
    "resetHidden", "resetBookmarks", "confirmReset",
    '"theme:" + th', 'sheetFilter.startsWith("theme:")']) {
    assert.ok((m + h).includes(x), x);
  }
  const purposeFn = m.slice(m.indexOf("function renderPurpose"), m.indexOf("function dismissPurpose"));
  assert.match(purposeFn, /g\.purpose/);
  assert.doesNotMatch(purposeFn, /steps|guideStep|cardBoxes/);
  assert.ok(css.includes("position:fixed") && css.includes("overflow-y:auto"));
  assert.ok(css.includes('data-text-size="extra-large"'));
  assert.ok(css.includes('data-read-theme="dark"') && css.includes('data-read-theme="high-contrast"'));
  assert.ok(css.includes('data-line-spacing="relaxed"'));
  // guideline tab still revisits 5 steps as shared cards
  assert.match(m, /function renderGuideline/);
  assert.match(m, /g\.steps\[guideStep\]/);
  assert.match(m, /cardBoxes\(step\)/);
  // modal focus trap, Esc/backdrop, focus restore, scroll lock
  for (const x of ['e.key !== "Tab"', "focusables", "focusAfterRender",
    "modal-open", "purposeRenderedFor", "settingsWasOpen", "oldScroll"])
    assert.ok(m.includes(x), x);
  assert.ok(css.includes("body.modal-open{overflow:hidden}"));
  assert.match(m, /!overlay\.contains\(document\.activeElement\)/);
  assert.match(m, /sheetOpen\.add\(d\.dataset\.resultId\)/);
  assert.match(m, /data-result-id=/);
});

test("say-it bubble everywhere, cheatsheet say first expand, hidden-only settings, Test me", () => {
  const m = read("js/main.js"), css = read("styles.css");
  for (const x of ["function sayBoxText", "sayBubble", "sheetSay", "expandHint",
    "Tap to expand for the full answer", "눌러서 전체 답 보기",
    "data-hide-question", "data-unhide", "hiddenQuestions", "Only hidden questions are listed here",
    "여기에는 숨긴 질문만 나옵니다", "No questions are hidden.", "숨긴 질문이 없습니다.",
    'testMe:"Test me!"', 'testMe:"시험해 보세요!"', 'id="testMe"',
    'purposeDismiss:"Go to Daily."', 'purposeDismiss:"오늘의 질문으로 가기"']) {
    assert.ok(m.includes(x), x);
  }
  // Every reveal path includes the bubble, including evidence in Daily/Test.
  assert.match(m, /function fullBoxes[\s\S]*cardBoxes\(L\(q\), term\)/);
  const dailyFn = m.slice(m.indexOf("function renderDaily"), m.indexOf("function renderTest"));
  const testFn = m.slice(m.indexOf("function renderTest"), m.indexOf("function bindTestChips"));
  assert.match(dailyFn, /fullBoxes\(q\)/);
  assert.match(testFn, /fullBoxes\(q\)/);
  // Cheatsheet summary: question, then substantial Say it, then expand hint;
  // expanded area reveals Context, Answer follow-up, Scripture.
  const sheetFn = m.slice(m.indexOf("function renderSheet"), m.indexOf("function renderGuideline"));
  assert.ok(sheetFn.indexOf("questionSmall") < sheetFn.indexOf("sheetSay"));
  assert.ok(sheetFn.indexOf("sheetSay") < sheetFn.indexOf("expandHint"));
  assert.ok(sheetFn.indexOf("expandHint") < sheetFn.indexOf("contextBox(q, sheetQuery)"));
  assert.match(sheetFn, /mark\(v\.sayIt, sheetQuery\)/);
  assert.match(sheetFn, /contextBox\(q, sheetQuery\)\}\$\{followupBox\(q, sheetQuery\)\}\$\{verseBox\(q, sheetQuery\)/);
  // Settings lists hidden only; hiding is a deliberate Hide button, no On toggle.
  const settingsFn = m.slice(m.indexOf("function renderSettings"), m.indexOf('document.addEventListener("keydown"'));
  assert.match(settingsFn, /all\.filter\(q => isOff\(q\)\)/);
  assert.doesNotMatch(settingsFn, /all\.filter\(q => q\.theme === th\)/);
  assert.match(settingsFn, /data-unhide/);
  assert.doesNotMatch(m, /data-toggle|On\/Off|tryAgain|Try again/);
  // Test me goes to Test tab with same current question, recall hidden again.
  const bindFn = m.slice(m.indexOf("function bindActions"), m.indexOf("function emptyBox"));
  const testMeFn = bindFn.slice(0, bindFn.indexOf('const next'));
  assert.match(testMeFn, /mode = "test"; testType = "all";[\s\S]*revealed = false/);
  assert.doesNotMatch(testMeFn, /current =/);
  // Popup button is exactly Go to Daily. (Korean equivalent), no extra label.
  assert.match(m, /id="purposeDismiss" class="primary">\$\{esc\(t\(\)\.purposeDismiss\)\}<\/button>/);
  assert.ok(css.includes(".sayBubble") && css.includes(".hideBtn"));
});

test("v0.9 labels and order, no Correct Why duplication", () => {
  const m = read("js/main.js"), css = read("styles.css");
  for (const label of ['sayIt:"Say it like this"', 'context:"Context"',
    'followup:"Answer follow-up"', 'verses:"Scripture"',
    'sayIt:"이렇게 말하십시오"', 'context:"맥락"',
    'followup:"후속 질문에 답하기"', 'verses:"성경"']) assert.ok(m.includes(label), label);
  for (const gone of ["Correct response", "Why this is correct", "Memory verses",
    "Follow-up critique", "correctBox", "whyBox", "올바른 대답", "이것이 옳은 이유"])
    assert.ok(!m.includes(gone), "removed label: " + gone);
  const fullFn = m.slice(m.indexOf("function cardBoxes"), m.indexOf("function actions"));
  assert.ok(fullFn.indexOf("sayBoxText") < fullFn.indexOf("contextBoxItems"));
  assert.ok(fullFn.indexOf("contextBoxItems") < fullFn.indexOf("followupBoxText"));
  assert.ok(fullFn.indexOf("followupBoxText") < fullFn.indexOf("verseBoxItems"), "Scripture bottom");
  const learnFn = m.slice(m.indexOf("function renderLearn"), m.indexOf("function renderDaily"));
  const dailyFn = m.slice(m.indexOf("function renderDaily"), m.indexOf("function renderTest"));
  const testFn = m.slice(m.indexOf("function renderTest"), m.indexOf("function bindTestChips"));
  for (const fn of [learnFn, dailyFn, testFn]) assert.match(fn, /fullBoxes\(q|fullBoxes\(current/);
  assert.ok(css.includes(".box-context") && !css.includes(".box-correct") && !css.includes(".box-why"));
});

test("v1 storage schema migration, daily queue, SW cache safety", () => {
  const m = read("js/main.js"), sw = read("service-worker.js");
  for (const x of ['const STATE_KEY = "apologetics-state-v2"',
    "sanitizeState(saved, validIds)", "apologetics-lang-v1",
    "apologetics-bookmarks-v1", "apologetics-off-v1", "apologetics-read-v1",
    "apologetics-local-v1", "advanceDailyState(state.daily, all, new Date(), off)",
    "shouldShowPurpose(state.purposeLastShown, new Date(), state.readPrefs.popup)"])
    assert.ok(m.includes(x), x);
  assert.doesNotMatch(m, /dailyAnswer|purposeOpen = true/);
  assert.match(sw, /apologetics-trainer-v16/);
  assert.match(sw, /r\.ok/);
  assert.match(sw, /e\.request\.mode==="navigate"/);
  assert.match(sw, /Response\.error\(\)/);
});

test("v1.1 dialogue typing, readable themes, popup toggle", () => {
  const m = read("js/main.js"), css = read("styles.css"), sw = read("service-worker.js");
  for (const x of ["renderDialogue", "typingBubble", "typingDots", "dialogueReplay",
    "dialogueNext", "dialogueTest", "prefers-reduced-motion", "Opponent", "상대방",
    "weightedNextAnswer", 'readOption("popup"', "purposeHeadline", "purposeLive"])
    assert.ok((m + css).includes(x), x);
  assert.match(css, /#fdfcf8/); assert.match(css, /#1c1917/); assert.match(css, /#f5f0e8/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(sw, /dialogues\.js/);
  const lum = hex => { const c = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255)
    .map(v => v <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4);
    return .2126*c[0]+.7152*c[1]+.0722*c[2]; };
  const ratio = (a,b) => (Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
  assert.ok(ratio("#fdfcf8", "#1c1917") > 7);
  assert.ok(ratio("#1c1917", "#f5f0e8") > 7);
  assert.ok(ratio("#ffffff", "#000000") > 7);
});

test("v1.2.1 dialogue right of cheatsheet, gentle slow no replay flash", () => {
  const h = read("index.html"), m = read("js/main.js"), css = read("styles.css");
  assert.ok(h.indexOf('data-mode="cheatsheet"') < h.indexOf('data-mode="dialogue"'));
  assert.ok(h.indexOf('data-mode="dialogue"') < h.indexOf('data-mode="guideline"'));
  assert.match(css, /\.chatRow\.isNew\{animation:chatIn \.95s/);
  assert.doesNotMatch(css, /\.chatRow\{[^}]*animation/);
  assert.match(css, /typingBounce 1\.9s/);
  assert.match(m, /1500/); assert.match(m, /1750/);
  assert.match(m, /dialogueLastAnimated/);
  assert.match(m, /pauseDialogue/);
  assert.doesNotMatch(m, /scrollIntoView/);
});

test("v1.2 dialogue overhaul no tones no tap skip animation toggle", () => {
  const m = read("js/main.js"), css = read("styles.css");
  assert.doesNotMatch(m, /dialogueTone|randomDialogueTone|tapSkip|Tap the chat/);
  assert.doesNotMatch(m, /chatScreen"\)\.onclick/);
  assert.ok(m.includes('readOption("animation"'));
  assert.ok(m.includes('readPrefs.animation === "off"'));
  assert.match(css, /\.chatRow\.opponent/);
  assert.doesNotMatch(css, /chatScreen\{[^}]*cursor:pointer/);
});

test("v1.2.1 mobile popup scroll, safe area, landscape, touch targets", () => {
  const m = read("js/main.js"), css = read("styles.css"), manifest = read("manifest.webmanifest");
  assert.ok(m.includes('class="purposeScroll"'));
  assert.match(css, /\.purposeScroll\{overflow-y:auto/);
  assert.match(css, /100dvh/); assert.match(css, /safe-area-inset-bottom/);
  assert.match(css, /orientation:landscape/);
  assert.match(css, /min-height:46px/); assert.match(css, /font-size:16px/);
  assert.match(manifest, /"orientation": "any"/);
});
