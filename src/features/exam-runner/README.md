# src/features/exam-runner

## What this folder is
The timed exam screen.

## How it is made
`ExamRunner.vue` composes `StartPanel`, `TimerBar`, `QuestionPane`, `QuestionPalette` and `SubmitDialog`. `useAttemptStore.ts` (Pinia) holds the current attempt; `attempt.ts` saves and restores it in browser storage so a refresh or tab sleep loses nothing. The timer is derived from an absolute end time.

## What to check
- Refresh mid-test: answers, flags, current question and remaining time come back.
- The timer cannot drift (it is recomputed from the end time) and auto-submits at zero.
- Keyboard: the palette and options work without a mouse; focus moves sensibly after submit.
- No answer data is ever present in this feature.
