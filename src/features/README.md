# src/features

## What this folder is
One folder per capability of the site.

## How it is made
| Folder | Capability |
|---|---|
| `exam-runner/` | The timed exam screen, palette, timer, autosave. |
| `scoring/` | Marking engine. |
| `analysis/` | Improvement report from a scored attempt. |
| `results/` | Result screen, finalising an attempt (server scoring call). |
| `solutions/` | Answer review with solutions and shortcuts. |
| `history/` | Saved attempts list. |
| `interview/` | Interview bank page. |
| `math/` | KaTeX rendering and question pictures. |
| `navigation/` | Route map and navigation maths. |
| `exam-library/` | Empty; the exam list is built in `pages/index.astro`. |

## What to check
A feature may import `@shared` and other features' public files, but not a page. Keep each feature self-contained: if two features need the same code, move it to `src/shared/`.

## See also
- A new feature gets its own folder and its own README.
- Pure logic gets a test in `tests/`.
