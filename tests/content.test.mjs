
import test from "node:test"; import assert from "node:assert/strict";
import { CONTENT } from "../js/content.js"; import { cells, cellById } from "../js/engine.js";
test("12 questions x 6 approaches = 72 cells",()=>{assert.equal(CONTENT.questions.length,12);assert.equal(CONTENT.approaches.length,6);assert.equal(cells().length,72);});
test("every cell complete",()=>{for(const c of cells()){assert.ok(c.answer.one);assert.equal(c.answer.blocks.length,3);assert.ok(c.question.verses.length>=2);assert.ok(c.question.say&&c.question.avoid&&c.question.followup);}});
test("cell lookup",()=>{assert.equal(cellById("evil:internal").approach.name,"Internal critique");});
test("cheatsheet themes cover all questions",()=>{assert.deepEqual(CONTENT.themes,["God & evil","Bible & evidence","Doctrine","Ethics & church"]);for(const q of CONTENT.questions)assert.ok(CONTENT.themes.includes(q.theme),q.id);for(const t of CONTENT.themes)assert.ok(CONTENT.questions.some(q=>q.theme===t),t);});
test("every cell brief + explanation + followup critique/answer, no duplicate briefs",()=>{const cs=cells();assert.equal(new Set(cs.map(c=>c.answer.one)).size,72);assert.equal(new Set(cs.flatMap(c=>c.answer.blocks)).size,216);for(const c of cs){assert.ok(c.answer.one.length>20);assert.ok(c.answer.explanation.length>120,c.id);assert.ok(c.answer.followupCritique.length>20,c.id);assert.ok(c.answer.followupAnswer.length>80,c.id);}});
