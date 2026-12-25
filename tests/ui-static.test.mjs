import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const read = p => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("PWA and relative paths, v0.4.0 cache v6, five modes, Korean toggle", () => {
  const h = read("index.html");
  assert.match(h, /apple-mobile-web-app-capable/);
  assert.match(h, /manifest\.webmanifest/);
  assert.doesNotMatch(h, /href="\//);
  assert.match(h, /v0\.4\.0/);
  assert.match(read("service-worker.js"), /apologetics-trainer-v6/);
  assert.match(read("service-worker.js"), /content-ko\.js/);
  for (const mode of ["learn", "test", "cheatsheet", "guideline", "ask"]) {
    assert.ok(h.includes(`data-mode="${mode}"`), mode);
  }
  assert.match(h, /id="langToggle"[^>]*>한국어</);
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
  assert.match(m, /Search keywords, arguments, verses, moves/);
  assert.match(m, /<details class="result">/);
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
    "Key moves used", "Memory verses (ESV)", "Follow-up critique"]) {
    assert.ok(m.includes(label), label);
  }
  for (const cls of ["box-question", "box-correct", "box-why", "box-say", "box-moves",
    "box-verses", "box-followup", "box-guideline", "box-ask"]) {
    assert.ok(css.includes(cls), cls);
  }
});
test("ask interactive logic flow and Korean UI strings", () => {
  const m = read("js/main.js");
  for (const s of ["askAnswers", "askSuggestions", "data-ask-theme", "data-ask-keyword",
    "Best match", "Narrow by theme", "Offline keyword matching",
    "질문하기", "올바른 대답", "이것이 옳은 이유", "답 찾기", "apologetics-lang-v1"]) {
    assert.ok(m.includes(s), s);
  }
});
