# content/templates

## What this folder is
Starting files for authors: a question, a picture question, a sea-route question and an interview item.

## How it is made
Copy a template into the right folder, change the front-matter and the text, then run `bun run content:check`. The templates are not content themselves; the loader never reads this folder as questions.

## What to check
- Keep a template in step with `scripts/content/lib/parse.ts` and `src/shared/types/schemas.ts`: if a field is added or removed there, change it here.
- Templates use placeholder ids that must not be copied unchanged.

## See also
`AUTHORING.md`.
