import { CONTENT } from "./content.js";
import { answers, localize, guidelineFor, themeLabel, searchAnswers,
  askAnswers, askSuggestions, nextAnswer, testPoolFor } from "./engine.js";

const all = answers();
const UI = {
  en: { title:"Apologetics Trainer", sub:"Reformed • ESV • gentleness and respect • v0.4.0",
    learn:"Learn", test:"Test", cheatsheet:"Cheatsheet", guideline:"Guideline", ask:"Ask",
    question:"Question", correct:"Correct response", why:"Why this is correct",
    sayIt:"Say it like this", moves:"Key moves used", verses:"Memory verses (ESV)",
    followup:"Follow-up critique", followupAnswer:"Correct answer",
    tryAgain:"Try again", next:"Next", reveal:"Reveal correct answer",
    recall:"Say your answer out loud, then reveal.",
    all:"All", byTheme:"By theme", bookmarked:"Bookmarked",
    noBookmarks:"No starred questions yet. Tap ☆ next to a question to bookmark it.",
    searchPh:"Search keywords, arguments, verses, moves...",
    searchHint:"Search questions, answers, why points, key moves, and verses. Tap a result to expand.",
    noMatches:"No matches. Try a keyword like evil, borrowed capital, resurrection, or Romans.",
    allThemes:"All themes", step:"Step", of:"of", tapNext:"Tap this box for the next step",
    back:"Back", restart:"Start again", do:"Do", say:"Say", avoid:"Avoid", verse:"Verse",
    liveIt:"Live it: pray, repent quickly, work honestly, love your neighbor, protect the weak, and stay ready to answer with gentleness and respect.",
    askTitle:"Ask a question", askPh:"Type your apologetics question...",
    askStep1:"1. Type your question", askStep2:"2. Narrow by theme or keyword",
    askStep3:"3. Open the best answer",
    askHint:"Offline keyword matching. No internet or AI needed. The app finds the closest trained answer and its references.",
    find:"Find answer", bestMatch:"Best match", otherMatches:"Other close answers",
    narrowTheme:"Narrow by theme", narrowKeyword:"Try a keyword",
    askNoMatch:"No close answer yet. Try shorter keywords, or narrow by theme below.",
    askEmpty:"Type a question, then tap Find answer.",
    offline:"iPhone offline: Safari Share → Add to Home Screen, open once online, then use offline.",
    starOn:"Bookmarked", starOff:"Bookmark this question" },
  ko: { title:"변증학 훈련", sub:"개혁주의 • ESV • 온유와 존중 • v0.4.0",
    learn:"배우기", test:"시험", cheatsheet:"요약표", guideline:"지침", ask:"질문하기",
    question:"질문", correct:"올바른 대답", why:"이것이 옳은 이유",
    sayIt:"이렇게 말하십시오", moves:"사용한 핵심 움직임", verses:"암송 구절 (ESV)",
    followup:"후속 비판", followupAnswer:"올바른 답",
    tryAgain:"다시 시도", next:"다음", reveal:"올바른 답 보기",
    recall:"답을 소리 내어 말한 뒤 공개하십시오.",
    all:"전체", byTheme:"주제별", bookmarked:"북마크",
    noBookmarks:"아직 별표한 질문이 없습니다. 질문 옆 ☆를 눌러 북마크하십시오.",
    searchPh:"핵심어, 논증, 구절, 움직임을 검색...",
    searchHint:"질문과 답과 이유와 핵심 움직임과 구절을 검색합니다. 결과를 눌러 펼치십시오.",
    noMatches:"일치하는 것이 없습니다. 악, 빌린 자본, 부활, 로마서 같은 핵심어를 시도하십시오.",
    allThemes:"모든 주제", step:"단계", of:"/", tapNext:"다음 단계를 보려면 이 상자를 누르십시오",
    back:"뒤로", restart:"처음부터", do:"할 일", say:"말할 것", avoid:"피할 것", verse:"구절",
    liveIt:"삶으로 실천하십시오. 기도하고, 속히 회개하고, 정직하게 일하고, 이웃을 사랑하고, 약한 자를 보호하며, 온유와 존중으로 대답할 준비를 하십시오.",
    askTitle:"질문하기", askPh:"변증학 질문을 입력하십시오...",
    askStep1:"1. 질문을 입력하십시오", askStep2:"2. 주제나 핵심어로 좁히십시오",
    askStep3:"3. 가장 좋은 답을 여십시오",
    askHint:"오프라인 핵심어 일치 찾기 입니다. 인터넷이나 AI가 필요 없습니다. 앱이 가장 가까운 훈련된 답과 그 참고 구절을 찾습니다.",
    find:"답 찾기", bestMatch:"가장 좋은 일치", otherMatches:"다른 가까운 답",
    narrowTheme:"주제로 좁히기", narrowKeyword:"핵심어 시도",
    askNoMatch:"아직 가까운 답이 없습니다. 더 짧은 핵심어를 시도하거나 아래에서 주제로 좁히십시오.",
    askEmpty:"질문을 입력한 뒤 답 찾기를 누르십시오.",
    offline:"iPhone 오프라인: Safari 공유 → 홈 화면에 추가, 온라인으로 한 번 연 뒤 오프라인으로 사용하십시오.",
    starOn:"북마크됨", starOff:"이 질문 북마크" }
};

