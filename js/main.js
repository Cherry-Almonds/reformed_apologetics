import { CONTENT } from "./content.js";
import { answers, nextAnswer, searchAnswers, gradeProgress } from "./engine.js";

const all = answers();
let mode = "learn";
let sheetTheme = "All";
let testSection = "All";
let current = null;
let revealed = false, showFollowup = false, showVerseDrill = false, verseRevealed = false;
const settings = load("apologetics-settings-v3", { verses: true, opponentPack: "general" });
let progress = load("apologetics-progress-v3", migrateWeak());
let local = load("apologetics-local-v1", { notes: {}, edits: {}, highlights: {}, bookmarks: {} });
const app = document.querySelector("#app");

function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } }
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function migrateWeak() {
  const old = load("apologetics-weak-v2", {}), out = {};
  for (const id of Object.keys(old)) out[id] = { level: 0, seen: 1, again: 1, hard: 0, got: 0, due: 0 };
  return out;
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function edited(q) { return local.edits[q.id] || null; }
function correctOf(q) { return edited(q)?.correct || q.correct; }
function whyOf(q) { return edited(q)?.why || q.why; }
function isBookmarked(q) { return !!local.bookmarks[q.id]; }

function mark(text, term) {
  let out = esc(text);
  for (const w of String(term || "").toLowerCase().split(/\s+/).filter(w => w.length > 2)) {
    out = out.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
  }
  return out;
}
function highlightLocal(text, q) {
  let out = esc(text);
  for (const phrase of local.highlights[q.id] || []) {
    if (phrase.length > 2) out = out.split(esc(phrase)).join("<mark class=\"mine\">" + esc(phrase) + "</mark>");
  }
  return out;
}
function rich(text, q, term = "") { return term ? mark(text, term) : highlightLocal(text, q); }

const packSel = document.querySelector("#opponentPack");
packSel.innerHTML = CONTENT.opponentPacks.map(p =>
  `<option value="${esc(p.id)}" ${p.status !== "active" ? "disabled" : ""}>${esc(p.name)}${p.status !== "active" ? " — coming soon" : ""}</option>`).join("");
packSel.value = settings.opponentPack || "general";
packSel.onchange = e => { settings.opponentPack = e.target.value; save("apologetics-settings-v3", settings); };
document.querySelector("#verses").checked = settings.verses !== false;
document.querySelector("#verses").onchange = e => { settings.verses = e.target.checked; save("apologetics-settings-v3", settings); render(); };
document.querySelector("#menuBtn").onclick = () => { const p = document.querySelector("#menuPanel"); p.hidden = !p.hidden; renderProgress(); };
document.querySelector("#resetProgress").onclick = () => { progress = {}; save("apologetics-progress-v3", progress); render(); };
document.querySelector("#resetLocal").onclick = () => {
  local = { notes: {}, edits: {}, highlights: {}, bookmarks: {} };
  save("apologetics-local-v1", local); render();
};
document.querySelector("#exportLocal").onclick = () => {
  const blob = new Blob([JSON.stringify(local, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = "apologetics-my-notes.json"; a.click(); URL.revokeObjectURL(a.href);
};
document.querySelector("#importLocal").onchange = async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    local = { notes: {}, edits: {}, highlights: {}, bookmarks: {}, ...data };
    save("apologetics-local-v1", local); render();
  } catch { alert("Import failed. Choose an exported notes JSON file."); }
};
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  mode = b.dataset.mode; resetReveal();
  document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("active", x === b));
  render();
});
function resetReveal() { revealed = false; showFollowup = false; showVerseDrill = false; verseRevealed = false; }
function renderProgress() {
  const el = document.querySelector("#progress"); if (!el) return;
  el.innerHTML = CONTENT.themes.map(t => {
    const qs = all.filter(q => q.theme === t);
    const seen = qs.filter(q => progress[q.id]?.seen).length;
    const again = qs.reduce((n, q) => n + (progress[q.id]?.again || 0), 0);
    const got = qs.reduce((n, q) => n + (progress[q.id]?.got || 0), 0);
    return `<p><strong>${esc(t)}:</strong> seen ${seen}/${qs.length} • again ${again} • got it ${got}</p>`;
  }).join("");
}

