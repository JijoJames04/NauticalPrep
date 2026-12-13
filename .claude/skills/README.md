# .claude/skills

## What this folder is
Skills that Claude Code loads for this project. `karpathy-guidelines/` is the project skill; `session-start-hook/` is provided by the environment and only matters when a SessionStart hook is requested.

## How it is made
A skill is a folder with a `SKILL.md` whose front-matter has a name and a description; Claude Code lists the description and loads the rest when the task matches.

## What to check
- Each skill folder has a `SKILL.md` with `name` and `description` front-matter.
- Add new project skills here as their own folders; keep one purpose per skill.
