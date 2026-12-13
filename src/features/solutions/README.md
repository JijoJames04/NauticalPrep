# src/features/solutions

## What this folder is
The answer review.

## How it is made
`SolutionReview.vue` shows each question with the correct answer, the numbered solution with typeset equations, the shortcut, the common mistake and, when present, a solution picture and the route map with its leg table.

## What to check
- Equations render (KaTeX CSS is a static import).
- Route legs show course and distance only here, not during the test.
- Wrong and unattempted questions can be filtered.