function box(kind, label, inner) { return `<section class="box box-${kind}"><h3>${label}</h3>${inner}</section>`; }
function questionBox(q, term = "") {
  return box("question", "Question",
    `<p class="meta">${esc(q.theme)} • ${esc(q.opponent)} • ${esc(q.tone)} • ${esc(q.topic)}</p>
     <p class="question">“${rich(q.question, q, term)}”</p>`);
}
function correctBox(q, term = "") {
  return box("correct", "Correct response",
    `<p class="correct">${rich(correctOf(q), q, term)}</p>${edited(q) ? '<p class="hint">Your edited local copy. Original is unchanged.</p>' : ""}`);
}
function whyBox(q, term = "") {
  return box("why", "Why this is correct",
    `<ul>${whyOf(q).map(p => `<li>${rich(p, q, term)}</li>`).join("")}</ul>`);
}
function fullBoxes(q, term = "") {
  return correctBox(q, term) + whyBox(q, term) +
    box("say", "Say it like this", `<ol>${q.sayIt.map(s => `<li>${rich(s, q, term)}</li>`).join("")}</ol>`) +
    box("moves", "Key moves used", `<div class="chips">${q.moves.map(m => `<span class="move">${rich(m, q, term)}</span>`).join("")}</div>`) +
    (settings.verses === false ? "" : box("verses", "Memory verses (ESV)",
      `<ul>${q.verses.map(v => `<li><strong>${rich(v.ref, q, term)}</strong> — ${rich(v.phrase, q, term)}</li>`).join("")}</ul>`)) +
    box("followup", "Follow-up critique",
      `<p class="critique">“${rich(q.followupCritique, q, term)}”</p><p><strong>Correct answer:</strong> ${rich(q.followupAnswer, q, term)}</p>`);
}
function localTools(q) {
  const note = local.notes[q.id] || "", e = edited(q);
  return box("local", "My local copy",
    `<p class="hint">Select text above, then highlight it. Notes and edits stay in this browser only.</p>
     <div class="actions">
       <button data-act="highlight">Highlight selection</button>
       <button data-act="bookmark">${isBookmarked(q) ? "★ Bookmarked" : "☆ Bookmark"}</button>
       <button data-act="copy">Copy answer</button>
     </div>
     <label>My note<textarea data-note rows="3" placeholder="Write your own note...">${esc(note)}</textarea></label>
     <details><summary>Edit my copy of this answer</summary>
       <label>Correct response<textarea data-edit-correct rows="3">${esc(correctOf(q))}</textarea></label>
       <label>Why, one point per line<textarea data-edit-why rows="6">${esc(whyOf(q).join("\n"))}</textarea></label>
       <div class="actions"><button data-act="saveEdit">Save my edit</button>
       ${e ? '<button data-act="resetEdit">Restore original</button>' : ""}</div>
     </details>
     <p class="hint" data-copy-msg></p>`);
}
function bindLocalTools(q, root = document) {
  root.querySelectorAll("[data-act]").forEach(btn => btn.onclick = async () => {
    const act = btn.dataset.act;
    if (act === "highlight") {
      const text = String(window.getSelection() || "").trim();
      if (text.length > 2) {
        local.highlights[q.id] = [...new Set([...(local.highlights[q.id] || []), text])];
        save("apologetics-local-v1", local); render();
      } else alert("Select some answer text first, then tap Highlight selection.");
    }
    if (act === "bookmark") {
      if (local.bookmarks[q.id]) delete local.bookmarks[q.id]; else local.bookmarks[q.id] = true;
      save("apologetics-local-v1", local); render();
    }
    if (act === "copy") {
      const text = q.question + "\n\nCorrect response: " + correctOf(q) + "\n\nWhy:\n" +
        whyOf(q).map(p => "- " + p).join("\n") + "\n\nVerses: " + q.verses.map(v => v.ref).join(", ");
      try { await navigator.clipboard.writeText(text); }
      catch { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
      const msg = root.querySelector("[data-copy-msg]"); if (msg) msg.textContent = "Copied.";
    }
    if (act === "saveEdit") {
      local.edits[q.id] = {
        correct: root.querySelector("[data-edit-correct]").value.trim() || q.correct,
        why: root.querySelector("[data-edit-why]").value.split("\n").map(s => s.trim()).filter(Boolean)
      };
      save("apologetics-local-v1", local); render();
    }
    if (act === "resetEdit") { delete local.edits[q.id]; save("apologetics-local-v1", local); render(); }
  });
  const note = root.querySelector("[data-note]");
  if (note) note.onchange = () => { local.notes[q.id] = note.value; save("apologetics-local-v1", local); };
}
function gradeButtons() {
  return `<div class="actions"><button id="again">Again</button><button id="hard">Hard</button><button id="got">Got it</button><button id="next">Next question</button></div>`;
}
function bindGrade(q, pool) {
  for (const grade of ["again", "hard", "got"]) {
    const el = document.querySelector("#" + grade);
    if (el) el.onclick = () => {
      progress[q.id] = gradeProgress(progress[q.id], grade);
      save("apologetics-progress-v3", progress); advance(pool);
    };
  }
  const next = document.querySelector("#next");
  if (next) next.onclick = () => advance(pool);
}
function testPool() {
  if (testSection === "All") return all;
  if (testSection === "Weak") return all.filter(q => { const p = progress[q.id]; return p && (p.level === 0 || p.again > (p.got || 0)); });
  if (testSection === "Bookmarked") return all.filter(isBookmarked);
  return all.filter(q => q.theme === testSection);
}
function advance(pool = all) {
  const list = pool.length ? pool : all;
  let next = nextAnswer(list, progress);
  if (list.length > 1 && current && next.id === current.id) next = list[(list.indexOf(next) + 1) % list.length];
  current = next; resetReveal(); render();
}
if (!current) current = nextAnswer(all, progress);

function render() {
  renderProgress();
  if (mode === "cheatsheet") return renderSheet();
  if (mode === "guideline") return renderGuideline();
  if (mode === "test") return renderTest();
  const q = current;
  app.innerHTML = questionBox(q) + fullBoxes(q) + localTools(q) + gradeButtons();
  bindLocalTools(q); bindGrade(q, all);
}

function renderTest() {
  const sections = ["All", ...CONTENT.themes, "Weak", "Bookmarked"];
  const pool = testPool();
  if (!pool.length) {
    app.innerHTML = sectionChips(sections) +
      box("question", "Test", `<p>No questions in ${esc(testSection)} yet. Bookmark or mark Again first, or choose All.</p>`);
    bindSections(); return;
  }
  if (!pool.includes(current)) current = nextAnswer(pool, progress);
  const q = current;
  let body = sectionChips(sections) + questionBox(q) +
    `<p class="hint"><strong>Recall first:</strong> say your answer out loud before revealing.</p>`;
  if (!revealed) {
    body += `<div class="actions"><button id="reveal" class="primary">Reveal correct answer</button></div>`;
  } else {
    // Test reveal is trimmed: Correct response + Why bullets only.
    body += correctBox(q) + whyBox(q);
    body += `<div class="actions">
      <button id="followupBtn">${showFollowup ? "Hide follow-up drill" : "Follow-up drill"}</button>
      <button id="verseBtn">${showVerseDrill ? "Hide verse drill" : "Verse drill"}</button>
      <button id="bookmarkBtn">${isBookmarked(q) ? "★ Bookmarked" : "☆ Bookmark"}</button>
      <button id="copyBtn">Copy answer</button></div><p class="hint" id="copyMsg"></p>`;
    if (showFollowup) body += box("followup", "Follow-up drill",
      `<p class="critique">“${esc(q.followupCritique)}”</p><p><strong>Correct answer:</strong> ${esc(q.followupAnswer)}</p>`);
    if (showVerseDrill) body += box("verses", "Verse drill (ESV)",
      `<ul>${q.verses.map(v => `<li><strong>${esc(v.ref)}</strong>${verseRevealed ? " — " + esc(v.phrase) : ""}</li>`).join("")}</ul>
       ${verseRevealed ? "" : '<div class="actions"><button id="verseReveal">Reveal verse phrases</button></div>'}`);
  }
  app.innerHTML = body + gradeButtons();
  bindSections();
  const reveal = document.querySelector("#reveal");
  if (reveal) reveal.onclick = () => { revealed = true; render(); };
  const fb = document.querySelector("#followupBtn"); if (fb) fb.onclick = () => { showFollowup = !showFollowup; render(); };
  const vb = document.querySelector("#verseBtn"); if (vb) vb.onclick = () => { showVerseDrill = !showVerseDrill; verseRevealed = false; render(); };
  const vr = document.querySelector("#verseReveal"); if (vr) vr.onclick = () => { verseRevealed = true; render(); };
  const bm = document.querySelector("#bookmarkBtn");
  if (bm) bm.onclick = () => { if (local.bookmarks[q.id]) delete local.bookmarks[q.id]; else local.bookmarks[q.id] = true; save("apologetics-local-v1", local); render(); };
  const cp = document.querySelector("#copyBtn");
  if (cp) cp.onclick = async () => {
    const text = q.question + "\n\nCorrect response: " + correctOf(q) + "\n\nWhy:\n" + whyOf(q).map(p => "- " + p).join("\n");
    try { await navigator.clipboard.writeText(text); document.querySelector("#copyMsg").textContent = "Copied."; } catch { document.querySelector("#copyMsg").textContent = text; }
  };
  bindGrade(q, pool);
}
function sectionChips(sections) {
  return `<div class="chips" role="tablist" aria-label="Test section">${sections.map(s =>
    `<button data-section="${esc(s)}" class="${s === testSection ? "active" : ""}">${esc(s)}</button>`).join("")}</div>`;
}
function bindSections() {
  document.querySelectorAll("[data-section]").forEach(b => b.onclick = () => {
    testSection = b.dataset.section; resetReveal();
    const pool = testPool(); if (pool.length) current = nextAnswer(pool, progress);
    render();
  });
}

function renderSheet() {
  const themes = ["All", ...CONTENT.themes];
  app.innerHTML =
    `<div class="chips" role="tablist">${themes.map(t =>
      `<button data-theme="${esc(t)}" class="${t === sheetTheme ? "active" : ""}">${esc(t)}</button>`).join("")}</div>
     <input type="search" id="search" placeholder="Search keywords, arguments, verses, moves...">
     <p class="hint">Search looks across questions, correct responses, why points, say-it lines, key moves, and verses. Tap a result to expand.</p>
     <div id="sheet"></div>`;
  document.querySelectorAll("[data-theme]").forEach(b => b.onclick = () => { sheetTheme = b.dataset.theme; renderSheet(); });
  const draw = () => {
    const term = document.querySelector("#search").value.trim();
    const base = sheetTheme === "All" || term ? all : all.filter(q => q.theme === sheetTheme);
    const results = searchAnswers(base, term);
    document.querySelector("#sheet").innerHTML = results.map(q =>
      `<details class="result"><summary><strong>${mark(q.topic, term)}</strong> • ${esc(q.theme)}<br>
       <span class="questionSmall">“${mark(q.question, term)}”</span><br>
       <span>${mark(correctOf(q), term)}</span></summary>
       <div data-result="${esc(q.id)}">${questionBox(q, term)}${fullBoxes(q, term)}${localTools(q)}</div></details>`).join("")
      || "<p>No matches. Try a keyword like evil, borrowed capital, resurrection, or Romans.</p>";
    for (const q of results) {
      const root = document.querySelector(`[data-result="${q.id}"]`);
      if (root) bindLocalTools(q, root);
    }
  };
  document.querySelector("#search").oninput = draw;
  draw();
}

function renderGuideline() {
  const g = CONTENT.guideline;
  app.innerHTML =
    box("guideline", g.title, `<p>${esc(g.intro)}</p>
      <p><strong>Live it:</strong> pray, repent quickly, work honestly, love your neighbor, protect the weak, and stay ready to answer with gentleness and respect.</p>`) +
    `<div class="workflow">${g.steps.map((s, i) =>
      `<details class="step"><summary><span class="stepNum">${i + 1}</span> ${esc(s.title)}</summary>
       <p><strong>Do:</strong> ${esc(s.do)}</p>
       <p><strong>Say:</strong> ${esc(s.say)}</p>
       <p><strong>Avoid:</strong> ${esc(s.avoid)}</p>
       <p><strong>Verse:</strong> ${esc(s.verse)}</p></details>`).join("")}</div>`;
}

render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
