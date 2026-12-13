# content/questions

## What this folder is
The question bank, split by subject into six folders: aptitude, chemistry, english, general-knowledge, maths, physics.

## How it is made
Each file holds many questions in the format described in `AUTHORING.md` (`**Q.**`, options A to D, `**Answer:**`, `**Solution:**`, `**Shortcut:**`, `**Mistake:**`). A file is named after its source (for example `sims-sample.md`), and question ids carry a short source prefix (for example `SIMS-Q01`, `FMPYQ-Q001`). The same Markdown is the source for the public JSON and for the private answer keys.

## What to check
- Ids are unique across all subject folders.
- Each question has four options, one correct answer, a solution of at least three steps for a numerical question, and a topic from `content/taxonomy.yaml`.
- Equations are typeset with `$...$` or `$$...$$`; chemical formulas use `\ce{...}`; units have a thin space.
- Do not move a question to another subject folder without changing its `section`.

## See also
`AUTHORING.md`, `content/templates/question.md`.
