# src/pages

> This file is named `_README.md` (not `README.md`) on purpose: Astro turns every Markdown file in `src/pages/` into a public web page, but ignores names that start with an underscore.

## What this folder is
The routes of the site, one file per URL.

## How it is made
| File | URL | Purpose |
|---|---|---|
| `index.astro` | `/` | List of mocks by exam and company. |
| `sets/[id].astro` | `/sets/<mock>` | Mock details and start panel. |
| `attempt.astro` | `/attempt` | The exam screen (no site navigation). |
| `results.astro` | `/results` | Result and improvement report. |
| `history.astro` | `/history` | Attempt history. |
| `interview.astro` | `/interview` | Interview bank. |
| `api/submit.ts` | `/api/submit` | Server scoring (the only server route). |

## What to check
- Every page uses `BaseLayout`; the exam page passes the distraction-free option.
- Pages other than `api/submit` are built ahead of time (static).
- A new page is added to the table above and to the bottom navigation in `BaseLayout.astro`.
