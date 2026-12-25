import { CONTENT } from "./content.js";
import { answers, localize, guidelineFor, themeLabel, topicCounts,
  enabledAnswers, searchAnswers, askAnswers, askSuggestions, closestTopics,
  nextAnswer, testPoolFor, dailyAnswer } from "./engine.js";

const all = answers();
const UI = {
  en: { title:"Apologetics Trainer", sub:"Reformed • ESV • gentleness and respect • v0.8.0",
    learn:"Learn", test:"Test", daily:"Daily", cheatsheet:"Cheatsheet", guideline:"Guideline",
    question:"Question", correct:"Correct response", why:"Why this is correct",
    sayIt:"Say it like this", verses:"Memory verses (ESV)",
    followup:"Follow-up critique", followupAnswer:"Correct answer",
    testMe:"Test me!", next:"Next", reveal:"Reveal correct answer",
    recall:"Say your answer out loud, then reveal.",
    all:"All", byTheme:"By theme", bookmarked:"Bookmarked", offFilter:"Hidden",
    allQuestions:"All Questions", settings:"Settings", language:"Language",
    manage:"Hidden questions", manageHint:"Only hidden questions are listed here. Unhide one to bring it back to Daily, Learn, and Test.",
    hide:"Hide", unhide:"Unhide", show:"Show", hidden:"Hidden", expand:"Tap to expand for the full answer",
    resetHidden:"Reset hidden questions", resetBookmarks:"Reset bookmarks",
    confirmResetHidden:"Show all hidden questions again?",
    confirmResetBookmarks:"Remove all bookmarks?",
    confirm:"Yes, reset", cancel:"Cancel", close:"Close",
    questions:"questions", enabledOf:"enabled",
    noBookmarks:"No starred questions yet. Tap ☆ next to a question to bookmark it.",
    noOff:"No questions are hidden.",
    allOff:"All questions are hidden. Show some again in Settings.",
    topicEmpty:"No enabled questions in this topic. Show some again in Settings.",
    searchPh:"Ask a question, or search keywords, arguments, verses...",
    searchHint:"Best answer first. Say it like this comes first. Tap a result to expand. ☆ bookmarks. Use Hide only when you mean to skip a question.",
    noMatches:"No close answer yet. Closest topics:",
    allThemes:"All topics", step:"Step", of:"of", tapNext:"Tap this box for the next step",
    back:"Back", restart:"Start again", do:"Do", say:"Say", avoid:"Avoid", verse:"Verse",
    liveIt:"Live it: pray, repent quickly, work honestly, love your neighbor, protect the weak, and stay ready to answer with gentleness and respect.",
    dailyTitle:"Daily question", dailyHint:"One question a day, randomized with no repeats until every enabled question has appeared.",
    bestMatch:"Best match", otherMatches:"Other close answers",
    offline:"iPhone offline: Safari Share → Add to Home Screen, open once online, then use offline.",
    starOn:"Bookmarked", starOff:"Bookmark this question",
    purposeTitle:"Guideline", purposeDismiss:"Go to Daily.",
    easierRead:"Easier Read", textSize:"Text size", colorTheme:"Color",
    lineSpacing:"Line spacing", normal:"Normal", large:"Large", extraLarge:"Extra large",
    warm:"Warm", highContrast:"High contrast", dark:"Dark",
    compact:"Compact", relaxed:"Relaxed" },
  ko: { title:"변증학 훈련", sub:"개혁주의 • ESV • 온유와 존중 • v0.8.0",
    learn:"배우기", test:"시험", daily:"오늘의 질문", cheatsheet:"요약표", guideline:"지침",
    question:"질문", correct:"올바른 대답", why:"이것이 옳은 이유",
    sayIt:"이렇게 말하십시오", verses:"암송 구절 (ESV)",
    followup:"후속 비판", followupAnswer:"올바른 답",
    testMe:"시험해 보세요!", next:"다음", reveal:"올바른 답 보기",
    recall:"답을 소리 내어 말한 뒤 공개하십시오.",
    all:"전체", byTheme:"주제별", bookmarked:"북마크", offFilter:"숨김",
    allQuestions:"모든 질문", settings:"설정", language:"언어",
    manage:"숨긴 질문", manageHint:"여기에는 숨긴 질문만 나옵니다. 다시 보이게 하면 오늘의 질문, 배우기, 시험에 돌아옵니다.",
    hide:"숨기기", unhide:"다시 보이기", show:"보이기", hidden:"숨김", expand:"눌러서 전체 답 보기",
    resetHidden:"숨긴 질문 초기화", resetBookmarks:"북마크 초기화",
    confirmResetHidden:"숨긴 질문을 모두 다시 보이게 하겠습니까?",
    confirmResetBookmarks:"북마크를 모두 지우겠습니까?",
    confirm:"예, 초기화", cancel:"취소", close:"닫기",
    questions:"개 질문", enabledOf:"개 켜짐",
    noBookmarks:"아직 별표한 질문이 없습니다. 질문 옆 ☆를 눌러 북마크하십시오.",
    noOff:"숨긴 질문이 없습니다.",
    allOff:"모든 질문이 숨겨져 있습니다. 설정에서 일부를 다시 보이게 하십시오.",
    topicEmpty:"이 주제에 켜진 질문이 없습니다. 설정에서 일부를 다시 보이게 하십시오.",
    searchPh:"질문을 입력하거나 핵심어, 논증, 구절을 검색...",
    searchHint:"가장 좋은 답이 먼저 나옵니다. 이렇게 말하십시오가 먼저 보입니다. 결과를 눌러 펼치십시오. ☆는 북마크입니다. 질문을 건너뛰려 할 때만 숨기기를 누르십시오.",
    noMatches:"아직 가까운 답이 없습니다. 가장 가까운 주제:",
    allThemes:"모든 주제", step:"단계", of:"/", tapNext:"다음 단계를 보려면 이 상자를 누르십시오",
    back:"뒤로", restart:"처음부터", do:"할 일", say:"말할 것", avoid:"피할 것", verse:"구절",
    liveIt:"삶으로 실천하십시오. 기도하고, 속히 회개하고, 정직하게 일하고, 이웃을 사랑하고, 약한 자를 보호하며, 온유와 존중으로 대답할 준비를 하십시오.",
    dailyTitle:"오늘의 질문", dailyHint:"하루에 한 질문, 켜진 모든 질문이 나올 때까지 반복 없이 무작위로 나옵니다.",
    bestMatch:"가장 좋은 일치", otherMatches:"다른 가까운 답",
    offline:"iPhone 오프라인: Safari 공유 → 홈 화면에 추가, 온라인으로 한 번 연 뒤 오프라인으로 사용하십시오.",
    starOn:"북마크됨", starOff:"이 질문 북마크",
    purposeTitle:"지침", purposeDismiss:"오늘의 질문으로 가기",
    easierRead:"읽기 쉽게", textSize:"글자 크기", colorTheme:"색상",
    lineSpacing:"줄 간격", normal:"보통", large:"크게", extraLarge:"아주 크게",
    warm:"따뜻하게", highContrast:"고대비", dark:"어둡게",
    compact:"촘촘하게", relaxed:"넓게" }
};

