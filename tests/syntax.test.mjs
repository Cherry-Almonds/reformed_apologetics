import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test("all js files parse with node --check", () => {
  const files = [
    ...fs.readdirSync(path.join(root, "js")).filter(f => f.endsWith(".js")).map(f => path.join("js", f)),
    "service-worker.js"
  ].sort();
  assert.ok(files.length >= 4, files.join(","));
  for (const file of files) {
    execFileSync(process.execPath, ["--check", path.join(root, file)], { stdio: "pipe" });
  }
});
