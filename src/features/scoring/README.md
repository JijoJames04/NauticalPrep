# src/features/scoring

## What this folder is
The marking engine.

## How it is made
`scoring.ts` is pure TypeScript with no framework, database or network imports. It applies an exam's marking basis (marks per correct answer, negative marking, unattempted) to responses and returns totals, accuracy, and per-section and per-topic scores.

## What to check
- `tests/scoring.test.ts` passes; add a case for every new marking rule.
- Negative marking is a magnitude (0.25 means minus 0.25 marks).
- Rounding is consistent (`round`) so a score shown twice never differs.
