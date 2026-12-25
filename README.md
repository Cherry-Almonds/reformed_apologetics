# Apologetics Trainer

Minimalist Learn / Test / Cheatsheet / Shared Principles for Reformed apologetics practice.
One hard question -> one general holistic correct answer for most/all scenarios.
Approaches are key moves inside the answer, not separate matrix answers.
Sections are boxed and labeled: Question, Correct response, Why this is correct,
Say it like this, Key moves used, Memory verses (ESV), Follow-up critique.
Simple language, short sentences, substance kept. No scores. Again / Got it repeats weak questions.
Test is click-to-reveal only: think or say your answer, then reveal and compare.
Shared Say/Avoid principles live in the Shared Principles section, not repeated per answer.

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

v0.2.0: holistic redesign. 12 questions, one general answer each, boxed sections,
click-reveal Test, cheatsheet theme tabs, Shared Principles separate section.
