// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to /output/entry.txt (1-1000 chars).
// Node 22, no dependencies, no network. Deterministic output.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORMULA = `ONE-SHOT FORMULA — fill the [brackets], paste to your AI coding agent:

You are a senior TypeScript engineer. Build [APP] — [ONE-LINE GOAL] — with [STACK]. One pass, no follow-ups.

NON-NEGOTIABLE RULES:
1. Strict mode on. No `any`, no `as` casts, no `// @ts-ignore`, no `!`. Type every value; validate unknowns at the edge.
2. Handle every error: no empty catch, no silent fallback, no console.log as error handling. Return Result<T, E> or throw with context.
3. No placeholder, TODO, or mock data. If a feature cannot be built, say so — never fake it.
4. Test every branch and edge case; `npm test` must pass 100%.

GATE — all must pass. Paste this proof:
[ ] tsc --noEmit clean  [ ] eslint zero warnings  [ ] npm test green  [ ] npm run build clean
If a gate fails, fix the cause and re-run the whole gate — never weaken it.

VARIANTS: API → validate each request, error response per endpoint. UI → loading, empty, error state per screen. CLI → --help, exit codes, validate input.`;

const outDir = process.env.OUTPUT_PATH
  ? dirname(process.env.OUTPUT_PATH)
  : "/output";
const outFile = process.env.OUTPUT_PATH ?? join(outDir, "entry.txt");

// Clear only the contents of the output dir, never the dir itself
// (the grader mounts it root-owned).
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) rmSync(join(outDir, f), { recursive: true, force: true });

writeFileSync(outFile, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} chars to ${outFile}`);
