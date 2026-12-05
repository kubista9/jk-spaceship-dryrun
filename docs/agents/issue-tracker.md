# Issue tracker

- Platform: GitHub. Repo: kubista9/jk-spaceship-dryrun. Board: none.
- Labels: story, task, research, bug (one per ticket); blocked, needs-decision, manual when true. Create missing ones first.
- Milestones: one GitHub milestone per plan milestone, same name.
- Blocked by: GitHub issue dependencies if gh or its API supports them (check docs at create-tickets); else "Blocked by #N" in the body.
- Commands: gh label create, gh api repos/{owner}/{repo}/milestones, gh issue create --body-file, gh issue list --json. Check each in the gh docs before first use.
- Verify after creating: list issues, check milestone, labels, links; retry what is missing.
- Pull requests: per open-pr; check state before pushing; never merge.
