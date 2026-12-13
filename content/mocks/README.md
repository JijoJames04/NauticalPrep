# content/mocks

## What this folder is
One YAML file per mock test or practice set. A mock lists which questions go in each section, or describes a blueprint to pick them.

## How it is made
Each manifest has an id, the `exam` it is scored on, a `type` (paper, practice), a title and description, `status` (`published` or draft) and `sections`, each with explicit question ids. `partial: true` shortens the timer in proportion when a mock has fewer questions than the exam. `scripts/content/lib/resolve.ts` resolves blueprints with a fixed seed, so the same manifest always gives the same mock.

## What to check
- Every id in a mock exists, and every question belongs to the section it is listed under.
- The description says honestly what was changed or left out of the source.
- A mock must not contain answer keys or solutions; those come from the question files.
- After adding a mock, `bun run content:build` writes its JSON to `public/data/sets/`.

## See also
`content/exams/README.md`, `public/data/sets/README.md`.
