# src/shared

## What this folder is
Code used by more than one feature.

## How it is made
`layouts/` (page frame), `lib/` (safe browser storage), `types/` (Zod schemas and the server content type) and `ui/` (reserved for shared components).

## What to check
- Nothing here imports from `src/features/`.
- Types are defined once in `types/schemas.ts`; do not copy a shape elsewhere.
