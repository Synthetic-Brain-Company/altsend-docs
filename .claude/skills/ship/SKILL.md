---
name: ship
description: Push the branch's work, open or update the PR into main, watch CI and the Cloudflare preview build, fix failures (max 3 attempts), then hand the PR to Mridu to merge. After the merge, check that Cloudflare deployed main, then delete the branch. Use at the end of every working session in altsend-docs.
---

# Ship

The flow **(proposed, see `docs/DEPLOYMENT.md`)**: branch → PR into `main` → CI and a Cloudflare preview link → Mridu merges → Cloudflare Workers Builds deploys `main` → delete the branch. You never merge, approve, deploy or roll back. Only Mridu merges. The guard hook (`.claude/hooks/guard.mjs`) blocks most of these steps anyway.

If a script or workflow named here does not exist yet, say so in the report. Do not invent one.

## 1. Before pushing

- You are on your own branch, named `docs/<topic>` or `fix/<topic>`, never `main`.
- `git status`: only intended changes. No `.env` or `.dev.vars` files, no secrets, no real email addresses, no real customer data, no stray screenshots.
- Nothing changed in `contract/` or `content/docs/api-reference/`. Those come from the app repo (`docs/SYNC.md`). If they need a change, stop and tell Mridu.
- Run locally: `pnpm check` (typecheck, lint, `check:contract`, `check:api-refs`, `check:snippets`, `build`, `check:links`). If a script does not exist yet, say so.
- Open the changed pages on `pnpm dev` in light and dark. Check the sidebar order and that every new page has `title` and `description`.
- Do not push something that already fails locally.

## 2. Push and open the PR

```
git add -A && git commit -m "<type>: <what changed>"
git push -u origin HEAD
gh pr view --json number,url || gh pr create --fill --base main
```

Types: `docs` (pages), `fix` (corrections), `feat` (site features), `chore` (tooling), `sync` (contract sync). Fill in the pull request template. Say in the PR body:

- Which pages changed, with their preview addresses once Cloudflare posts the link.
- Whether a page about sending, DNS, deliverability, security, agents or approvals changed. Those need an engineer's look before Mridu merges.
- If you added or upgraded a dependency, with its licence.
- If a rule or an open decision from `CLAUDE.md` came up, and what Mridu answered.

## 3. Watch CI and the preview

```
gh run list --branch "$(git branch --show-current)" --limit 1 --json databaseId,status,conclusion
gh run watch <run-id> --exit-status
gh pr checks <number>
```

`gh pr checks` also shows the Cloudflare Workers Builds preview build. When it passes, Cloudflare posts the preview link on the PR. If the preview is locked with Cloudflare Access, say so: Mridu opens it signed in.

If there is no workflow yet, say so and go to step 5.

## 4. If a check fails (max 3 fix attempts per session)

1. `gh run view <run-id> --log-failed`, or the Cloudflare build log linked from the PR. Read the first real error, not the last line.
2. Find the cause. Reproduce it locally with the one failing check.
3. Fix it. Commit `fix(ci): <cause>`, push, watch again.
4. Count the attempt.

Rules:
- Never weaken a check to get green: no skipping `check:api-refs` or `check:snippets`, no editing `contract/` by hand, no removing a page from the checks, no `continue-on-error`, no edits to workflow files without asking.
- If `check:api-refs` or `check:snippets` fails, a page says something the app does not do. Fix the page. If you think the contract is wrong, stop and tell Mridu: the fix belongs in the app repo.
- Re-run a job only once, and only for an infrastructure error (runner timeout, network failure, registry outage). Say so when you do.

After 3 failed attempts, stop:
- `gh pr comment <number> --body "<failing check, error, what was tried, best guess>"`
- Log the session with **Status: Blocked** and tell Mridu what is needed.

## 5. Hand the PR to Mridu

When CI and the preview build are green (or there is no CI yet), stop and tell Mridu: "PR #<number> is ready to merge: <link>. Preview: <preview link>". Do not merge it, approve it or turn on auto-merge.

## 6. After Mridu merges: check the deploy, then delete the branch

Do this now if Mridu merges while you are still working. Otherwise the next session does it first.

```
gh pr view <number> --json state,mergedAt,mergeCommit
gh api repos/{owner}/altsend-docs/commits/<merge-commit>/check-runs --jq '.check_runs[] | {name, status, conclusion}'
```

The Cloudflare Workers Builds check on the merge commit shows the production build.

- **Green:** open `docs.<domain>` and one changed page to confirm it is live. Then delete the branch on GitHub and locally, and update `main`:
  ```
  git switch main && git pull --ff-only
  git push origin --delete <branch>
  git branch -d <branch>
  ```
- **Red:** keep the branch. Read the build log, start a new fix branch from `main`, and run this skill again. Delete both branches once the fix is live. If the live site is broken, tell Mridu at once: rolling back is Mridu's step in the Cloudflare dashboard.
- **No check shown:** say so and ask Mridu to confirm the build in the Cloudflare dashboard before you delete the branch.

## 7. Report

Tell Mridu: PR link and that it waits for Mridu to merge, the preview link, number of fix attempts, CI result, deploy and branch state if merged, and anything left (an engineer's review, a contract question for the app repo, a setting in Cloudflare).
