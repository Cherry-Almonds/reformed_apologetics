import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const read = p => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("PWA and relative paths, v0.3.0 cache v5", () => {
  const h = read("index.html");
  assert.match(h, /apple-mobile-web-app-capable/);
  assert.match(h, /manifest\.webmanifest/);
  assert.doesNotMatch(h, /href="\//);
  assert.match(h, /v0\.3\.0/);
  assert.match(read("service-worker.js"), /apologetics-trainer-v5/);
  assert.match(h, /Add to Home Screen/);
  assert.match(h, /data-mode="guideline">Guideline/);
  assert.doesNotMatch(h, /Shared Principles/);
});
test("test sections, recall first, reveal trimmed to correct + why bullets", () => {
  const m = read("js/main.js");
  for (const s of ["All", "Weak", "Bookmarked", "Recall first", "say your answer out loud",
    "Reveal correct answer", "Again", "Hard", "Got it", "Follow-up drill", "Verse drill"]) {
    assert.ok(m.includes(s), s);
  }
  const testFn = m.slice(m.indexOf("function renderTest"), m.indexOf("function sectionChips"));
  assert.match(testFn, /correctBox\(q\) \+ whyBox\(q\)/);
  assert.doesNotMatch(testFn, /fullBoxes\(q\)/);
  assert.match(m, /<ul>\$\{whyOf\(q\)/); // why as bulleted list
  for (const bad of [/Multiple choice/i, /data-choice/, /data-block/, /id="format"/]) {
    assert.doesNotMatch(m + read("index.html"), bad);
  }
  assert.doesNotMatch(m, /score/i);
});
test("cheatsheet search expandable with matched highlight", () => {
  const m = read("js/main.js");
  assert.match(m, /Search keywords, arguments, verses, moves/);
  assert.match(m, /<details class="result">/);
  assert.match(m, /<mark>\$1<\/mark>/);
  assert.match(m, /searchAnswers/);
});
test("local highlight notes edit overlay, original unaffected, export import reset", () => {
  const m = read("js/main.js"), h = read("index.html");
  for (const s of ["apologetics-local-v1", "Highlight selection", "My note", "Edit my copy",
    "Restore original", "Export my notes", "Import my notes", "Reset my local copy",
    "original text is not changed", "Bookmark", "Copy answer", "Progress by theme",
    "Opponent pack", "coming soon"]) {
    assert.ok((m + h).includes(s), s);
  }
});
test("guideline workflow and boxed sections", () => {
  const m = read("js/main.js"), css = read("styles.css");
  for (const label of ["Question", "Correct response", "Why this is correct", "Say it like this",
    "Key moves used", "Memory verses (ESV)", "Follow-up critique", "My local copy"]) {
    assert.ok(m.includes(label), label);
  }
  assert.match(m, /details class="step"/);
  for (const cls of ["box-question", "box-correct", "box-why", "box-say", "box-moves",
    "box-verses", "box-followup", "box-guideline", "box-local"]) {
    assert.ok(css.includes(cls), cls);
  }
});
