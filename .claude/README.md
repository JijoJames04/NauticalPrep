# .claude

## What this folder is
Claude Code files for this project. Two kinds of entries live here: the project skill (`skills/karpathy-guidelines/`) and files that the Claude Code environment placed here (`launcher-settings.json`, `stop-hook-git-check.sh`, `user-prompt-submit-reply-reminder.py`, `skills/session-start-hook/`, `remote/`).

## How it is made
The Karpathy guidelines skill was copied from the upstream repository (see `skills/README.md`). The environment files are created by the tooling that runs the session and are not part of the website.

## What to check
- The website builds and runs without anything in this folder; do not move website code here.
- Do not edit the environment-provided files by hand; they belong to the tooling.
- If the project `CLAUDE.md` and the skill ever disagree, `CLAUDE.md` wins because it also holds the project rules.