let lang = load("apologetics-lang-v1", "en") === "ko" ? "ko" : "en";
let bookmarks = load("apologetics-bookmarks-v1", migrateBookmarks());
let off = load("apologetics-off-v1", {});
let mode = "daily";
let settingsOpen = false;
let purposeOpen = true;
let readPrefs = { size:"normal", theme:"warm", spacing:"normal", ...load("apologetics-read-v1", {}) };
let confirmReset = null; // null | hidden | bookmarks
let learnTopic = "All";
let current = nextAnswer(enabledAnswers(all, off)) || all[0];
let revealed = false;
let sheetFilter = "all";       // all | theme:<topic> | bookmarked | off
let sheetQuery = "";
let testType = "all";           // all | theme | bookmarked
let testTheme = CONTENT.themes[0];
let guideStep = 0;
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
const isOff = q => !!off[q.id];

function applyReadPrefs() {
  document.documentElement.dataset.textSize = readPrefs.size;
  document.documentElement.dataset.readTheme = readPrefs.theme;
  document.documentElement.dataset.lineSpacing = readPrefs.spacing;
}
function renderPurpose() {
  const overlay = document.querySelector("#purposeOverlay");
  overlay.hidden = !purposeOpen;
  if (!purposeOpen) { overlay.innerHTML = ""; return; }
  const g = guidelineFor(lang);
  overlay.innerHTML = `<div class="overlayBackdrop" data-purpose-dismiss>
    <section class="purposeCard" role="dialog" aria-modal="true" aria-label="${esc(t().purposeTitle)}">
      <h2>${esc(t().purposeTitle)}</h2><p class="purposeText">${esc(g.purpose)}</p>
      <button id="purposeDismiss" class="primary">${esc(t().purposeDismiss)}</button>
    </section></div>`;
  overlay.querySelector("[data-purpose-dismiss]").onclick = dismissPurpose;
}
function dismissPurpose() {
  purposeOpen = false; mode = "daily"; revealed = false; render();
}
function chrome() {
  applyReadPrefs();
  document.documentElement.lang = lang;
  document.querySelector("#appTitle").textContent = t().title;
  document.querySelector("#appSub").textContent = t().sub;
  document.querySelector("#offlineHint").textContent = t().offline;
  const sb = document.querySelector("#settingsBtn");
  sb.textContent = "⚙ " + t().settings;
  sb.setAttribute("aria-label", t().settings);
  sb.setAttribute("aria-expanded", settingsOpen ? "true" : "false");
  renderPurpose();
  renderSettings();
  document.querySelectorAll(".tabs button").forEach(b => {
    b.textContent = t()[b.dataset.mode];
    b.classList.toggle("active", b.dataset.mode === mode);
    b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false");
  });
}
document.querySelector("#settingsBtn").onclick = () => {
  settingsOpen = !settingsOpen; confirmReset = null; render();
};
function readOption(group, value, label) {
  const active = readPrefs[group] === value;
  return `<button data-read-${group}="${value}" class="${active ? "active" : ""}" aria-pressed="${active}">${label}</button>`;
}
function closeSettings() { settingsOpen = false; confirmReset = null; render(); }
function renderSettings() {
  const panel = document.querySelector("#settingsPanel");
  panel.hidden = !settingsOpen;
  if (!settingsOpen) { panel.innerHTML = ""; return; }
  const hiddenQuestions = all.filter(q => isOff(q));
  const groups = hiddenQuestions.length ? CONTENT.themes.map(th => {
    const rows = hiddenQuestions.filter(q => q.theme === th).map(q => {
      const v = L(q);
      return `<div class="manageRow"><span>${esc(v.topic)}</span>
        <button data-unhide="${esc(q.id)}"
          aria-label="${t().unhide}: ${esc(v.topic)}">${t().unhide}</button></div>`;
    }).join("");
    return rows ? `<h3 class="manageTheme">${esc(themeLabel(th, lang))}</h3>${rows}` : "";
  }).join("") : `<p class="hint">${t().noOff}</p>`;
  const confirmBox = confirmReset ? `<div class="confirmBox" role="alertdialog"
      aria-label="${confirmReset === "hidden" ? t().confirmResetHidden : t().confirmResetBookmarks}">
      <p>${confirmReset === "hidden" ? t().confirmResetHidden : t().confirmResetBookmarks}</p>
      <div class="actions"><button id="confirmResetBtn" class="primary">${t().confirm}</button>
      <button id="cancelResetBtn">${t().cancel}</button></div></div>` : "";
  panel.innerHTML = `<div class="overlayBackdrop" data-settings-backdrop>
    <section class="settingsCard" role="dialog" aria-modal="true" aria-label="${esc(t().settings)}">
    <div class="settingsHead"><h2>${t().settings}</h2>
      <button id="settingsClose" aria-label="${esc(t().close)}">×</button></div>
    <div class="settingsScroll">
    <div class="manageRow"><span>${t().language}</span>
      <button id="langToggle" aria-label="${lang === "en" ? "Switch to Korean" : "Switch to English"}">${lang === "en" ? "한국어" : "English"}</button></div>
    <h3 class="manageTheme">${t().easierRead}</h3>
    <div class="readGroup"><span>${t().textSize}</span><div class="chips">
      ${readOption("size", "normal", t().normal)}${readOption("size", "large", t().large)}${readOption("size", "extra-large", t().extraLarge)}</div></div>
    <div class="readGroup"><span>${t().colorTheme}</span><div class="chips">
      ${readOption("theme", "warm", t().warm)}${readOption("theme", "high-contrast", t().highContrast)}${readOption("theme", "dark", t().dark)}</div></div>
    <div class="readGroup"><span>${t().lineSpacing}</span><div class="chips">
      ${readOption("spacing", "compact", t().compact)}${readOption("spacing", "normal", t().normal)}${readOption("spacing", "relaxed", t().relaxed)}</div></div>
    <h3 class="manageTheme">${t().manage}</h3><p class="hint">${t().manageHint}</p>
    ${groups}
    <div class="actions"><button id="resetHidden">${t().resetHidden}</button>
    <button id="resetBookmarks">${t().resetBookmarks}</button></div>
    ${confirmBox}
    </div></section></div>`;
  panel.querySelector("[data-settings-backdrop]").onclick = e => {
    if (e.target === e.currentTarget) closeSettings();
  };
  panel.querySelector("#settingsClose").onclick = closeSettings;
  panel.querySelector("#langToggle").onclick = () => {
    lang = lang === "en" ? "ko" : "en";
    save("apologetics-lang-v1", lang); render();
  };
  for (const group of ["size", "theme", "spacing"]) {
    panel.querySelectorAll(`[data-read-${group}]`).forEach(b => b.onclick = () => {
      readPrefs[group] = b.dataset["read" + group[0].toUpperCase() + group.slice(1)];
      save("apologetics-read-v1", readPrefs); render();
    });
  }
  panel.querySelectorAll("[data-unhide]").forEach(b => b.onclick = () => {
    delete off[b.dataset.unhide];
    save("apologetics-off-v1", off);
    render();
  });
  panel.querySelector("#resetHidden").onclick = () => { confirmReset = "hidden"; render(); };
  panel.querySelector("#resetBookmarks").onclick = () => { confirmReset = "bookmarks"; render(); };
  const cb = panel.querySelector("#confirmResetBtn");
  if (cb) cb.onclick = () => {
    if (confirmReset === "hidden") { off = {}; save("apologetics-off-v1", off); }
    if (confirmReset === "bookmarks") { bookmarks = {}; save("apologetics-bookmarks-v1", bookmarks); }
    confirmReset = null; render();
  };
  const xb = panel.querySelector("#cancelResetBtn");
  if (xb) xb.onclick = () => { confirmReset = null; render(); };
}
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (purposeOpen) dismissPurpose();
  else if (settingsOpen) closeSettings();
});
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  mode = b.dataset.mode; revealed = false; render();
});

