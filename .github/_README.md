# .github

> This file is named `_README.md` (not `README.md`) on purpose: GitHub shows `.github/README.md` as the repository front page in place of the root `README.md`.

## What this folder is
GitHub settings for the repository. Today it holds one thing: the CI workflow in `workflows/`.

## How it is made
Written by hand. GitHub reads every `.yml` file in `workflows/` and runs it on the events named in the file.

## What to check
- The workflow still runs the same five checks as a local "done" (see `workflows/README.md`).
- Anything you add here is not published with the website; only `public/` and the build are.
