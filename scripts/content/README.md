# scripts/content

## What this folder is
The content command line.

## How it is made
- `check.ts` loads and validates everything and prints errors and warnings (`--strict` makes unreviewed content an error).
- `build.ts` runs the same checks, refuses to build on any error, then writes `public/data/` and `src/generated/` (add `--drafts` to include draft mocks).
- `stats.ts` prints counts per topic, difficulty and unused questions.
- `lib/` holds the parser, loader, validator, resolver and writers.

## What to check
- `bun run content:check` ends with `0 errors`.
- `bun run content:build` ends by listing every mock with its question count and hash.
- A new rule in `lib/validate.ts` needs a test in `tests/content.test.ts`.

## See also
`scripts/content/lib/README.md`.