function box(kind, label, inner) {
  return `<section class="box box-${kind}"><h3>${label}</h3>${inner}</section>`;
}
function starBtn(q) {
  return `<button class="star" data-star="${esc(q.id)}" aria-pressed="${starred(q)}" aria-label="${starred(q) ? t().starOn : t().starOff}" title="${starred(q) ? t().starOn : t().starOff}">${starred(q) ? "★" : "☆"}</button>`;
}
function hideBtn(q) {
  const hid = isOff(q), v = L(q);
  return `<button class="hideBtn" data-hide-question="${esc(q.id)}" aria-pressed="${hid}"
    aria-label="${hid ? t().unhide : t().hide}: ${esc(v.topic)}">${hid ? t().unhide : t().hide}</button>`;
}
function questionBox(q, term = "") {
  const v = L(q);
  return box("question", t().question,
    `<p class="metaRow"><span class="meta">${esc(v.themeLabel)}</span>${hideBtn(q)}</p>
     <p class="question">${starBtn(q)} “${mark(v.question, term)}”</p>`);
}
function sayBox(q, term = "") {
  return box("say", t().sayIt,
    `<div class="sayBubble"><ol>${L(q).sayIt.map(line => `<li>${mark(line, term)}</li>`).join("")}</ol></div>`);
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
  return correctBox(q, term) + whyBox(q, term) + sayBox(q, term) +
    verseBox(q, term) + followupBox(q, term);
}
function actions() {
  return `<div class="actions"><button id="testMe">${t().testMe}</button><button id="next" class="primary">${t().next}</button></div>`;
}
function bindStars(root = document) {
  root.querySelectorAll("[data-star]").forEach(b => b.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.star;
    if (bookmarks[id]) delete bookmarks[id]; else bookmarks[id] = true;
    save("apologetics-bookmarks-v1", bookmarks); render();
  });
}
function bindHide(root = document) {
  root.querySelectorAll("[data-hide-question]").forEach(b => b.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.hideQuestion;
    if (off[id]) delete off[id]; else off[id] = true;
    save("apologetics-off-v1", off);
    if (off[current.id]) {
      const poolNow = enabledAnswers(all, off);
      if (poolNow.length) current = nextAnswer(poolNow);
      revealed = false;
    }
    render();
  });
}
function learnPool() {
  const enabled = enabledAnswers(all, off);
  return learnTopic === "All" ? enabled : enabled.filter(q => q.theme === learnTopic);
}
function bindActions(list) {
  const testMe = document.querySelector("#testMe");
  if (testMe) testMe.onclick = () => {
    mode = "test"; testType = "all";
    revealed = false; render(); window.scrollTo(0, 0);
  };
  const next = document.querySelector("#next");
  if (next) next.onclick = () => {
    const p = list && list.length ? list : enabledAnswers(all, off);
    if (p.length) current = nextAnswer(p, current && current.id);
    revealed = false; render(); window.scrollTo(0, 0);
  };
}
function emptyBox(msg) { return box("question", t().question, `<p>${msg}</p>`); }

