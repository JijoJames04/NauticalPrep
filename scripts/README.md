# scripts

## What this folder is
Command-line tools. `check-versions.ts` guards the major versions of Astro (7), the Cloudflare adapter (14) and Wrangler (4); `content/` holds the content commands.

## How it is made
Run with Bun through the scripts in `package.json`: `content:check`, `content:build`, `content:stats`. They import the same Zod schemas as the website, so the checker and the site agree on what valid content is.

## What to check
- `bun run scripts/check-versions.ts` prints `ok`. It exists so that a surprise major upgrade of Astro or the adapter fails early; CI runs it first (`.github/workflows/ci.yml`).
- Scripts never write outside `public/data/`, `src/generated/` and (for the build) nothing else.

## See also
`scripts/content/README.md`.
