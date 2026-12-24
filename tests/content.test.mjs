
import test from "node:test"; import assert from "node:assert/strict";
import { CONTENT } from "../js/content.js"; import { cells, cellById } from "../js/engine.js";
test("12 questions x 6 approaches = 72 cells",()=>{assert.equal(CONTENT.questions.length,12);assert.equal(CONTENT.approaches.length,6);assert.equal(cells().length,72);});
test("every cell complete",()=>{for(const c of cells()){assert.ok(c.answer.one);assert.equal(c.answer.blocks.length,3);assert.ok(c.question.verses.length>=2);assert.ok(c.question.say&&c.question.avoid&&c.question.followup);}});
test("cell lookup",()=>{assert.equal(cellById("evil:internal").approach.name,"Internal critique");});