function render() {
  chrome();
  if (mode === "cheatsheet") return renderSheet();
  if (mode === "guideline") return renderGuideline();
  if (mode === "daily") return renderDaily();
  if (mode === "test") return renderTest();
  return renderLearn();
}

function renderLearn() {
  const counts = topicCounts(all, off);
  const totalEnabled = enabledAnswers(all, off).length;
  const cards = [{ theme: "All", label: t().allQuestions,
      enabled: totalEnabled, total: all.length },
    ...counts.map(c => ({ ...c, label: themeLabel(c.theme, lang) }))]
    .map(c => `<button class="topicCard${learnTopic === c.theme ? " active" : ""}"
        data-learn-topic="${esc(c.theme)}" aria-pressed="${learnTopic === c.theme}">
        <strong>${esc(c.label)}</strong>
        <span class="count">${c.enabled}/${c.total}</span>
      </button>`).join("");
  const p = learnPool();
  let body = `<div class="topicGrid">${cards}</div>`;
  if (!enabledAnswers(all, off).length) body += emptyBox(t().allOff);
  else if (!p.length) body += emptyBox(t().topicEmpty);
  else {
    if (!p.includes(current)) current = nextAnswer(p);
    body += questionBox(current) + fullBoxes(current) + actions();
  }
  app.innerHTML = body;
  document.querySelectorAll("[data-learn-topic]").forEach(b => b.onclick = () => {
    learnTopic = b.dataset.learnTopic;
    const poolNow = learnPool();
    if (poolNow.length) current = nextAnswer(poolNow, current && current.id);
    revealed = false; render();
  });
  bindStars(); bindHide(); bindActions(p);
}

