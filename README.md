# Apologetics Trainer

Learn / Test / Daily / Cheatsheet / Guideline for Reformed apologetics practice.
One hard question -> one general holistic correct answer (always 2 sentences).
Heart of the tool: tough question -> Reformed answer -> why it is right ->
follow-up critique -> correct answer. Repeat until the language is natural.
Simple language, short sentences, substance kept. No scores.
EN / 한국어 toggle with full Korean content; verse references stay in English.

- Learn: topic cards with descriptions and enabled/total counts, plus All
  Questions. Boxed Question, Correct response, Why bullets, Say it like
  this, Memory verses (ESV), Follow-up critique.
- Test: three types (All, By theme, Bookmarked). Say the answer out loud,
  reveal Correct + Why, then follow-up and verses automatically.
- Daily: one date-seeded randomized question a day, no repeats until every
  enabled question has appeared, then reshuffle. Answer and Scripture shown.
- Cheatsheet: Ask/Search merged. Type a question or keywords; best answer
  first, expandable results, synonyms and verse references, Korean terms.
  Filters: All, Bookmarked, Off.
- Guideline: one clickable workflow box, 5 steps. Click to move to next step.
- ☆ bookmarks. On/Off toggle skips a question in Learn, Test, and Daily;
  it stays searchable, dimmed, in Cheatsheet. Actions: Try again / Next.

Topics: Knowing God, Trusting the Bible, Jesus and Salvation, Christian
Life, Islam and Heresy. 26 questions; add a question in `js/content.js`
and the same id in `js/content-ko.js` to expand.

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
