import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const read = p => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("PWA and relative paths, v0.7.0 cache v9, daily first, settings gear", () => {
  const h = read("index.html");
  assert.match(h, /apple-mobile-web-app-capable/);
  assert.match(h, /manifest\.webmanifest/);
  assert.doesNotMatch(h, /href="\//);
  assert.match(h, /v0\.7\.0/);
  assert.match(read("service-worker.js"), /apologetics-trainer-v9/);
  assert.match(read("service-worker.js"), /content-ko\.js/);
  for (const mode of ["learn", "test", "daily", "cheatsheet", "guideline"]) {
    assert.ok(h.includes(`data-mode="${mode}"`), mode);
  }
  assert.match(h, /id="settingsBtn"[^>]*>⚙ Settings</);
  assert.match(h, /id="settingsPanel"/);
  assert.ok(h.indexOf('data-mode="daily"') < h.indexOf('data-mode="learn"'), "daily first left");
  assert.ok(h.indexOf('data-mode="learn"') < h.indexOf('data-mode="test"'));
  assert.doesNotMatch(h, /Shared Principles|Opponent pack|Progress by theme|Export my notes/);
});
test("simplified: star, try again, next only; removed options gone", () => {
  const m = read("js/main.js"), h = read("index.html"), all = m + h;
  for (const s of ["☆", "★", "data-star", "Try again", "다시 시도", "apologetics-bookmarks-v1"]) {
    assert.ok(all.includes(s), s);
  }
  assert.match(m, /id="tryAgain"/);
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
test("test three types, reveal correct + why + automatic follow-up + verses", () => {
  const m = read("js/main.js");
  for (const s of ['"all"', '"theme"', '"bookmarked"', "By theme", "주제별",
    "Say your answer out loud", "Reveal correct answer"]) {
    assert.ok(m.includes(s), s);
  }
  const testFn = m.slice(m.indexOf("function renderTest"), m.indexOf("function bindTestChips"));
  assert.match(testFn, /correctBox\(q\) \+ whyBox\(q\) \+ followupBox\(q\) \+ verseBox\(q\)/);
  assert.doesNotMatch(testFn, /fullBoxes\(q\)/);
  assert.match(m, /<ul>\$\{L\(q\)\.why/); // why as bulleted list
});
test("cheatsheet search expandable with matched highlight", () => {
  const m = read("js/main.js");
  assert.match(m, /Ask a question, or search keywords, arguments, verses/);
  assert.match(m, /<details class="result/);
  assert.match(m, /<mark>\$1<\/mark>/);
  assert.match(m, /searchAnswers/);
});
test("guideline one clickable box transitions through 5 steps", () => {
  const m = read("js/main.js"), css = read("styles.css");
  assert.match(m, /class="workflowBox" id="workflowBox"/);
  assert.match(m, /guideStep = last \? 0 : guideStep \+ 1/);
  assert.match(m, /class="dots"/);
  assert.doesNotMatch(m, /details class="step"/);
  assert.ok(css.includes("workflowBox"));
  for (const label of ["Question", "Correct response", "Why this is correct", "Say it like this",
    "Memory verses (ESV)", "Follow-up critique"]) {
    assert.ok(m.includes(label), label);
  }
  for (const cls of ["box-question", "box-correct", "box-why", "box-say", "box-verses", "box-followup", "box-guideline", "box-ask"]) {
    assert.ok(css.includes(cls), cls);
  }
});
test("merged ask/search, settings manage, learn topics, accessibility", () => {
  const m = read("js/main.js"), h = read("index.html"), css = read("styles.css");
  for (const s of ["askAnswers", "closestTopics", "Best match", "data-sheet-filter",
    "dailyAnswer", "Daily question", "오늘의 질문", "data-hide", "apologetics-off-v1",
    "renderSettings", "settingsPanel", "Manage questions", "질문 관리",
    "data-learn-topic", "topicCounts", "All Questions",
    "aria-pressed", "aria-label", "올바른 대답", "이것이 옳은 이유", "apologetics-lang-v1"]) {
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
  assert.match(dailyFn, /correctBox\(q\) \+ whyBox\(q\) \+ verseBox\(q\) \+ followupBox\(q\)/);
  assert.doesNotMatch(dailyFn, /actions\(\)|tryAgain|id="next"|bindActions/);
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
  for (const x of ["purposeOverlay", "purposeOpen = true", "renderPurpose", "dismissPurpose",
    'mode = "daily"', "Click to dismiss", "눌러서 닫기", "guidelineFor(lang)",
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
  assert.doesNotMatch(purposeFn, /steps|workflowBox|guideStep/);
  assert.ok(css.includes("position:fixed") && css.includes("overflow-y:auto"));
  assert.ok(css.includes('data-text-size="extra-large"'));
  assert.ok(css.includes('data-read-theme="dark"') && css.includes('data-read-theme="high-contrast"'));
  assert.ok(css.includes('data-line-spacing="relaxed"'));
  // guideline tab still revisits 5 steps
  assert.match(m, /function renderGuideline/);
  assert.match(m, /g\.steps\[guideStep\]/);
});
