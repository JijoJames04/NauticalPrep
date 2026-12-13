# content/questions/aptitude

## What this folder is
General Aptitude: number series, reasoning, arithmetic, data interpretation and the maritime and general knowledge questions that the IMU CET lists under General Aptitude.

## How it is made
Markdown files named after their source, each holding many questions with the shared format. Files here were written from supplied question papers, then verified and corrected one by one; each correction is recorded in the question's `source:` line and in `content/review-notes/`.

## What to check
- General knowledge items for company tests are filed under `general-knowledge/`; IMU CET GK items use this section.
- `section` in each question matches this folder's subject.
- Run `bun run content:check` after any edit.

## See also
`content/questions/README.md`.
