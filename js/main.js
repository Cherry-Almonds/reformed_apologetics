import { CONTENT } from "./content.js";
import { answers, nextAnswer } from "./engine.js";

const all = answers();
let mode = "learn";
let sheetTheme = CONTENT.themes[0];
let current = nextAnswer(all, weak());
let revealed = false;
const settings = JSON.parse(localStorage.getItem("apologetics-settings-v2") || '{"verses":true}');
const app = document.querySelector("#app");

function weak() { return JSON.parse(localStorage.getItem("apologetics-weak-v2") || "{}"); }
function saveWeak(w) { localStorage.setItem("apologetics-weak-v2", JSON.stringify(w)); }
function saveSettings() { localStorage.setItem("apologetics-settings-v2", JSON.stringify(settings)); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

document.querySelector("#verses").checked = settings.verses !== false;
document.querySelector("#verses").onchange = e => { settings.verses = e.target.checked; saveSettings(); render(); };
document.querySelector("#menuBtn").onclick = () => { const p = document.querySelector("#menuPanel"); p.hidden = !p.hidden; };
document.querySelector("#resetWeak").onclick = () => { saveWeak({}); render(); };
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  mode = b.dataset.mode; revealed = false;
  document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("active", x === b));
  render();
});

function box(kind, label, inner) {
  return `<section class="box box-${kind}"><h3>${label}</h3>${inner}</section>`;
}
function questionBox(q) {
  return box("question", "Question",
    `<p class="meta">${esc(q.opponent)} • ${esc(q.tone)} • ${esc(q.topic)}</p><p class="question">“${esc(q.question)}”</p>`);
}
function answerBoxes(q) {
  return [
    box("correct", "Correct response", `<p class="correct">${esc(q.correct)}</p>`),
    box("why", "Why this is correct", q.why.map(p => `<p>${esc(p)}</p>`).join("")),
    box("say", "Say it like this", `<ol>${q.sayIt.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`),
    box("moves", "Key moves used", `<div class="chips">${q.moves.map(m => `<span class="move">${esc(m)}</span>`).join("")}</div>`),
    settings.verses === false ? "" : box("verses", "Memory verses (ESV)",
      `<ul>${q.verses.map(v => `<li><strong>${esc(v.ref)}</strong> — ${esc(v.phrase)}</li>`).join("")}</ul>`),
    box("followup", "Follow-up critique",
      `<p class="critique">“${esc(q.followupCritique)}”</p><p><strong>Correct answer:</strong> ${esc(q.followupAnswer)}</p>`)
  ].join("");
}
function actionsHtml() {
  return `<div class="actions"><button id="again">Again</button><button id="got">Got it</button><button id="next">Next question</button></div>`;
}
function bindActions(q) {
  const again = document.querySelector("#again"), got = document.querySelector("#got"), next = document.querySelector("#next");
  if (again) again.onclick = () => { const w = weak(); w[q.id] = true; saveWeak(w); advance(); };
  if (got) got.onclick = () => { const w = weak(); delete w[q.id]; saveWeak(w); advance(); };
  if (next) next.onclick = advance;
}
function advance() { current = nextAnswer(all, weak()); revealed = false; render(); }

function render() {
  if (mode === "cheatsheet") return renderSheet();
  if (mode === "principles") return renderPrinciples();
  const q = current;
  let body = questionBox(q);
  if (mode === "learn") {
    body += answerBoxes(q);
  } else {
    body += `<p class="hint">Think or say your answer out loud. Then reveal and compare.</p>`;
    if (!revealed) body += `<div class="actions"><button id="reveal" class="primary">Reveal correct answer</button></div>`;
    else body += answerBoxes(q);
  }
  app.innerHTML = body + actionsHtml();
  const reveal = document.querySelector("#reveal");
  if (reveal) reveal.onclick = () => { revealed = true; render(); };
  bindActions(q);
}

function renderSheet() {
  app.innerHTML =
    `<div class="chips" role="tablist">${CONTENT.themes.map(t =>
      `<button data-theme="${esc(t)}" class="${t === sheetTheme ? "active" : ""}">${esc(t)}</button>`).join("")}</div>
     <input type="search" id="search" placeholder="Search within ${esc(sheetTheme)}..."><div id="sheet"></div>`;
  document.querySelectorAll("[data-theme]").forEach(b => b.onclick = () => { sheetTheme = b.dataset.theme; renderSheet(); });
  const draw = () => {
    const term = document.querySelector("#search").value.toLowerCase();
    document.querySelector("#sheet").innerHTML =
      all.filter(q => q.theme === sheetTheme && JSON.stringify(q).toLowerCase().includes(term))
        .map(q => `<article class="sheet">${questionBox(q)}${answerBoxes(q)}</article>`).join("")
      || "<p>No matches in this theme.</p>";
  };
  document.querySelector("#search").oninput = draw;
  draw();
}

function renderPrinciples() {
  app.innerHTML =
    box("principles", "Shared Principles",
      `<p>These apply across questions. They are kept here once, not repeated in every answer.</p>`) +
    CONTENT.sharedPrinciples.map(p =>
      box("principle", esc(p.title),
        `<p><strong>Say:</strong> ${esc(p.say)}</p><p><strong>Avoid:</strong> ${esc(p.avoid)}</p>`)).join("");
}

render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
