# content/questions/chemistry

## What this folder is
Chemistry: basic, physical, inorganic and organic chemistry.

## How it is made
Markdown files named after their source, each holding many questions with the shared format. Files here were written from supplied question papers, then verified and corrected one by one; each correction is recorded in the question's `source:` line and in `content/review-notes/`.

## What to check
- Formulas must be inside `\ce{...}`; a plain-text formula fails the check.
- `section` in each question matches this folder's subject.
- Run `bun run content:check` after any edit.

## See also
`content/questions/README.md`.