function renderDaily() {
  const q = dailyAnswer(all, new Date(), off);
  if (!q) { app.innerHTML = emptyBox(t().allOff); return; }
  current = q;
  let body = questionBox(q) + `<p class="hint">${t().recall}</p>`;
  if (!revealed) {
    body += `<div class="actions"><button id="reveal" class="primary">${t().reveal}</button></div>`;
  } else {
    body += correctBox(q) + whyBox(q) + sayBox(q) + verseBox(q) + followupBox(q);
  }
  app.innerHTML = body;
  bindStars(); bindHide();
  const reveal = document.querySelector("#reveal");
  if (reveal) reveal.onclick = () => { revealed = true; render(); };
}

function renderTest() {
  const enabled = enabledAnswers(all, off);
  const counts = topicCounts(all, off);
  const types = [["all", `${t().all} (${enabled.length})`], ["theme", t().byTheme],
    ["bookmarked", `${t().bookmarked} (${enabled.filter(q => bookmarks[q.id]).length})`]];
  let head = `<div class="chips" role="tablist" aria-label="Test type">${types.map(([id, label]) =>
    `<button data-test-type="${id}" class="${id === testType ? "active" : ""}" aria-pressed="${id === testType}">${label}</button>`).join("")}</div>`;
  if (testType === "theme") {
    head += `<div class="chips" role="tablist" aria-label="Topic">${CONTENT.themes.map(th =>
      `<button data-test-theme="${esc(th)}" class="${th === testTheme ? "active" : ""}" aria-pressed="${th === testTheme}">${esc(themeLabel(th, lang))} (${counts.find(c => c.theme === th).enabled})</button>`).join("")}</div>`;
  }
  const p = testPoolFor(testType, testTheme, all, bookmarks, off);
  if (!p.length) {
    const msg = !enabledAnswers(all, off).length ? t().allOff
      : testType === "bookmarked" ? t().noBookmarks : t().topicEmpty;
    app.innerHTML = head + emptyBox(msg);
    bindTestChips(); return;
  }
  if (!p.includes(current)) current = nextAnswer(p);
  const q = current;
  let body = head + questionBox(q) + `<p class="hint">${t().recall}</p>`;
  if (!revealed) {
    body += `<div class="actions"><button id="reveal" class="primary">${t().reveal}</button></div>`;
  } else {
    body += correctBox(q) + whyBox(q) + sayBox(q) + followupBox(q) + verseBox(q);
  }
  app.innerHTML = body + actions();
  bindTestChips(); bindStars(); bindHide(); bindActions(p);
  const reveal = document.querySelector("#reveal");
  if (reveal) reveal.onclick = () => { revealed = true; render(); };
}
function bindTestChips() {
  document.querySelectorAll("[data-test-type]").forEach(b => b.onclick = () => {
    testType = b.dataset.testType; revealed = false;
    const p = testPoolFor(testType, testTheme, all, bookmarks, off);
    if (p.length) current = nextAnswer(p, current && current.id);
    render();
  });
  document.querySelectorAll("[data-test-theme]").forEach(b => b.onclick = () => {
    testTheme = b.dataset.testTheme; revealed = false;
    const p = testPoolFor(testType, testTheme, all, bookmarks, off);
    if (p.length) current = nextAnswer(p, current && current.id);
    render();
  });
}

