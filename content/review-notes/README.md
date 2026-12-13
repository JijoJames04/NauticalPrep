# content/review-notes

## What this folder is
The audit trail. One note per supplied file (`file-NN.md`) says what was built, what was corrected and why, what was left out, and what is still missing. `*-verify.py` scripts recompute the numbers of a file independently.

## How it is made
Written by hand while each source file is processed. The verify scripts are plain Python and are run on demand; they are not part of the build or the checks.

## What to check
- A note exists for every source file; it lists corrections, exclusions and open items.
- When a question changes, update the note in the same change.
- Notes mark date-sensitive facts and the date they were checked.
- A verify script must still run (`python3 -I file.py`) and print no failed assertion.
