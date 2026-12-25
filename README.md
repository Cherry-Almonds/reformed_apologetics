# Apologetics Trainer

Daily / Learn / Test / Cheatsheet / Dialogue / Guideline for Reformed apologetics practice.
One hard question -> one simple structure: Say it like this (2-3 short
sentences), Context (exactly 3 brief bullets), Answer follow-up, then
Scripture at the bottom with a brief excerpt from 2 verses.
Heart of the tool: tough question -> say it simply -> context -> follow-up
-> Scripture. Repeat until the language is natural.
Simple language, short sentences, substance kept. No scores.
EN / 한국어 toggle with full Korean content; verse references stay in English.

- Daily (first tab): one randomized question a day from a persisted queue,
  no repeats until every enabled question has appeared, then reshuffle.
  Hiding or adding a question does not reshuffle the cycle. Hidden answer,
  Reveal button like Test, star bookmark, no Next / Test me.
- Guideline purpose popup shows once per local day by default, then Go to Daily. Settings can set Every launch or Off.
- Learn: topic cards with name and enabled/total count only, plus All
  Questions. Boxed Question, Say it like this, Context, Answer follow-up,
  Scripture.
- Test: three types (All, By theme, Bookmarked) with enabled counts on
  every category. All is weighted: common objections often, advanced or
  specialized irregularly; topic/bookmarked stay direct. Say the answer
  out loud, then reveal Say it like this, Context, Answer follow-up, and
  Scripture.
- Dialogue: texting screen, 14 objections including Islam Trinity/shirk
  and Jesus only prophet. Opponent/Apologist x3 natural messages, then
  1 Scripture bubble = 7 shown. No tones or tone labels. Doctrine in
  plain speech: clarify, internal critique, borrowed capital, Scripture
  authority, gospel. Replay, Next dialogue, Test me. No tap-to-skip;
  Settings Dialogue animation On/Off, reduced motion respected.
  Full Korean every title/message/scripture phrase.
- Cheatsheet: Ask/Search merged. Type a question or keywords; best answer
  first. Each result shows a substantial Say it like this bubble first;
  expand for Context, Answer follow-up, and Scripture. Topic tabs plus
  Bookmarked and Hidden filters.
- Guideline: 5 steps in the same card style as Daily/Test/Learn: step title,
  Say it like this, Context (3 bullets), Answer follow-up, Scripture at the
  bottom, with Back/Next and dots.
- ☆ bookmarks next to the question. No On toggle next to questions.
- Settings (⚙) overlay: Korean toggle, Easier Read (Warm Paper / High contrast / Dark readable themes, text size, line spacing, popup frequency), and only the hidden
  questions listed for unhiding (empty state when none), plus reset
  unhide and reset bookmarks, each with a confirmation. Hide deliberately
  from a question or Cheatsheet result; there is no accidental On toggle.
  Hidden questions are skipped in Daily, Learn, and Test; they stay
  searchable, dimmed, in Cheatsheet.
- Compact collected boxes, sticky Test me! / Next actions, no wall of
  text. Mobile scrolling is minimized, not collapsible sections.

Topics: Knowing God, Trusting the Bible, Jesus and Salvation, Christian
Life, Islam and Heresy, Reformed Doctrine. 36 questions; add a question in
`js/content.js` and the same id in `js/content-ko.js` to expand.
Reformed Doctrine is core only, easily digestible without losing real
doctrine: faith/pistis, noticia/assensus/fiducia, sin, total depravity,
justification, sanctification/union, regeneration/repentance,
assurance/perseverance, covenant/election, law/gospel/means of grace,
doctrine stated in plain words rather than vague catechism labels.
Neo-Calvinist thinkers are deferred as too advanced for now.

## Run locally
Open `index.html`, or serve the folder with any static server.

## Check
```powershell
npm run check
```

## GitHub Pages (PowerShell)
```powershell
cd "$env:USERPROFILE\Downloads\apologetics-trainer"
git push
git push origin --tags
```
GitHub repo Settings -> Pages -> Deploy from branch -> `main` / root.

## iPhone offline
Open the Pages site in Safari once online, Share -> Add to Home Screen, open the installed app once online, then use offline.

