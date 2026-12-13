# src/features/math

## What this folder is
Equation rendering and question pictures.

## How it is made
`MathText.vue` renders text with `$...$` and `$$...$$` through KaTeX, loaded on first use (`katexLoader.ts`) so pages without math ship none of it; `macros.ts` holds the shared macros and the text splitter that the content validator also uses, so both agree. `QuestionFigure.vue` shows a picture with its caption.

## What to check
- A new macro is added in `macros.ts` only.
- `\ce{}` chemistry works (mhchem).
- A picture has fixed width and height so the layout does not jump.
