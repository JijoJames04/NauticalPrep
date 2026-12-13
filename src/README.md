# src

## What this folder is
The website source: pages (routes), features (one folder per capability), shared code, styles and the generated data.

## How it is made
Astro renders pages; Vue components run in the browser as islands where interaction is needed (the exam runner, results, history, interview). The `@features`, `@shared` and `@generated` path aliases point into this folder. Only one server route exists: `pages/api/submit.ts`, which runs in the Worker.

## What to check
- `bun run typecheck` has 0 errors; `bun run build` passes.
- Pure logic (scoring, analysis, geometry) has no framework imports so the same code runs in tests, the Worker and the browser.
- Nothing in `src/` imports the answer keys except `pages/api/submit.ts`.
- Mobile first: check a new screen at about 390 px wide and at desktop width, with no horizontal scroll.

## See also
`src/pages/_README.md`, `src/features/README.md`.
