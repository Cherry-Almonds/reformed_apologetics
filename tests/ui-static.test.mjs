
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("PWA and relative paths",()=>{const h=read("index.html");assert.match(h,/apple-mobile-web-app-capable/);assert.match(h,/manifest\.webmanifest/);assert.doesNotMatch(h,/href="\//);assert.match(read("service-worker.js"),/apologetics-trainer-v1/);});
test("typed answer manual check, no scores",()=>{const m=read("js/main.js");assert.match(m,/not be auto-checked/);assert.doesNotMatch(m,/score/i);assert.match(read("index.html"),/Add to Home Screen/);});
