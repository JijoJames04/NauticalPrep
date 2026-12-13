# public/img

## What this folder is
Pictures used by picture questions: `questions/` for pictures shown with a question, `solutions/` for pictures shown only in the answer review.

## How it is made
Hand-made files (SVG preferred) referenced from a question's `figure:` or `solutionFigure:` front-matter with `src`, `alt` text, optional caption, `width` and `height`.

## What to check
- The file path in the question is exactly `/img/...` and the file exists; the check fails otherwise.
- Every picture has meaningful alt text (12 characters or more).
- Pictures under about 400 KB; SVG over PNG.
- A picture must not show the answer unless it is in `solutions/`.

## See also
`AUTHORING.md`, `content/templates/question-figure.md`.
