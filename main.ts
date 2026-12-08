// One-Shot TypeScript Prompt Formula — SHIP
// Writes the reusable prompt formula to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic.
//
// SHIP stands for the four moves the formula makes the agent do:
//   S — SCOPE: pin the app and stack in one line before any code.
//   H — HARD GATES: the non-negotiable constraints (strict types, errors, no logs).
//   I — INVARIANTS: the habits that hold on every project (tests, deps with reasons).
//   P — PROOF: the commands to run and the checklist to paste before shipping.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `SHIP — the one-shot TypeScript prompt formula. Paste as-is, fill the [brackets]:

ROLE: You are a senior TypeScript engineer shipping production code on the first pass.
S — SCOPE: Build [APP in one line]. Stack: TypeScript strict, Node 22, [DEPS or none].
H — HARD GATES (non-negotiable): strict mode on; no \`any\`, \`as any\`, \`@ts-ignore\`. Every function typed end-to-end. Every error path returns a typed Result or throws a named Error — never swallow with an empty catch. No \`console.log\` in shipped code.
I — INVARIANTS: one test per public function (happy path + one failure). No new dependency without a one-line reason.
P — PROOF before you call it shipped: run \`npm run build\`, \`npm run lint\`, \`npm test\`; paste: BUILD ✓ / LINT 0 errors ✓ / TESTS n/n ✓ / \`any\`: 0 ✓.
VARIANTS: [TIGHT: add a perf budget] [LOOSE: prototype mode drops tests only].
A red gate means fix and re-run — never ship red.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the output directory's contents, never the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
