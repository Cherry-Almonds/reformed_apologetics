import { CONTENT } from "./content.js";
import { answers, localize, guidelineFor, themeLabel, topicCounts,
  enabledAnswers, searchAnswers, askAnswers, closestTopics,
  nextAnswer, weightedNextAnswer, testPoolFor, advanceDailyState, sanitizeState,
  DIALOGUES, dialogueMessages, randomDialogueTone,
  localDateKey, shouldShowPurpose, escapeHtml as esc,
  highlightText as mark } from "./engine.js";

const all = answers();
const UI = {
  en: { title:"Apologetics Trainer", sub:"Reformed • ESV • gentleness and respect • v1.1.1",
    learn:"Learn", test:"Test", daily:"Daily", dialogue:"Dialogue", cheatsheet:"Cheatsheet", guideline:"Guideline",
    question:"Question", context:"Context",
    sayIt:"Say it like this", verses:"Scripture",
    followup:"Answer follow-up",
    testMe:"Test me!", next:"Next", reveal:"Reveal answer",
    recall:"Say your answer out loud, then reveal.",
    all:"All", byTheme:"By theme", bookmarked:"Bookmarked", offFilter:"Hidden",
    allQuestions:"All Questions", settings:"Settings", language:"Language",
    manage:"Hidden questions", manageHint:"Only hidden questions are listed here. Unhide one to bring it back to Daily, Learn, and Test.",
    hide:"Hide", unhide:"Unhide", hidden:"Hidden", expand:"Tap to expand for the full answer",
    resetHidden:"Reset hidden questions", resetBookmarks:"Reset bookmarks",
    confirmResetHidden:"Show all hidden questions again?",
    confirmResetBookmarks:"Remove all bookmarks?",
    confirm:"Yes, reset", cancel:"Cancel", close:"Close",
    noBookmarks:"No starred questions yet. Tap ☆ next to a question to bookmark it.",
    noOff:"No questions are hidden.",
    allOff:"All questions are hidden. Show some again in Settings.",
    topicEmpty:"No enabled questions in this topic. Show some again in Settings.",
    searchPh:"Ask a question, or search keywords, arguments, verses...",
    searchHint:"Best answer first. Say it like this comes first. Tap a result to expand. ☆ bookmarks. Use Hide only when you mean to skip a question.",
    noMatches:"No close answer yet. Closest topics:", step:"Step", of:"of", back:"Back", restart:"Start again",
    bestMatch:"Best match", otherMatches:"Other close answers",
    offline:"iPhone offline: Safari Share → Add to Home Screen, open once online, then use offline.",
    starOn:"Bookmarked", starOff:"Bookmark this question",
    purposeTitle:"Guideline", purposeDismiss:"Go to Daily.",
    easierRead:"Easier Read", textSize:"Text size", colorTheme:"Color",
    lineSpacing:"Line spacing", normal:"Normal", large:"Large", extraLarge:"Extra large",
    warm:"Warm", highContrast:"High contrast", dark:"Dark",
    compact:"Compact", relaxed:"Relaxed",
    popup:"Guideline popup", popupDaily:"Once a day", popupEvery:"Every launch", popupOff:"Off",
    hostile:"Hostile", apologist:"Apologist", replay:"Replay", nextDialogue:"Next dialogue",
    tapSkip:"Tap the chat to show all.", tones:{curious:"Curious",hostile:"Hostile",academic:"Academic",emotional:"Emotional"} },
  ko: { title:"변증학 훈련", sub:"개혁주의 • ESV • 온유와 존중 • v1.1.1",
    learn:"배우기", test:"시험", daily:"오늘의 질문", dialogue:"대화", cheatsheet:"요약표", guideline:"지침",
    question:"질문", context:"맥락",
    sayIt:"이렇게 말하십시오", verses:"성경",
    followup:"후속 질문에 답하기",
    testMe:"시험해 보세요!", next:"다음", reveal:"답 보기",
    recall:"답을 소리 내어 말한 뒤 공개하십시오.",
    all:"전체", byTheme:"주제별", bookmarked:"북마크", offFilter:"숨김",
    allQuestions:"모든 질문", settings:"설정", language:"언어",
    manage:"숨긴 질문", manageHint:"여기에는 숨긴 질문만 나옵니다. 다시 보이게 하면 오늘의 질문, 배우기, 시험에 돌아옵니다.",
    hide:"숨기기", unhide:"다시 보이기", hidden:"숨김", expand:"눌러서 전체 답 보기",
    resetHidden:"숨긴 질문 초기화", resetBookmarks:"북마크 초기화",
    confirmResetHidden:"숨긴 질문을 모두 다시 보이게 하겠습니까?",
    confirmResetBookmarks:"북마크를 모두 지우겠습니까?",
    confirm:"예, 초기화", cancel:"취소", close:"닫기",
    noBookmarks:"아직 별표한 질문이 없습니다. 질문 옆 ☆를 눌러 북마크하십시오.",
    noOff:"숨긴 질문이 없습니다.",
    allOff:"모든 질문이 숨겨져 있습니다. 설정에서 일부를 다시 보이게 하십시오.",
    topicEmpty:"이 주제에 켜진 질문이 없습니다. 설정에서 일부를 다시 보이게 하십시오.",
    searchPh:"질문을 입력하거나 핵심어, 논증, 구절을 검색...",
    searchHint:"가장 좋은 답이 먼저 나옵니다. 이렇게 말하십시오가 먼저 보입니다. 결과를 눌러 펼치십시오. ☆는 북마크입니다. 질문을 건너뛰려 할 때만 숨기기를 누르십시오.",
    noMatches:"아직 가까운 답이 없습니다. 가장 가까운 주제:", step:"단계", of:"/", back:"뒤로", restart:"처음부터",
    bestMatch:"가장 좋은 일치", otherMatches:"다른 가까운 답",
    offline:"iPhone 오프라인: Safari 공유 → 홈 화면에 추가, 온라인으로 한 번 연 뒤 오프라인으로 사용하십시오.",
    starOn:"북마크됨", starOff:"이 질문 북마크",
    purposeTitle:"지침", purposeDismiss:"오늘의 질문으로 가기",
    easierRead:"읽기 쉽게", textSize:"글자 크기", colorTheme:"색상",
    lineSpacing:"줄 간격", normal:"보통", large:"크게", extraLarge:"아주 크게",
    warm:"따뜻하게", highContrast:"고대비", dark:"어둡게",
    compact:"촘촘하게", relaxed:"넓게",
    popup:"지침 팝업", popupDaily:"하루에 한 번", popupEvery:"열 때마다", popupOff:"끄기",
    hostile:"반대자", apologist:"변증자", replay:"다시 보기", nextDialogue:"다음 대화",
    tapSkip:"대화를 눌러 모두 보기.", tones:{curious:"궁금함",hostile:"적대적",academic:"학문적",emotional:"감정적"} }
};

