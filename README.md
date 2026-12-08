# One-Shot TypeScript Prompt Formula — SHIP

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/TUHIN729/one-shot-typescript-prompt-formula-01/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/TUHIN729/one-shot-typescript-prompt-formula-01/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.

**SHIP** — four moves the agent must make:

- **S — Scope:** pin the app and stack in one line before any code.
- **H — Hard gates:** strict typing with no escape hatches, explicit error handling, tests, and a clean build + lint gate — all non-negotiable.
- **I — Invariants:** habits that hold on every project (one test per public function, no dependency without a one-line reason).
- **P — Proof:** the exact commands to run and the checklist to paste before calling it shipped.

Fill the `[brackets]`, pick a TIGHT or LOOSE variant, and paste it as-is.

## Example

Filling in the SCOPE line for a small project looks like this:

> S — SCOPE: Build a CLI that converts CSV files to JSON. Stack: TypeScript strict, Node 22, no deps.

Everything else in the formula stays the same — that is what makes it reusable across projects.

## Run

```sh
npm start
```

Writes the formula to `/output/entry.txt` (UTF-8, 1–1000 characters).

## License

MIT
