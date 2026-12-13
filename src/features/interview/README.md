# src/features/interview

## What this folder is
The interview bank page.

## How it is made
`InterviewBank.vue` loads `src/generated/interview.json` (passed in by `pages/interview.astro`) and offers search, category chips, a company filter, a practice mode that hides answers and a Practised tick saved in the browser. An item with a route shows `RouteMap` under the answer.

## What to check
- Practice mode really hides the answer until asked.
- Filters combine (search, category, company).
- Math in answers renders.
- Usable on a phone: chips scroll sideways, no page overflow.
