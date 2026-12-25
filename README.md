# Apologetics Trainer

Learn / Test / Cheatsheet / Guideline for Reformed apologetics practice.
One hard question -> one general holistic correct answer (always 2 sentences)
for most/all scenarios. Approaches are key moves inside the answer.
Sections are boxed: Question, Correct response, Why this is correct (bullets),
Say it like this, Key moves used, Memory verses (ESV), Follow-up critique.
Simple language, short sentences, substance kept. No scores.

Themes: God, evil, suffering / Bible, science, evidence / Jesus and doctrine /
Ethics and church. Cheatsheet searches keywords, arguments, verses, and moves;
results are collapsed and expandable with matched words highlighted.
Test by section (All, theme, Weak, Bookmarked): recall first, say it out loud,
click reveal for Correct response + Why bullets only, then Again / Hard / Got it
spaced repeat, with optional follow-up and verse drills.
Local highlights, notes, and edits save in this browser only as an overlay;
the original text is not changed. Export/import/reset in Menu.
Guideline is a clickable workflow: Listen, Clarify, No neutral ground,
Internal critique, Borrowed capital, Scripture authority, Evidence support,
Gospel pivot, Gentleness and respect.
Opponent packs are structured in Settings/content for later; general pack is active.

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

v0.3.0: retention. Defined themes, keyword search with expandable results,
2-sentence correct responses, test by section with trimmed reveal, spaced repeat,
local highlight/notes/edit overlay, bookmarks, copy, progress by theme,
Guideline workflow, opponent-pack structure.
