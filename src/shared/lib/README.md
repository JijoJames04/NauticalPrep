# src/shared/lib

## What this folder is
Small shared helpers.

## How it is made
- `storage.ts` wraps `localStorage` so every read and write is safe: if storage is blocked or full it falls back to memory and the app keeps working.
- `format.ts` provides pure display formatters (`formatMarks`, `formatCompany`) shared across pages and Vue islands.

## What to check
- Every call is wrapped in try and catch.
- Key names are prefixed (`np.`) so they cannot clash with other sites on the same origin.