let lang = load("apologetics-lang-v1", "en") === "ko" ? "ko" : "en";
let bookmarks = load("apologetics-bookmarks-v1", migrateBookmarks());
let mode = "learn";
let current = nextAnswer(all);
let revealed = false;
let sheetTheme = "All";
let testType = "all";           // all | theme | bookmarked  (the three test types)
let testTheme = CONTENT.themes[0];
let guideStep = 0;
let askQuery = "", askTheme = "All", askDone = false;
const app = document.querySelector("#app");
const t = () => UI[lang];

function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function migrateBookmarks() {
  const old = load("apologetics-local-v1", {});
  return old && old.bookmarks ? old.bookmarks : {};
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function mark(text, term) {
  let out = esc(text);
  for (const w of String(term || "").toLowerCase().split(/\s+/).filter(w => w.length > 1)) {
    out = out.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
  }
  return out;
}
const L = q => localize(q, lang);
const starred = q => !!bookmarks[q.id];

function chrome() {
  document.documentElement.lang = lang;
  document.querySelector("#appTitle").textContent = t().title;
  document.querySelector("#appSub").textContent = t().sub;
  document.querySelector("#offlineHint").textContent = t().offline;
  document.querySelector("#langToggle").textContent = lang === "en" ? "한국어" : "English";
  document.querySelectorAll(".tabs button").forEach(b => {
    b.textContent = t()[b.dataset.mode];
    b.classList.toggle("active", b.dataset.mode === mode);
  });
}
document.querySelector("#langToggle").onclick = () => {
  lang = lang === "en" ? "ko" : "en";
  save("apologetics-lang-v1", lang); render();
};
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  mode = b.dataset.mode; revealed = false; render();
});

function box(kind, label, inner) {
  return `<section class="box box-${kind}"><h3>${label}</h3>${inner}</section>`;
}
function starBtn(q) {
  return `<button class="star" data-star="${esc(q.id)}" aria-label="${starred(q) ? t().starOn : t().starOff}" title="${starred(q) ? t().starOn : t().starOff}">${starred(q) ? "★" : "☆"}</button>`;
}
function questionBox(q, term = "") {
  const v = L(q);
  return box("question", t().question,
    `<p class="meta">${esc(v.themeLabel)} • ${esc(v.opponent)} • ${esc(v.tone)} • ${esc(v.topic)}</p>
     <p class="question">${starBtn(q)} “${mark(v.question, term)}”</p>`);
}
function correctBox(q, term = "") {
  return box("correct", t().correct, `<p class="correct">${mark(L(q).correct, term)}</p>`);
}
function whyBox(q, term = "") {
  return box("why", t().why, `<ul>${L(q).why.map(p => `<li>${mark(p, term)}</li>`).join("")}</ul>`);
}
function verseBox(q, term = "") {
  return box("verses", t().verses,
    `<ul>${L(q).verses.map(v => `<li><strong>${mark(v.ref, term)}</strong> — ${mark(v.phrase, term)}</li>`).join("")}</ul>`);
}
function followupBox(q, term = "") {
  const v = L(q);
  return box("followup", t().followup,
    `<p class="critique">“${mark(v.followupCritique, term)}”</p>
     <p><strong>${t().followupAnswer}:</strong> ${mark(v.followupAnswer, term)}</p>`);
}
function fullBoxes(q, term = "") {
  const v = L(q);
  return correctBox(q, term) + whyBox(q, term) +
    box("say", t().sayIt, `<ol>${v.sayIt.map(s => `<li>${mark(s, term)}</li>`).join("")}</ol>`) +
    box("moves", t().moves, `<div class="chips">${v.moves.map(m => `<span class="move">${mark(m, term)}</span>`).join("")}</div>`) +
    verseBox(q, term) + followupBox(q, term);
}
function actions() {
  return `<div class="actions"><button id="tryAgain">${t().tryAgain}</button><button id="next" class="primary">${t().next}</button></div>`;
}
function bindStars(root = document) {
  root.querySelectorAll("[data-star]").forEach(b => b.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.star;
    if (bookmarks[id]) delete bookmarks[id]; else bookmarks[id] = true;
    save("apologetics-bookmarks-v1", bookmarks); render();
  });
}
function pool() { return testPoolFor(testType, testTheme, all, bookmarks); }
function bindActions(list) {
  const again = document.querySelector("#tryAgain");
  if (again) again.onclick = () => {
    if (mode === "learn") { mode = "test"; }  // recall the same question
    revealed = false; render(); window.scrollTo(0, 0);
  };
  const next = document.querySelector("#next");
  if (next) next.onclick = () => {
    const p = list && list.length ? list : all;
    current = nextAnswer(p, current && current.id);
    revealed = false; render(); window.scrollTo(0, 0);
  };
}

