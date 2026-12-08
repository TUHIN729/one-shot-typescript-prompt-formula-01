# One-Shot TypeScript Prompt Formula

[![Bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/TUHIN729/one-shot-typescript-prompt-formula-01/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/TUHIN729/one-shot-typescript-prompt-formula-01/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the make.fun bounty **One-Shot TypeScript Prompt Formula**
(`u-gabrieldo-one-shot-typescript-prompt-formula-7166b351`).

## What it does

`main.ts` writes a single reusable prompt formula to `/output/entry.txt` —
the text a developer pastes to an AI coding agent to ship a clean,
zero-bug TypeScript app in one pass.

The formula, **ONE-SHOT FORMULA**, sets the agent's role, names four
non-negotiable rules (strict mode with no escape hatches, explicit error
handling, no faked features, tests for every branch), a build/lint/test
gate the agent must pass and prove with a pasted checklist — re-running the
whole gate after any fix, never weakening it — and short API / UI / CLI
variants so the same formula adapts to any project via its `[APP]`,
`[ONE-LINE GOAL]`, and `[STACK]` placeholders.

## Run

Requires Node 22.18+ (runs as-is; no dependencies, no network):

```sh
node main.ts
```

It writes `/output/entry.txt` (UTF-8, 984 characters). Running it twice
produces byte-identical output: the formula is a fixed constant, with no
network, no randomness, and no timestamps anywhere in the program.

## License

MIT — see [LICENSE](LICENSE).
