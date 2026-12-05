#!/bin/bash
# Runs the check script before Claude stops, only when code files changed.
[ "$(jq -r '.stop_hook_active // false')" = true ] && exit 0
changed=$(git status --porcelain | awk '{print $NF}' | grep -vE '^docs/|\.md$')
[ -z "$changed" ] && exit 0
if ! out=$(npm run check 2>&1); then
  echo "npm run check fails. Fix the cause, never by editing a locked test. If you are stopping to ask the user, say so and stop." >&2
  echo "$out" | tail -20 >&2
  exit 2
fi
exit 0