const STATE_KEY = "apologetics-state-v2";
const validIds = all.map(q => q.id);
function loadJson(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
function initialState() {
  const saved = loadJson(STATE_KEY);
  if (saved) return sanitizeState(saved, validIds);
  // Migrate v0.9 and older single-purpose keys once, then persist as v2.
  const legacyLocal = loadJson("apologetics-local-v1") || {};
  return sanitizeState({
    lang: loadJson("apologetics-lang-v1"),
    bookmarks: loadJson("apologetics-bookmarks-v1") || legacyLocal.bookmarks,
    off: loadJson("apologetics-off-v1"),
    readPrefs: loadJson("apologetics-read-v1")
  }, validIds);
}
let state = initialState();
let lang = state.lang;
let bookmarks = state.bookmarks;
let off = state.off;
let mode = "daily";
let settingsOpen = false;
let purposeOpen = shouldShowPurpose(state.purposeLastShown, new Date(), state.readPrefs.popup);
if (purposeOpen) state.purposeLastShown = localDateKey();
let readPrefs = state.readPrefs;
let confirmReset = null; // null | hidden | bookmarks
let learnTopic = "All";
let current = nextAnswer(enabledAnswers(all, off)) || all[0];
let revealed = false;
let sheetFilter = "all";       // all | theme:<topic> | bookmarked | off
let sheetQuery = "";
let sheetOpen = new Set();
let testType = "all";           // all | theme | bookmarked
let testTheme = CONTENT.themes[0];
let guideStep = 0;
let dialogueIndex = 0;
let dialogueTone = randomDialogueTone();
let dialogueStep = 0;       // messages shown
let dialogueTyping = false;
let dialogueTimer = null;
let dialogueRun = 0;
let dialogueStartedFor = null;
let dialogueLastAnimated = 0;
let dialogueTypingAnimatedFor = -1;
let purposeRenderedFor = null;
let settingsWasOpen = false;
let focusAfterRender = null;
function persist() {
  state = { ...state, version: 2, lang, bookmarks, off, readPrefs };
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch { /* private mode / quota: keep running in memory */ }
}
persist();
const app = document.querySelector("#app");
const t = () => UI[lang];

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
  if (!purposeOpen) { overlay.innerHTML = ""; purposeRenderedFor = null; return; }
  if (purposeRenderedFor === lang) return; // do not rebuild / steal focus
  purposeRenderedFor = lang;
  const g = guidelineFor(lang);
  const liveAt = g.purpose.search(/Live it:|삶으로 실천하십시오\./);
  const mainText = liveAt > 0 ? g.purpose.slice(0, liveAt).trim() : g.purpose;
  const liveText = liveAt > 0 ? g.purpose.slice(liveAt).trim() : "";
  const firstEnd = mainText.indexOf(". ") + 1;
  const headline = firstEnd > 1 ? mainText.slice(0, firstEnd) : mainText;
  const rest = firstEnd > 1 ? mainText.slice(firstEnd).trim() : "";
  overlay.innerHTML = `<div class="overlayBackdrop" data-purpose-dismiss>
    <section class="purposeCard" role="dialog" aria-modal="true" aria-label="${esc(t().purposeTitle)}">
      <h2>${esc(t().purposeTitle)}</h2>
      <p class="purposeHeadline">${esc(headline)}</p>
      ${rest ? `<p class="purposeText">${esc(rest)}</p>` : ""}
      ${liveText ? `<p class="purposeLive">${esc(liveText)}</p>` : ""}
      <button id="purposeDismiss" class="primary">${esc(t().purposeDismiss)}</button>
    </section></div>`;
  overlay.querySelector("[data-purpose-dismiss]").onclick = dismissPurpose;
  overlay.querySelector("#purposeDismiss").focus();
}
function dismissPurpose() {
  purposeOpen = false; mode = "daily"; revealed = false;
  focusAfterRender = '[data-mode="daily"]';
  render();
}
function chrome() {
  document.body.classList.toggle("modal-open", purposeOpen || settingsOpen);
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
function closeSettings() {
  settingsOpen = false; confirmReset = null;
  focusAfterRender = "#settingsBtn";
  render();
}
function renderSettings() {
  const panel = document.querySelector("#settingsPanel");
  const wasOpen = settingsWasOpen;
  settingsWasOpen = settingsOpen;
  const oldScroll = panel.querySelector(".settingsScroll")?.scrollTop || 0;
  const activeKey = wasOpen && settingsOpen ? elementKey(document.activeElement) : null;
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
    <div class="readGroup"><span>${t().popup}</span><div class="chips">
      ${readOption("popup", "daily", t().popupDaily)}${readOption("popup", "every", t().popupEvery)}${readOption("popup", "off", t().popupOff)}</div></div>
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
    persist(); render();
  };
  for (const group of ["size", "theme", "spacing", "popup"]) {
    panel.querySelectorAll(`[data-read-${group}]`).forEach(b => b.onclick = () => {
      readPrefs[group] = b.dataset["read" + group[0].toUpperCase() + group.slice(1)];
      persist(); render();
    });
  }
  panel.querySelectorAll("[data-unhide]").forEach(b => b.onclick = () => {
    delete off[b.dataset.unhide];
    persist();
    render();
  });
  panel.querySelector("#resetHidden").onclick = () => { confirmReset = "hidden"; render(); };
  panel.querySelector("#resetBookmarks").onclick = () => { confirmReset = "bookmarks"; render(); };
  const cb = panel.querySelector("#confirmResetBtn");
  if (cb) cb.onclick = () => {
    if (confirmReset === "hidden") { off = {}; persist(); }
    if (confirmReset === "bookmarks") { bookmarks = {}; persist(); }
    confirmReset = null; render();
  };
  const xb = panel.querySelector("#cancelResetBtn");
  if (xb) xb.onclick = () => { confirmReset = null; render(); };
  const scroller = panel.querySelector(".settingsScroll");
  if (scroller) scroller.scrollTop = oldScroll;
  if (!wasOpen) panel.querySelector("#settingsClose")?.focus();
  else if (activeKey) (panel.querySelector(activeKey) || panel.querySelector("#settingsClose"))?.focus();
}
function elementKey(el) {
  if (!el || el === document.body) return null;
  if (el.id) return "#" + CSS.escape(el.id);
  for (const [name, value] of Object.entries(el.dataset || {})) {
    const attr = "data-" + name.replace(/[A-Z]/g, c => "-" + c.toLowerCase());
    return `[${attr}="${CSS.escape(value)}"]`;
  }
  return null;
}
document.addEventListener("keydown", e => {
  const overlay = purposeOpen ? document.querySelector("#purposeOverlay")
    : settingsOpen ? document.querySelector("#settingsPanel") : null;
  if (e.key === "Escape") {
    if (purposeOpen) dismissPurpose();
    else if (settingsOpen) closeSettings();
    return;
  }
  if (e.key !== "Tab" || !overlay) return;
  const focusables = [...overlay.querySelectorAll(
    'button:not([disabled]), input, [href], [tabindex]:not([tabindex="-1"])')]
    .filter(el => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0], last = focusables[focusables.length - 1];
  if (!overlay.contains(document.activeElement)) {
    e.preventDefault(); (e.shiftKey ? last : first).focus();
  } else if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus();
  }
});
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  mode = b.dataset.mode; revealed = false;
  if (mode !== "dialogue") pauseDialogue();
  render();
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
function sayBoxText(text, term = "") {
  return box("say", t().sayIt,
    `<div class="sayBubble"><p class="sayText">${mark(text, term)}</p></div>`);
}
function contextBoxItems(items, term = "") {
  return box("context", t().context,
    `<ul>${items.map(p => `<li>${mark(p, term)}</li>`).join("")}</ul>`);
}
function verseBoxItems(verses, term = "") {
  return box("verses", t().verses,
    `<ul>${verses.map(v => `<li><strong>${mark(v.ref, term)}</strong> — “${mark(v.phrase, term)}”</li>`).join("")}</ul>`);
}
function followupBoxText(critique, answer, term = "") {
  return box("followup", t().followup,
    `<p class="critique">“${mark(critique, term)}”</p><p>${mark(answer, term)}</p>`);
}
// One shared card renderer for questions and Guideline steps, in the
// settled order: Say it like this, Context, Answer follow-up, Scripture.
function cardBoxes(card, term = "") {
  return sayBoxText(card.sayIt, term) + contextBoxItems(card.context, term) +
    followupBoxText(card.followupCritique, card.followupAnswer, term) +
    verseBoxItems(card.verses, term);
}
function contextBox(q, term = "") { return contextBoxItems(L(q).context, term); }
function verseBox(q, term = "") { return verseBoxItems(L(q).verses, term); }
function followupBox(q, term = "") {
  const v = L(q);
  return followupBoxText(v.followupCritique, v.followupAnswer, term);
}
function fullBoxes(q, term = "") { return cardBoxes(L(q), term); }
function actions() {
  return `<div class="actions"><button id="testMe">${t().testMe}</button><button id="next" class="primary">${t().next}</button></div>`;
}
function bindStars(root = document) {
  root.querySelectorAll("[data-star]").forEach(b => b.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.star;
    if (bookmarks[id]) delete bookmarks[id]; else bookmarks[id] = true;
    persist(); render();
  });
}
function bindHide(root = document) {
  root.querySelectorAll("[data-hide-question]").forEach(b => b.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.hideQuestion;
    if (off[id]) delete off[id]; else { off[id] = true; revealed = false; }
    persist();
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
    if (p.length) current = mode === "test" && testType === "all"
      ? weightedNextAnswer(p, current && current.id)
      : nextAnswer(p, current && current.id);
    revealed = false; render(); window.scrollTo(0, 0);
  };
}
function emptyBox(msg) { return box("question", t().question, `<p>${msg}</p>`); }

