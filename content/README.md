# content

## What this folder is
All exam content: the question bank, exam definitions, mock manifests, the interview bank, review notes and authoring templates. This is the only folder to edit when you add or correct content.

## How it is made
- You write Markdown and YAML here (see `AUTHORING.md`). `scripts/content/` reads everything, validates it with the Zod schemas in `src/shared/types/schemas.ts`, and writes the website data.
- `taxonomy.yaml` lists every allowed section, topic and subtopic; a question whose topic is not listed fails the check. A subtopic that contains a comma must be quoted in YAML.

## What to check
- `bun run content:check` before and after any edit: 0 errors.
- Rights: every question and interview item has `rights` set (`permission-granted`, `owned`); `unknown` is an error.
- Review status: `verified` or `corrected` items only; `needs-human` and `rejected` are errors.
- Run `bun run content:stats` to see counts per topic and unused questions; the counts are not repeated in READMEs so they never go stale.

## See also
`content/templates/` for starting files; `AUTHORING.md` for the full format.
