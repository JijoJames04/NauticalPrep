# public/data

## What this folder is
Generated site data: `catalog.json` (the list of mocks shown on the home page) and the `sets/` and `maps/` folders.

## How it is made
Written by `bun run content:build` (see `scripts/content/lib/build.ts`). The catalog lists each published mock with its question count and content hash.

## What to check
- Never edit by hand; rebuild instead.
- `catalog.json` lists every published mock and no draft.
- File names carry a content hash, so a changed mock gets a new file name and browsers never use a stale copy.