function render() {
  chrome();
  if (mode === "cheatsheet") return renderSheet();
  if (mode === "guideline") return renderGuideline();
  if (mode === "ask") return renderAsk();
  if (mode === "test") return renderTest();
  app.innerHTML = questionBox(current) + fullBoxes(current) + actions();
  bindStars(); bindActions(all);
}

function renderTest() {
  const types = [["all", t().all], ["theme", t().byTheme], ["bookmarked", t().bookmarked]];
  let head = `<div class="chips" role="tablist" aria-label="Test type">${types.map(([id, label]) =>
    `<button data-test-type="${id}" class="${id === testType ? "active" : ""}">${label}</button>`).join("")}</div>`;
  if (testType === "theme") {
    head += `<div class="chips" role="tablist" aria-label="Theme">${CONTENT.themes.map(th =>
      `<button data-test-theme="${esc(th)}" class="${th === testTheme ? "active" : ""}">${esc(themeLabel(th, lang))}</button>`).join("")}</div>`;
  }
  const p = pool();
  if (!p.length) {
    app.innerHTML = head + box("question", t().test, `<p>${t().noBookmarks}</p>`);
    bindTestChips(); return;
  }
  if (!p.includes(current)) current = nextAnswer(p);
  const q = current;
  let body = head + questionBox(q) + `<p class="hint">${t().recall}</p>`;
  if (!revealed) {
    body += `<div class="actions"><button id="reveal" class="primary">${t().reveal}</button></div>`;
  } else {
    // Reveal: Correct + Why bullets, then follow-up and verses automatically.
    body += correctBox(q) + whyBox(q) + followupBox(q) + verseBox(q);
  }
  app.innerHTML = body + actions();
  bindTestChips(); bindStars(); bindActions(p);
  const reveal = document.querySelector("#reveal");
  if (reveal) reveal.onclick = () => { revealed = true; render(); };
}
function bindTestChips() {
  document.querySelectorAll("[data-test-type]").forEach(b => b.onclick = () => {
    testType = b.dataset.testType; revealed = false;
    const p = pool(); if (p.length) current = nextAnswer(p, current && current.id);
    render();
  });
  document.querySelectorAll("[data-test-theme]").forEach(b => b.onclick = () => {
    testTheme = b.dataset.testTheme; revealed = false;
    const p = pool(); if (p.length) current = nextAnswer(p, current && current.id);
    render();
  });
}

function renderSheet() {
  const themes = ["All", ...CONTENT.themes];
  app.innerHTML =
    `<div class="chips" role="tablist">${themes.map(th =>
      `<button data-theme="${esc(th)}" class="${th === sheetTheme ? "active" : ""}">${th === "All" ? t().allThemes : esc(themeLabel(th, lang))}</button>`).join("")}</div>
     <input type="search" id="search" placeholder="${esc(t().searchPh)}">
     <p class="hint">${t().searchHint}</p><div id="sheet"></div>`;
  document.querySelectorAll("[data-theme]").forEach(b => b.onclick = () => { sheetTheme = b.dataset.theme; renderSheet(); });
  const draw = () => {
    const term = document.querySelector("#search").value.trim();
    const base = sheetTheme === "All" || term ? all : all.filter(q => q.theme === sheetTheme);
    const results = searchAnswers(base, term);
    document.querySelector("#sheet").innerHTML = results.map(q => {
      const v = L(q);
      return `<details class="result"><summary><strong>${mark(v.topic, term)}</strong> • ${esc(v.themeLabel)}<br>
       <span class="questionSmall">“${mark(v.question, term)}”</span><br>
       <span>${mark(v.correct, term)}</span></summary>
       ${questionBox(q, term)}${fullBoxes(q, term)}</details>`;
    }).join("") || `<p>${t().noMatches}</p>`;
    bindStars(document.querySelector("#sheet"));
  };
  document.querySelector("#search").oninput = draw;
  draw();
}

