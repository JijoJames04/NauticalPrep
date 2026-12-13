# Adding questions and mocks

1. Copy `content/templates/question.md` into `content/questions/<section>/<topic>.md`. One file may hold many questions.
2. Put numbers, units and equations inside `$...$` (inline) or `$$...$$` (display). Use `\,` between a number and its unit, `\times` for multiplication, `\ce{H2O}` for chemistry.
3. `bun run content:check` validates everything (taxonomy, KaTeX, duplicates, answer-letter balance, rights). `-- --strict` also fails on unreviewed questions; CI will switch to it once your questions are reviewed.
4. To add a mock, add a YAML manifest in `content/mocks/` listing question ids per section, or a `blueprint` to pick from the bank with a seeded shuffle.
5. Set `status: published` in the manifest when ready. Questions with `rights: unknown` or review status `needs-human`/`rejected` cannot be published.
6. Push to `main`. CI validates, tests, builds and deploys to Cloudflare Workers.

Exam patterns (marks, duration, sections) live in `content/exams/*.yaml`; update `verifiedOn` whenever you re-check the official notice.

## Interview questions, route maps and pictures

**Interview bank.** Interview-style questions (asked orally after the written test) are not timed mock questions. Put them in `content/interview/<name>.md`; categories live in `content/interview/categories.yaml`. See `content/templates/interview.md`. They appear on the `/interview` page with search, company filter, practice mode (answers hidden) and a "Practised" tick saved in the browser. An answer needs at least 40 characters and at least two key points.

**Sea-route questions.** Add a `route:` block to the question front-matter (see `content/templates/question-route.md`). Give 2 to 12 waypoints with `name`, `lat`, `lon` (decimal degrees, S and W negative) and optional `role` (`port`, `waypoint`, `hazard`), and a `mode` of `rhumb` or `great-circle`. The build clips Natural Earth coastlines to the route window and writes a small map file; the test shows the map without courses or distances, and the review shows the leg table (course, distance, great-circle comparison). The question text should mention the route or passage. Waypoint names must be unique and legs at least 1 NM.

**Picture questions.** Put the file under `public/img/` (SVG preferred, under 400 KB) and add `figure:` (shown in the test) and optionally `solutionFigure:` (shown in the review) with `src`, `alt` (12+ characters, describe the picture), `caption`, `width`, `height`. See `content/templates/question-figure.md`.

Interview items can also carry a `route:` block (same format as a question route, up to 30 waypoints, role `port`, `strait`, `waypoint` or `hazard`); the Interview page then shows the map and a leg table under the answer. On routes with more than 10 waypoints only ports, straits and hazards are labelled.
