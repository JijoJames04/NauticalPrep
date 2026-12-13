# tests

## What this folder is
Bun tests.

## How it is made
| File | What it covers |
|---|---|
| `scoring.test.ts` | Marking basis, negative marking, section and topic totals. |
| `analysis.test.ts` | The improvement report and its advice. |
| `geo.test.ts` | Distances, courses, great circle, map window. |
| `content.test.ts` | The Markdown parsers, validation rules, the answer-leak guard, interview and route checks, README exclusion. |

## What to check
- `bun test` passes with 0 failures before any change is called done.
- Add a test with every new rule or fix; a bug fix starts with a test that fails.
- Content tests read the real content, so a content error can fail a test.
