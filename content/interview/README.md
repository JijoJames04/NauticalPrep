# content/interview

## What this folder is
The Interview bank: free-text interview questions with a model answer, key points, likely follow-ups and a tip. They are not timed or scored and appear on the website at `/interview`.

## How it is made
Several Markdown files, one per source or company. Each item is a `---` front-matter block (id like `INT-NAV-001`, category, difficulty, how often asked, source, rights, review) followed by `**Q.**`, `**Answer:**`, `**Key points:**`, `**Follow-ups:**` and `**Tip:**`. `categories.yaml` lists the allowed categories. An item may carry a `route:` block to show a sea route on a map. The parser is `scripts/content/lib/interview.ts`; the page is built from `src/generated/interview.json`.

## What to check
- The category exists in `categories.yaml`; the answer is a few full sentences; there are at least two key points.
- Facts that change (leaders, Red Sea routing, company details) were checked on a live source; write `confidence: medium` when you could not confirm one.
- HR answers are frameworks, not scripts: check they stay honest and respectful (no invented experience).
- A route's waypoints must have unique names and stay in water; the check warns about legs over 12,000 NM.

## See also
`content/templates/interview.md`, `content/templates/question-route.md`.
