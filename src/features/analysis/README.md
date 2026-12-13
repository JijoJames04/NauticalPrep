# src/features/analysis

## What this folder is
The improvement report.

## How it is made
`analysis.ts` turns a scored attempt into ranked weak areas, strategy notes (for example never leave a question blank when there is no negative marking) and a 7-day plan. `ImprovementReport.vue` shows it.

## What to check
- `tests/analysis.test.ts` passes.
- Advice must follow the marking basis: do not tell a student to skip questions when there is no negative marking.
- A perfect or empty attempt still produces sensible text.
