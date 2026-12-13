# src/features/exam-library

## What this folder is
Empty. Reserved for a richer exam catalogue (filters by company and year).

## How it is made
Nothing is built here yet; the exam list is currently produced by `src/pages/index.astro` from `src/generated/catalog.json`.

## What to check
- If a catalogue component is added, move the list logic out of `index.astro` into this folder and add tests.
- Delete this folder if it is never used.