function renderGuideline() {
  const g = guidelineFor(lang);
  const s = g.steps[guideStep];
  const last = guideStep === g.steps.length - 1;
  app.innerHTML =
    box("guideline", esc(g.title), `<p>${esc(g.intro)}</p><p><strong>${t().liveIt}</strong></p>`) +
    `<button class="workflowBox" id="workflowBox" aria-label="${esc(t().tapNext)}">
       <span class="stepMeta">${t().step} ${guideStep + 1} ${t().of} ${g.steps.length}</span>
       <span class="stepTitle">${esc(s.title)}</span>
       <span class="stepLine"><strong>${t().do}:</strong> ${esc(s.do)}</span>
       <span class="stepLine"><strong>${t().say}:</strong> ${esc(s.say)}</span>
       <span class="stepLine"><strong>${t().avoid}:</strong> ${esc(s.avoid)}</span>
       <span class="stepLine"><strong>${t().verse}:</strong> ${esc(s.verse)}</span>
       <span class="dots">${g.steps.map((_, i) => `<span class="dot${i === guideStep ? " on" : ""}"></span>`).join("")}</span>
       <span class="tapHint">${last ? t().restart : t().tapNext} →</span>
     </button>
     <div class="actions"><button id="guideBack" ${guideStep === 0 ? "disabled" : ""}>← ${t().back}</button></div>`;
  document.querySelector("#workflowBox").onclick = () => {
    guideStep = last ? 0 : guideStep + 1; render();
  };
  document.querySelector("#guideBack").onclick = () => {
    if (guideStep > 0) guideStep -= 1; render();
  };
}

function renderAsk() {
  const ranked = askDone ? askAnswers(all, askQuery, askTheme) : [];
  const sug = askQuery.trim() ? askSuggestions(all, askQuery, lang) : { themes: [], keywords: [] };
  let body = box("ask", t().askTitle,
    `<p class="flow"><span>${t().askStep1}</span> → <span>${t().askStep2}</span> → <span>${t().askStep3}</span></p>
     <input type="search" id="askInput" placeholder="${esc(t().askPh)}" value="${esc(askQuery)}">
     <div class="actions"><button id="askFind" class="primary">${t().find}</button></div>
     <p class="hint">${t().askHint}</p>`);
  if (askDone || askQuery.trim()) {
    body += `<p class="hint"><strong>${t().narrowTheme}:</strong></p>
      <div class="chips">${["All", ...CONTENT.themes].map(th =>
        `<button data-ask-theme="${esc(th)}" class="${th === askTheme ? "active" : ""}">${th === "All" ? t().allThemes : esc(themeLabel(th, lang))}</button>`).join("")}</div>`;
    if (sug.keywords.length) {
      body += `<p class="hint"><strong>${t().narrowKeyword}:</strong></p>
        <div class="chips">${sug.keywords.map(w =>
          `<button data-ask-keyword="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;
    }
  }
  if (askDone) {
    if (!askQuery.trim()) body += `<p>${t().askEmpty}</p>`;
    else if (!ranked.length) body += `<p>${t().askNoMatch}</p>`;
    else {
      const [best, ...rest] = ranked;
      body += `<h2 class="askHead">${t().bestMatch}</h2>` +
        questionBox(best.q, askQuery) + fullBoxes(best.q, askQuery);
      if (rest.length) {
        body += `<h2 class="askHead">${t().otherMatches}</h2>` + rest.slice(0, 3).map(({ q }) => {
          const v = L(q);
          return `<details class="result"><summary><strong>${esc(v.topic)}</strong> • ${esc(v.themeLabel)}<br>
            <span class="questionSmall">“${esc(v.question)}”</span><br><span>${esc(v.correct)}</span></summary>
            ${questionBox(q)}${fullBoxes(q)}</details>`;
        }).join("");
      }
    }
  }
  app.innerHTML = body;
  const input = document.querySelector("#askInput");
  const find = () => { askQuery = input.value; askDone = true; render(); };
  document.querySelector("#askFind").onclick = find;
  input.onkeydown = e => { if (e.key === "Enter") find(); };
  document.querySelectorAll("[data-ask-theme]").forEach(b => b.onclick = () => {
    askTheme = b.dataset.askTheme; askQuery = input.value; askDone = true; render();
  });
  document.querySelectorAll("[data-ask-keyword]").forEach(b => b.onclick = () => {
    askQuery = b.dataset.askKeyword; askDone = true; render();
  });
  bindStars();
}

render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
