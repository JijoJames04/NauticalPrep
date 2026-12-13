# public/data/sets

## What this folder is
One JSON file per published mock: `<mock-id>.<hash>.json`. It holds the stem and the four options of every question, plus any picture and route; the browser fetches it to run the exam.

## How it is made
Generated from `content/mocks/` and `content/questions/` by `bun run content:build`. The build deletes the old `.json` files here first, so a removed mock disappears.

## What to check
- **No answer and no solution** may appear here. `tests/content.test.ts` checks this (the leak guard); run `bun test` after any change to the build.
- A route question has a `map` path pointing into `public/data/maps/`.
- Never edit by hand.
