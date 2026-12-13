# src/shared/types

## What this folder is
The single source of truth for data shapes.

## How it is made
`schemas.ts` holds the Zod schemas for exams, mocks, questions (including figures and routes), interview items, public sets, solutions and the submit request. `server.ts` is the type of the private content the Worker needs. Both the website and `scripts/content/` import them.

## What to check
- A schema change is made here once, then `content/templates/`, `AUTHORING.md` and the tests are updated.
- Public types must never include `answer`, `solution` or other private fields.
- `bun run typecheck` and `bun test` pass.
