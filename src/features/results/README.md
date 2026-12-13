# src/features/results

## What this folder is
The result screen and the final step of an attempt.

## How it is made
`finalize.ts` sends the answers to `/api/submit`, receives the scored result and solutions, builds the improvement report and saves it. `ResultView.vue`, `SubjectTable.vue` and `ScoreBars.vue` (plain CSS bars) display it; `types.ts` defines the stored shapes.

## What to check
- Submitting twice does not duplicate history.
- Subject-wise marks add up to the total.
- If the server call fails the answers are kept and the student can retry.
