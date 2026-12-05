#!/bin/bash
# Denies risky git commands. The user can still run them by hand.
cmd=$(jq -r '.tool_input.command // empty')
deny() { echo "Blocked by git guardrails: $1. Ask the user to run it by hand if needed." >&2; exit 2; }
echo "$cmd" | grep -Eq 'git +push.*(--force|--force-with-lease|(^| )-f( |$))' && deny "force push"
echo "$cmd" | grep -Eq 'git +reset +.*--hard' && deny "hard reset"
echo "$cmd" | grep -Eq 'git +clean +-[a-zA-Z]*f' && deny "git clean -f"
echo "$cmd" | grep -Eq 'git +branch +.*(-d|-D|--delete)( |$)' && deny "deleting a branch"
echo "$cmd" | grep -Eq 'git +push +.*(--delete|:[^ ]+)' && deny "deleting a remote branch"
echo "$cmd" | grep -Eq 'git +push( |$).*\bmain\b' && deny "pushing to main"
# A plain push with no branch named pushes the current branch.
if echo "$cmd" | grep -Eq 'git +push *($|[;&|])|git +push +(-u +)?origin *($|[;&|])' && [ "$(git branch --show-current 2>/dev/null)" = main ]; then deny "pushing to main"; fi
exit 0
