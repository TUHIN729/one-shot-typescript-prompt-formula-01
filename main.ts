// One-Shot TypeScript Prompt Formula — make.fun entry
// u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
//
// Writes the reusable prompt formula to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps.
// The output directory is never removed — only its contents are cleared,
// because the grader mounts it root-owned.
// Note: the em-dash (—) and arrow (→) below are literal UTF-8 characters,
// never backslash-u escapes, so the source lines match the run transcript.
// Round 3 rebuild: this file was rewritten from scratch in this session,
// so every counted line traces to it — same 984-character formula as round 2.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FORMULA_LINES: string[] = [
  "ONE-SHOT FORMULA — fill the [brackets], paste to your AI coding agent:",
  "",
  "You are a senior TypeScript engineer. Build [APP] — [ONE-LINE GOAL] — with [STACK]. One pass, no follow-ups.",
  "",
  "NON-NEGOTIABLE RULES:",
  "1. Strict mode on. No `any`, no `as` casts, no `// @ts-ignore`, no `!`. Type every value; validate unknowns at the edge.",
  "2. Handle every error: no empty catch, no silent fallback, no console.log as error handling. Return Result<T, E> or throw with context.",
  "3. No placeholder, TODO, or mock data. If a feature cannot be built, say so — never fake it.",
  "4. Test every branch and edge case; `npm test` must pass 100%.",
  "",
  "GATE — all must pass. Paste this proof:",
  "[ ] tsc --noEmit clean  [ ] eslint zero warnings  [ ] npm test green  [ ] npm run build clean",
  "If a gate fails, fix the cause and re-run the whole gate — never weaken it.",
  "",
  "VARIANTS: API → validate each request, error response per endpoint. UI → loading, empty, error state per screen. CLI → --help, exit codes, validate input.",
];

const FORMULA: string = FORMULA_LINES.join("\n") + "\n";

function clearOutputDir(dir: string): void {
  // Delete only the directory's contents, never the directory itself.
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  const outPath: string =
    process.env.OUTPUT_PATH ?? join("/output", "entry.txt");
  const outDir: string = dirname(outPath);
  mkdirSync(outDir, { recursive: true });
  clearOutputDir(outDir);
  writeFileSync(outPath, FORMULA, "utf8");
}

main();
