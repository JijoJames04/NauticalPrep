<!-- Guidelines below are from https://github.com/multica-ai/andrej-karpathy-skills (MIT licence), unmodified. Project-specific rules follow at the end. -->

# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

# Project rules: NauticalPrep

These rules apply together with the guidelines above.

- **Where things live.** Questions, mocks, exams, interview answers and review notes are Markdown and YAML under `content/`; that is the only place to change exam content. `src/generated/` and `public/data/` are build output: never edit them by hand. `AUTHORING.md` explains the question format.
- **What "done" means.** `bun run content:check`, `bun test`, `bun run typecheck` and `bun run build` must all pass. Run them before saying a change is finished, and report any failure instead of hiding it.
- **Answer keys stay private.** The public question JSON must never contain answers or solutions; they are compiled into the Worker. The leak test in `tests/content.test.ts` guards this.
- **Verify content, not just format.** Recompute every number in code, check time-sensitive facts against a live source, and record corrections in `content/review-notes/`.
- **Every folder has a `README.md`** explaining how the folder is made and what to check. When you change what a folder does, update its README in the same change. Exceptions: in `src/pages/` it is named `_README.md`, because Astro publishes any Markdown file there as a page; in `.github/` it is `_README.md`, because GitHub would show `.github/README.md` instead of the root README. Generated folders keep their README because the build only deletes `.json` files.
- **Surgical by default.** Changes to question files should touch only the questions in scope. Mention problems you notice elsewhere instead of fixing them unasked.
