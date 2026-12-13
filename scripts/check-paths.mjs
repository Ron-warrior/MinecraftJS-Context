#!/usr/bin/env node
// Checks that every game path named in the guide exists in a game checkout.
// Usage: node scripts/check-paths.mjs <game-checkout>
// Paths are taken from backticked spans starting with a known top-level
// folder; {a,b} is expanded and spans containing * are skipped.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const game = process.argv[2];
if (!game) {
  console.error("usage: node scripts/check-paths.mjs <game-checkout>");
  process.exit(2);
}

const DOCS = ["SKILL.md", "GUIDE.md", "EXAMPLES.md"];
const ROOTS = /^(app|tests|tools|docs|examples|imports)\//;

function expand(path) {
  const m = /\{([^}]*)\}/.exec(path);
  if (!m) return [path];
  return m[1].split(",").flatMap((alt) =>
    expand(path.slice(0, m.index) + alt + path.slice(m.index + m[0].length)));
}

const named = new Map(); // path -> first doc naming it
for (const doc of DOCS) {
  const text = readFileSync(doc, "utf8");
  for (const [, span] of text.matchAll(/`([^`\s]+)`/g)) {
    if (!ROOTS.test(span) || span.includes("*")) continue;
    for (const p of expand(span.replace(/\/$/, ""))) if (!named.has(p)) named.set(p, doc);
  }
}

let missing = 0;
for (const [p, doc] of [...named].sort()) {
  const ok = existsSync(join(game, p));
  if (!ok) missing++;
  console.log(`${ok ? "ok     " : "MISSING"} ${p}  (${doc})`);
}
console.log(`\n${named.size - missing}/${named.size} named paths exist`);
process.exit(missing ? 1 : 0);
