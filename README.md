# Apologetics Trainer

Learn / Test / Cheatsheet / Guideline / Ask for Reformed apologetics practice.
One hard question -> one general holistic correct answer (always 2 sentences).
Heart of the tool: tough question -> Reformed answer -> why it is right ->
follow-up critique -> correct answer. Repeat until the language is natural.
Simple language, short sentences, substance kept. No scores.
EN / 한국어 toggle with full Korean content; verse references stay in English.

- Learn: boxed Question, Correct response, Why bullets, Say it like this,
  Key moves used, Memory verses (ESV), Follow-up critique.
- Test: three types (All, By theme, Bookmarked). Say the answer out loud,
  reveal Correct + Why, then follow-up and verses automatically.
- Cheatsheet: keyword/argument search, collapsed expandable results.
- Guideline: one clickable workflow box, 5 steps. Click to move to next step.
- Ask: type a question, narrow by theme or keyword, open the best matching
  answer and references. Offline keyword matching, no internet or AI needed.
- ☆ next to a question bookmarks it. Actions are only Try again / Next.

Themes: God, evil, suffering / Bible, science, evidence / Jesus and doctrine /
Ethics and church. 12 questions for now; add a question in `js/content.js`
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
