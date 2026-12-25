import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const read = p => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("PWA and relative paths, v0.2.0 cache v4", () => {
  const h = read("index.html");
  assert.match(h, /apple-mobile-web-app-capable/);
  assert.match(h, /manifest\.webmanifest/);
  assert.match(h, /rel="icon" href="icons\/icon-192\.png"/);
  assert.doesNotMatch(h, /href="\//);
  assert.match(h, /v0\.2\.0/);
  assert.match(read("service-worker.js"), /apologetics-trainer-v4/);
  assert.match(h, /Add to Home Screen/);
});
test("test is click reveal only, no choice/build/format toggle, no scores", () => {
  const m = read("js/main.js"), h = read("index.html");
  assert.match(m, /Reveal correct answer/);
  assert.match(m, /revealed = true/);
  for (const bad of [/Multiple choice/i, /Build blocks/i, /data-choice/, /data-block/, /id="format"/, /Test format/, /<textarea/, /<select/]) {
    assert.doesNotMatch(m + h, bad);
  }
  assert.doesNotMatch(m, /score/i);
  assert.match(m, /Again/); assert.match(m, /Got it/);
});
test("boxed sections, theme tabs, shared principles", () => {
  const m = read("js/main.js"), css = read("styles.css");
  for (const label of ["Question", "Correct response", "Why this is correct", "Say it like this", "Key moves used", "Memory verses (ESV)", "Follow-up critique", "Shared Principles"]) {
    assert.ok(m.includes(label), label);
  }
  assert.match(m, /data-theme/);
  for (const cls of ["box-question", "box-correct", "box-why", "box-say", "box-moves", "box-verses", "box-followup"]) {
    assert.ok(css.includes(cls), cls);
  }
});