function render() {
  const activeKey = purposeOpen || settingsOpen ? null
    : elementKey(document.activeElement);
  chrome();
  if (mode === "cheatsheet") renderSheet();
  else if (mode === "guideline") renderGuideline();
  else if (mode === "daily") renderDaily();
  else if (mode === "test") renderTest();
  else if (mode === "dialogue") renderDialogue();
  else renderLearn();
  const target = focusAfterRender || activeKey;
  focusAfterRender = null;
  if (target && !purposeOpen && !settingsOpen) {
    document.querySelector(target)?.focus({ preventScroll: true });
  }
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
  const result = advanceDailyState(state.daily, all, new Date(), off);
  if (JSON.stringify(result.state) !== JSON.stringify(state.daily)) {
    state.daily = result.state;
    persist();
  }
  const q = all.find(item => item.id === result.id) || null;
  if (!q) { app.innerHTML = emptyBox(t().allOff); return; }
  current = q;
  let body = questionBox(q) + `<p class="hint">${t().recall}</p>`;
  if (!revealed) {
    body += `<div class="actions"><button id="reveal" class="primary">${t().reveal}</button></div>`;
  } else {
    body += fullBoxes(q);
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
  if (!p.includes(current)) current = testType === "all" ? weightedNextAnswer(p) : nextAnswer(p);
  const q = current;
  let body = head + questionBox(q) + `<p class="hint">${t().recall}</p>`;
  if (!revealed) {
    body += `<div class="actions"><button id="reveal" class="primary">${t().reveal}</button></div>`;
  } else {
    body += fullBoxes(q);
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
    if (p.length) current = testType === "all"
      ? weightedNextAnswer(p, current && current.id)
      : nextAnswer(p, current && current.id);
    render();
  });
  document.querySelectorAll("[data-test-theme]").forEach(b => b.onclick = () => {
    testTheme = b.dataset.testTheme; revealed = false;
    const p = testPoolFor(testType, testTheme, all, bookmarks, off);
    if (p.length) current = nextAnswer(p, current && current.id);
    render();
  });
}