function renderSheet() {
  const counts = topicCounts(all, off);
  const filters = [["all", `${t().all} (${all.length})`],
    ...CONTENT.themes.map(th => ["theme:" + th,
      `${themeLabel(th, lang)} (${counts.find(c => c.theme === th).total})`]),
    ["bookmarked", "★ " + t().bookmarked], ["off", t().offFilter]];
  app.innerHTML =
    `<input type="search" id="search" aria-label="${esc(t().searchPh)}" placeholder="${esc(t().searchPh)}" value="${esc(sheetQuery)}">
     <p class="hint">${t().searchHint}</p>
     <div class="chips" role="tablist" aria-label="Filter">${filters.map(([id, label]) =>
       `<button data-sheet-filter="${id}" class="${id === sheetFilter ? "active" : ""}" aria-pressed="${id === sheetFilter}">${label}</button>`).join("")}</div>
     <div id="sheet"></div>`;
  document.querySelectorAll("[data-sheet-filter]").forEach(b => b.onclick = () => {
    sheetFilter = b.dataset.sheetFilter; renderSheet();
  });
  const draw = () => {
    sheetQuery = document.querySelector("#search").value.trim();
    let base = all;
    if (sheetFilter.startsWith("theme:")) base = all.filter(q => q.theme === sheetFilter.slice(6));
    if (sheetFilter === "bookmarked") base = all.filter(q => bookmarks[q.id]);
    if (sheetFilter === "off") base = all.filter(q => off[q.id]);
    let results, ranked = null;
    if (sheetQuery) {
      ranked = askAnswers(base, sheetQuery);
      results = ranked.map(r => r.q);
      if (!results.length) results = searchAnswers(base, sheetQuery);
    } else results = base;
    const sheet = document.querySelector("#sheet");
    if (!results.length) {
      const msg = sheetFilter === "bookmarked" && !sheetQuery ? t().noBookmarks
        : sheetFilter === "off" && !sheetQuery ? t().noOff
        : `${t().noMatches} ${closestTopics(all, sheetQuery).map(th => themeLabel(th, lang)).join(" • ")}`;
      sheet.innerHTML = `<p>${esc(msg)}</p>`;
      return;
    }
    sheet.innerHTML = results.map((q, i) => {
      const v = L(q);
      const head = sheetQuery && i === 0 ? `<h2 class="askHead">${t().bestMatch}</h2>`
        : sheetQuery && i === 1 ? `<h2 class="askHead">${t().otherMatches}</h2>` : "";
      return head + `<details class="result${isOff(q) ? " isOff" : ""}"${sheetQuery && i === 0 ? " open" : ""}>
       <summary>${starBtn(q)}<strong>${mark(v.topic, sheetQuery)}</strong> • ${esc(v.themeLabel)}${isOff(q) ? " • " + t().hidden : ""} ${hideBtn(q)}<br>
       <span class="questionSmall">“${mark(v.question, sheetQuery)}”</span>
       <span class="sayBubble sheetSay"><strong>${t().sayIt}:</strong> ${v.sayIt.map(line => mark(line, sheetQuery)).join(" ")}</span>
       <span class="expandHint">${t().expand}</span></summary>
       ${questionBox(q, sheetQuery)}${correctBox(q, sheetQuery)}${whyBox(q, sheetQuery)}${verseBox(q, sheetQuery)}${followupBox(q, sheetQuery)}</details>`;
    }).join("");
    bindStars(sheet); bindHide(sheet);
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

render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
