# NauticalPrep

## What this folder is
A mock-test website for the IMU CET and for the written tests of shipping-company DNS sponsorships (Diploma in Nautical Science). Each mock shows the correct answer, a step-by-step solution with typeset equations, a shortcut and the common mistake for every question, then subject-wise marks, areas to improve and an attempt history. There is also an Interview area (model answers, not timed) and route maps for sea-route questions.

## How it is made
- **Stack:** Bun (install, build and tests only), Astro 7 with the Cloudflare adapter 14, Vue 3 islands with Pinia, Tailwind v4, KaTeX for equations, Zod for the shared data shapes. It runs as a Cloudflare Worker with static assets; there is no database and no login.
- **Content is code.** Every question, exam, mock and interview answer is a Markdown or YAML file under `content/`. `bun run content:build` checks them and turns them into the files the site serves.
- **Two halves of every question.** The public question JSON (`public/data/sets/`) holds the stem and options only. The answer keys and solutions are compiled into the Worker (`src/generated/server-content.ts`), and `/api/submit` scores an attempt on the server and releases the solutions afterwards.
- **History stays in the browser.** Attempts and results are stored in `localStorage`; nothing about a student leaves the device.

| Folder | Purpose |
|---|---|
| `content/` | The only place exam content is edited (questions, exams, mocks, interview, review notes, templates). |
| `scripts/` | The content command line: check, build, stats, and the version guard. |
| `src/` | The website: pages, features, shared code, styles, generated data. |
| `public/` | Static files: question JSON and route maps (generated) and question images. |
| `tests/` | Bun tests for scoring, analysis, geometry and content rules. |
| `migrations/` | Reserved for a database; empty because none is used. |
| `.github/` | The CI workflow: verify every change, deploy `main`. |
| `.claude/` | Claude Code settings and skills for this project. |

## What to check
Run these before calling any change finished (this is the definition of done in `CLAUDE.md`):
1. `bun run content:check` shows 0 errors (warnings are advice, but read them).
2. `bun test` passes, including the answer-leak guard.
3. `bun run typecheck` and `bun run build` pass.
4. Never edit `src/generated/` or `public/data/` by hand; they are rewritten by `bun run content:build`.
5. Numbers in solutions were recomputed in code and time-sensitive facts were checked against a live source; corrections are recorded in `content/review-notes/`.
6. Marking schemes for several exams are placeholders. Confirm them on the company's or IMU's official notice before relying on them (see `content/exams/README.md`).
7. **Deployment.** `.github/workflows/ci.yml` runs checks 1 to 4 and the version guard on every push and pull request, and deploys to Cloudflare only from `main` after they pass. It needs a GitHub repository and the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; the setup steps are in `.github/workflows/README.md`. It has not run on GitHub yet.

## See also
- `CLAUDE.md` (working rules) and `AUTHORING.md` (how to write questions, mocks, interview items, route and picture questions).
- Every folder has its own `README.md`; start with `content/README.md` and `src/README.md`.
