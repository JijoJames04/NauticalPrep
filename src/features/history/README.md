# src/features/history

## What this folder is
The attempt history.

## How it is made
`history.ts` saves a result and a small history entry in browser storage (if storage is full the oldest full results are dropped, the entries stay). `HistoryList.vue` lists attempts with marks and links back to the review.

## What to check
- Works with storage blocked (in-memory fallback from `shared/lib/storage.ts`).
- Deleting an attempt removes both the entry and the result.
