#!/usr/bin/env python3
"""UserPromptSubmit hook that adds a reply reminder to the turn as
additionalContext.

In a session that answers in a chat, plain assistant text never reaches the
chat: only a call to one of the session's reply tools does. The reminder
asks the model, on every turn, to answer with such a tool.

Delivering the reminder through a UserPromptSubmit hook, and not as text
added to the user's message, leaves it to Claude Code how the reminder is
shown to the model. This hook does not decide that.

The reminder's text comes from the environment variable that main() reads.
The hook is registered only when that variable is set, and it then fires on
every user turn, the first one included.

The reminder is for one model family (is_opus). The model that answers can
differ from the configured one, so the hook reads it from the transcript's
most recent main-loop assistant entry. It emits nothing for a model of another
family, and it emits the reminder when the model is not known.
"""

import json
import os
import sys


def is_opus(model):
    return "opus" in (model or "").lower()


def main():
    body = os.environ.get("CCR_OPUS_REMINDER_HOOK_BODY", "")
    if not body:
        # Not installed for this session (env var is the enable signal).
        sys.exit(0)

    raw = sys.stdin.read()
    try:
        payload = json.loads(raw) if raw.strip() else {}
    except json.JSONDecodeError:
        sys.exit(0)

    transcript_path = payload.get("transcript_path") or ""
    last_model = None
    try:
        with open(transcript_path, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                try:
                    entry = json.loads(line)
                except json.JSONDecodeError:
                    continue
                if entry.get("type") != "assistant" or entry.get("isSidechain"):
                    continue
                model = (entry.get("message") or {}).get("model")
                if model == "<synthetic>":
                    continue
                last_model = model
    except OSError:
        pass

    # On the first turn there is no assistant entry yet, so last_model is
    # None. The reminder is wanted on the first turn too, so emit when the
    # model is not known: the reminder does no harm on a model that it is
    # not meant for.
    if last_model is not None and not is_opus(last_model):
        sys.exit(0)

    json.dump(
        {
            "hookSpecificOutput": {
                "hookEventName": "UserPromptSubmit",
                "additionalContext": body,
            }
        },
        sys.stdout,
    )
    sys.exit(0)


if __name__ == "__main__":
    try:
        main()
    except Exception:
        # Never block the turn on a hook failure.
        sys.exit(0)
