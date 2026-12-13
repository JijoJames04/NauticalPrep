# src/generated

## What this folder is
Build output: `catalog.json` (mock list), `interview.json` (interview bank for the page) and `server-content.ts` (answer keys and solutions compiled into the Worker).

## How it is made
Written by `bun run content:build`. `server-content.ts` is imported only by `pages/api/submit.ts`; the browser never receives it.

## What to check
- **Never edit by hand and never commit a hand-edited copy.** Rebuild instead.
- `bun test` (leak guard) passes: the public JSON has no answers.
- If this folder is out of date the site shows old content; run `bun run content:build`.
