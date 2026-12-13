# karpathy-guidelines skill

## What this folder is
Four behavioural guidelines for writing code with an AI assistant: think before coding, simplicity first, surgical changes, goal-driven execution. They are derived from Andrej Karpathy's observations on common LLM coding mistakes.

## How it is made
`SKILL.md` is an unmodified copy of `skills/karpathy-guidelines/SKILL.md` from https://github.com/multica-ai/andrej-karpathy-skills (MIT licence, cloned on 2026-11-30). The same four principles are in the project root `CLAUDE.md`, merged with the NauticalPrep rules.

## What to check
- To update, clone the upstream repository into a scratch folder and compare `SKILL.md` with `diff`; do not edit this copy by hand.
- The guidelines favour caution over speed; for trivial changes use judgement.
- A change is working by the guidelines if the diff is small, every changed line traces to the request, and questions came before mistakes.