## Patches
Work by git patches from the last tag. Bump the visible version and service-worker cache name each release.

v0.4.0: simple. Removed drills, copy, grading, progress, opponent packs, and
local notes/highlight/edit. Star bookmark, Try again / Next, automatic
follow-up, three test types, 5-step clickable Guideline box, Ask with offline
keyword logic flow, full Korean toggle.

v0.5.0: topics and daily. Clear topic names with descriptions and counts,
26 questions including Islam and Heresy, full Korean, Daily no-repeat
cycle, merged Ask/Cheatsheet search, bookmarks filter, manage On/Off,
Key Moves box removed.

v0.7.0: popup and readable. Startup Guideline purpose popup (no 5 steps),
click dismiss to Daily; Guideline tab remains. Cheatsheet topic tabs.
Settings is a dismissible overlay with Easier Read text size, color, and
line spacing, plus manage/reset. Evidence answer revised around the
"prove God scientifically" chain. Full Korean.

v0.6.0: settings and Reformed Doctrine. Daily first with reveal and star,
no Next/Try again; Settings gear with Korean toggle, grouped hide/show
manage, reset hidden/bookmarks with confirmation; no On toggle next to
questions; topic name and count only; test category counts; compact
sticky layout; 10 Reformed Doctrine core questions, full Korean, 36 total.

v0.8.0: say it, simple. Say it like this bubble on every question in Learn,
Daily and Test reveal, and Cheatsheet; Cheatsheet shows the substantial
Say-it bubble first and expands to the full answer. Startup popup button
is simply "Go to Daily." Settings lists hidden questions only for
unhiding; Hide is deliberate from the question/Cheatsheet. Try again is
now "Test me!", going to the Test tab with the same question. All 36
answers reviewed for plain short sentences without losing doctrine, and
Korean checked for natural complete translation.

v0.9.0: simple structure. Every question in English and Korean is Question
-> Say it like this -> Context (exactly 3 brief bullets) -> Answer
follow-up -> Scripture at the bottom (brief excerpt, 2 verses). Correct
response and Why duplication removed; vague catechism jargon replaced with
plain meaning without sacrificing doctrine. Sin uses the approved render
text. Cheatsheet shows Say it first and expands to Context, Answer
follow-up, and Scripture; Daily, Test, and Learn use the same order.

v1.0.0: daily popup and guideline. Purpose popup uses Alex's exact text,
shows once per local day, and dismisses with Go to Daily. Guideline steps
use the shared Say it like this / Context / Answer follow-up / Scripture
card renderer. Bug fixes: persisted Daily queue so hiding/adding does not
reshuffle, versioned localStorage state with migration and sanitizing,
modal focus trap/restore and scroll lock, search highlight HTML escaping,
expanded Cheatsheet results preserved across star/hide, dead CSS/UI code
removed, and service worker caches only successful same-origin responses.

v1.2.1: dialogue and readable themes. Popup polished into headline, main
text, and Live it box with exact words kept; Settings popup Once a day /
Every launch / Off. Warm Paper, High Contrast, and Dark themes use
research-based readable colors with body contrast above 7:1. New Dialogue
tab: 6 common objections as a texting screen, typing bubbles for both
sides replaced by plain everyday speech, randomized tone changing content,
Scripture ending, Replay/Next/Test me, full Korean. Test All weighted to
common objections, specialized irregular.

v1.2.1: Dialogue tab right of Cheatsheet; gentle slow typing/message
animation, only newest bubble animates so earlier bubbles do not flash;
leaving/returning keeps place; Test All switching weighted; Dialogue
Test me unhides its question if needed.

v1.2.1: Dialogue overhaul. 14 natural dialogues, Opponent not Hostile,
no tones/labels, 6 messages plus Scripture, Islam Trinity and Jesus,
animation toggle in Settings, no tap-to-skip, full Korean.

v1.2.1: mobile fit. Popup text scrolls inside card, Go to Daily always
visible, safe-area/dvh sizing, 44px touch targets, 16px search input,
landscape layout, manifest orientation any for home-screen web app.
Additional mobile/web testing plan: portrait/landscape, Safari and
installed app, Large/Extra-large text, Korean, keyboard search,
Dialogue animation on/off, offline reopen.
