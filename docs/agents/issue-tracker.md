# Issue tracker

- Platform: GitHub. Repo: kubista9/jk-spaceship-dryrun. Board: none.
- Labels: story, task, research, bug (one per ticket); blocked, needs-decision, manual when true. Create missing ones first.
- Milestones: one GitHub milestone per plan milestone, same name.
- Blocked by: GitHub issue dependencies, confirmed working 2026-12-05: `gh api -X POST repos/{owner}/{repo}/issues/{n}/dependencies/blocked_by -F issue_id=<id of the blocking issue>` (the `id`, not the number); list with `GET .../dependencies/blocked_by`. Also "Blocked by" in the body.
- Commands: gh label create, gh api repos/{owner}/{repo}/milestones, gh issue create --body-file, gh issue list --json. Check each in the gh docs before first use.
- Verify after creating: list issues, check milestone, labels, links; retry what is missing.
- Pull requests: per open-pr; check state before pushing; never merge.