function stopDialogue() {
  dialogueRun += 1;
  if (dialogueTimer) clearTimeout(dialogueTimer);
  dialogueTimer = null; dialogueTyping = false; dialogueStartedFor = null;
}
function pauseDialogue() {
  // Keep place when leaving the tab; resume gently on return.
  dialogueRun += 1;
  if (dialogueTimer) clearTimeout(dialogueTimer);
  dialogueTimer = null; dialogueTyping = false; dialogueStartedFor = null;
}
function startDialogue() {
  stopDialogue();
  const run = dialogueRun;
  const key = `${dialogueIndex}:${dialogueTone}`;
  dialogueStartedFor = key;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { dialogueStep = 5; dialogueTyping = false; dialogueLastAnimated = 5; return; }
  const tick = () => {
    if (run !== dialogueRun || mode !== "dialogue") return;
    if (purposeOpen || settingsOpen) { dialogueTimer = setTimeout(tick, 400); return; }
    if (dialogueTyping) {
      dialogueTyping = false; dialogueStep += 1; render();
      if (dialogueStep < 5) dialogueTimer = setTimeout(tick, 1500);
    } else if (dialogueStep < 5) {
      dialogueTyping = true; render();
      dialogueTimer = setTimeout(tick, dialogueStep === 4 ? 1300 : 1750);
    }
  };
  dialogueTimer = setTimeout(tick, 700);
}
function renderDialogue() {
  const key = `${dialogueIndex}:${dialogueTone}`;
  if (dialogueStartedFor !== key) startDialogue();
  const { dialogue, messages } = dialogueMessages(dialogueIndex, dialogueTone, lang);
  const shown = messages.slice(0, dialogueStep);
  const typingWho = dialogueTyping && dialogueStep < messages.length
    ? messages[dialogueStep].who : null;
  const bubble = (m, i) => {
    const label = m.who === "scripture" ? t().verses
      : m.who === "apologist" ? t().apologist : t().hostile;
    const isNew = i === dialogueStep - 1 && dialogueLastAnimated < dialogueStep;
    return `<div class="chatRow ${m.who}${isNew ? " isNew" : ""}"><div class="chatBubble">
      <span class="chatName">${esc(label)}</span><p>${esc(m.text)}</p></div></div>`;
  };
  const typingIsNew = typingWho && dialogueTypingAnimatedFor !== dialogueStep;
  const typing = typingWho ? `<div class="chatRow ${typingWho}${typingIsNew ? " isNew" : ""}">
    <div class="chatBubble typingBubble" aria-label="Typing">
    <span class="typingDots"><i></i><i></i><i></i></span></div></div>` : "";
  app.innerHTML = `<section class="chatScreen" id="chatScreen" aria-live="polite">
    <div class="chatHead"><strong>${esc(dialogue.title)}</strong>
    <span>${esc(t().tones[dialogueTone])} • ${dialogueIndex + 1} ${t().of} ${DIALOGUES.length}</span></div>
    <p class="hint">${t().tapSkip}</p>
    ${shown.map(bubble).join("")}${typing}
    </section>
    <div class="actions">
      <button id="dialogueReplay">${t().replay}</button>
      <button id="dialogueTest">${t().testMe}</button>
      <button id="dialogueNext" class="primary">${t().nextDialogue}</button>
    </div>`;
  dialogueLastAnimated = Math.max(dialogueLastAnimated, dialogueStep);
  if (typingWho) dialogueTypingAnimatedFor = dialogueStep;
  document.querySelector("#chatScreen").onclick = () => {
    if (dialogueStep < 5 || dialogueTyping) {
      stopDialogue(); dialogueStep = 5; dialogueLastAnimated = 5;
      dialogueStartedFor = key; render();
    }
  };
  document.querySelector("#dialogueReplay").onclick = () => {
    dialogueTone = randomDialogueTone(Math.random, dialogueTone);
    dialogueStep = 0; dialogueLastAnimated = 0; dialogueTypingAnimatedFor = -1;
    dialogueStartedFor = null; render(); window.scrollTo(0, 0);
  };
  document.querySelector("#dialogueNext").onclick = () => {
    dialogueIndex = (dialogueIndex + 1) % DIALOGUES.length;
    dialogueTone = randomDialogueTone();
    dialogueStep = 0; dialogueLastAnimated = 0; dialogueTypingAnimatedFor = -1;
    dialogueStartedFor = null; render(); window.scrollTo(0, 0);
  };
  document.querySelector("#dialogueTest").onclick = () => {
    pauseDialogue();
    current = all.find(q => q.id === dialogue.questionId) || current;
    if (off[current.id]) { delete off[current.id]; persist(); }
    mode = "test"; testType = "all"; revealed = false;
    render(); window.scrollTo(0, 0);
  };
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
    sheetFilter = b.dataset.sheetFilter; render();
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
      return head + `<details class="result${isOff(q) ? " isOff" : ""}" data-result-id="${esc(q.id)}"${(sheetQuery && i === 0) || sheetOpen.has(q.id) ? " open" : ""}>
       <summary>${starBtn(q)}<strong>${mark(v.topic, sheetQuery)}</strong> • ${esc(v.themeLabel)}${isOff(q) ? " • " + t().hidden : ""} ${hideBtn(q)}<br>
       <span class="questionSmall">“${mark(v.question, sheetQuery)}”</span>
       <span class="sayBubble sheetSay"><strong>${t().sayIt}:</strong> ${mark(v.sayIt, sheetQuery)}</span>
       <span class="expandHint">${t().expand}</span></summary>
       ${contextBox(q, sheetQuery)}${followupBox(q, sheetQuery)}${verseBox(q, sheetQuery)}</details>`;
    }).join("");
    sheet.querySelectorAll("details.result").forEach(d => {
      d.ontoggle = () => {
        if (d.open) sheetOpen.add(d.dataset.resultId);
        else sheetOpen.delete(d.dataset.resultId);
      };
    });
    bindStars(sheet); bindHide(sheet);
  };
  document.querySelector("#search").oninput = draw;
  draw();
}

function renderGuideline() {
  const g = guidelineFor(lang);
  guideStep = Math.min(Math.max(guideStep, 0), g.steps.length - 1);
  const step = g.steps[guideStep];
  const last = guideStep === g.steps.length - 1;
  app.innerHTML =
    box("guideline", `${t().step} ${guideStep + 1} ${t().of} ${g.steps.length}`,
      `<p class="question">${esc(step.title)}</p>
       <p class="guideDots" aria-hidden="true">${g.steps.map((_, i) =>
         `<span class="dot${i === guideStep ? " on" : ""}"></span>`).join("")}</p>`) +
    cardBoxes(step) +
    `<div class="actions">
       <button id="guideBack" ${guideStep === 0 ? "disabled" : ""}>← ${t().back}</button>
       <button id="guideNext" class="primary">${last ? t().restart : t().next} →</button>
     </div>`;
  document.querySelector("#guideBack").onclick = () => {
    if (guideStep > 0) guideStep -= 1;
    render(); window.scrollTo(0, 0);
  };
  document.querySelector("#guideNext").onclick = () => {
    guideStep = last ? 0 : guideStep + 1;
    render(); window.scrollTo(0, 0);
  };
}

render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
