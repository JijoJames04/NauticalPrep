# scripts/content/lib

## What this folder is
The modules behind the content commands.

## How it is made
| File | Job |
|---|---|
| `parse.ts` | Reads question Markdown (front-matter, options, answer, solution steps, shortcut, mistake). |
| `interview.ts` | Reads interview Markdown. |
| `load.ts` | Walks `content/`, loads taxonomy, exams, mocks, questions and interview items; skips every `README.md`. |
| `validate.ts` | All rules: schema, taxonomy, KaTeX, units, chemistry in `\ce{}`, figures exist, routes valid, review status, rights. |
| `resolve.ts` | Resolves mocks (and blueprints, with a seeded shuffle) to explicit question ids. |
| `maps.ts` | Clips coastline data to each route and writes the map files. |
| `build.ts` | Writes the public JSON, the catalog, the interview JSON and the private server content. |

## What to check
- `README.md` files are never read as content (a test enforces it).
- A change to `parse.ts` or `schemas.ts` must keep `content/templates/` and `AUTHORING.md` correct.
- The public JSON must still contain no answers after any change to `build.ts`.
- Build output is deterministic: the same content gives the same hashes.
