#!/bin/bash
# Denies edits to files in the Locked tests list of docs/test-plan.md.
file=$(jq -r '.tool_input.file_path // .tool_input.notebook_path // empty')
[ -z "$file" ] && exit 0
# Use the worktree the file is in: implementers edit in their own worktrees.
root=$(git -C "$(dirname "$file")" rev-parse --show-toplevel 2>/dev/null) || exit 0
rel=${file#"$root"/}
locked=$(awk '/^## Locked tests/{on=1;next} /^## /{on=0} on && /^- /{sub(/^- `?/,"");sub(/`.*$/,"");print}' "$root/docs/test-plan.md" 2>/dev/null)
if printf '%s\n' "$locked" | grep -qxF "$rel"; then
  echo "$rel is a locked test (docs/test-plan.md). Do not edit it: stop and ask the user." >&2
  exit 2
fi
exit 0
