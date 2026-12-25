# Apologetics Trainer

Daily / Learn / Test / Cheatsheet / Guideline for Reformed apologetics practice.
One hard question -> one general holistic correct answer (always 2 sentences).
Heart of the tool: tough question -> Reformed answer -> why it is right ->
follow-up critique -> correct answer. Repeat until the language is natural.
Simple language, short sentences, substance kept. No scores.
EN / 한국어 toggle with full Korean content; verse references stay in English.

- Daily (first tab): one date-seeded randomized question a day, no repeats
  until every enabled question has appeared, then reshuffle. Hidden answer,
  Reveal button like Test, star bookmark, no Next / Try again.
- Learn: topic cards with name and enabled/total count only, plus All
  Questions. Boxed Question, Correct response, Why bullets, Say it like
  this, Memory verses (ESV), Follow-up critique.
- Test: three types (All, By theme, Bookmarked) with enabled counts on
  every category. Say the answer out loud, reveal Correct + Why, then
  follow-up and verses automatically.
- Cheatsheet: Ask/Search merged. Type a question or keywords; best answer
  first, expandable results, synonyms and verse references, Korean terms.
  Filters: All, Bookmarked, Hidden.
- Guideline: one clickable workflow box, 5 steps. Click to move to next step.
- ☆ bookmarks next to the question. No On toggle next to questions.
- Settings (⚙): Korean toggle, Manage questions hide/show grouped by
  topic, reset hidden questions and reset bookmarks, each with a
  confirmation. Hidden questions are skipped in Daily, Learn, and Test;
  they stay searchable, dimmed, in Cheatsheet.
- Compact collected boxes, sticky Try again / Next actions, no wall of
  text. Mobile scrolling is minimized, not collapsible sections.

Topics: Knowing God, Trusting the Bible, Jesus and Salvation, Christian
Life, Islam and Heresy, Reformed Doctrine. 36 questions; add a question in
`js/content.js` and the same id in `js/content-ko.js` to expand.
Reformed Doctrine is core only, easily digestible without losing real
doctrine: faith/pistis, noticia/assensus/fiducia, sin, total depravity,
justification, sanctification/union, regeneration/repentance,
assurance/perseverance, covenant/election, law/gospel/means of grace,
sourced from Scripture and Westminster/Heidelberg/Belgic where accurate.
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
