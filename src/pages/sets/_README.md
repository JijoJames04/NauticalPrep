# src/pages/sets

> This file is named `_README.md` (not `README.md`) on purpose: Astro turns every Markdown file in `src/pages/` into a public web page, but ignores names that start with an underscore.

## What this folder is
The mock details page.

## How it is made
`[id].astro` generates one page per mock from `src/generated/catalog.json` at build time and shows the pattern, marking and the start panel.

## What to check
- Every published mock has a page.
- The shown marking basis matches the exam file in `content/exams/`.
