# src/pages/api

> This file is named `_README.md` (not `README.md`) on purpose: Astro turns every Markdown file in `src/pages/` into a public web page, but ignores names that start with an underscore.

## What this folder is
Server routes. Only `submit.ts` exists.

## How it is made
`submit.ts` is not prerendered: it runs in the Worker, validates the request with `SubmitRequestSchema`, scores the answers with the shared scoring code and the private content in `@generated/server-content`, and returns the result with solutions.

## What to check
- Rejects malformed requests with a clear error.
- Never returns keys for a set that was not submitted.
- Scoring result equals the scoring done in `tests/scoring.test.ts` for the same input.
