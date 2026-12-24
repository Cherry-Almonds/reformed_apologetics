# Apologetics Trainer

Minimalist Learn / Test / Cheatsheet matrix for Reformed apologetics practice.
Question x approach -> correct language, memory verses (ESV references), say/avoid, follow-up.
No scores. Typed answers are not auto-checked; reveal and compare manually.
Test format toggle is in Menu Settings: multiple choice, build blocks, or type your own.
Again / Got it repeats weak cells.

## Run locally
Open `index.html`, or serve the folder with any static server.

## Check
```powershell
npm run check
```

## GitHub Pages (PowerShell)
Create an empty GitHub repo named `apologetics-trainer`, then:
```powershell
cd "$env:USERPROFILE\Downloads\apologetics-trainer"
git remote add origin https://github.com/YOUR-USERNAME/apologetics-trainer.git
git push -u origin main
git push origin --tags
```
Then GitHub repo Settings -> Pages -> Deploy from branch -> `main` / root.

## iPhone offline
Open the Pages site in Safari once online, Share -> Add to Home Screen, open the installed app once online, then use offline.

## Patches
After this scaffold, work by git patches from the last tag. Bump the visible version and service-worker cache name each release.


v0.1.1: cheatsheet theme tabs (God & evil, Bible & evidence, Doctrine, Ethics & church); every cell has a brief correct response, substantial why-correct explanation, memory verses, say/avoid, and a potential follow-up critique with its correct answer.
