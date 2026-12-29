---
name: log-session
description: Add an entry to docs/SESSION_LOG.md at the end of a session in altsend-docs, and update docs/ROADMAP.md and docs/DECISIONS.md if something changed. Use after the ship skill, or when a session ends blocked.
---

# Log session

People and agents read the last 2 entries of `docs/SESSION_LOG.md` at the start of a session. Write for them: plain, short US English, exact facts.

## 1. Find the next number

Open `docs/SESSION_LOG.md`. The newest entry is at the top. The new entry is that number plus one.

## 2. Write the entry

Add it directly under the header and the first `---` line, above the previous newest entry:

```
## Session NN: <title> (branch `<name>`)

**Date:** YYYY-MM-DD
**Scope:** what was asked
**Done:** pages added or changed, site features, tooling
**Contract:** the app commit in contract/SOURCE.json, and whether this session synced a new one
**Decisions:** choices made and why. Link new entries in docs/DECISIONS.md
**Checked:** the exact commands run and their results, failures included
**Not done:** what is left, open questions, anything Mridu must do (a review, a Cloudflare setting, a question for the app repo)
**Status:** Complete | Blocked

---
```

Rules:
- Be exact about checks. Write "check:api-refs: 0 problems in 48 pages, build: 212 pages, check:links: 0 broken", not "all good". If you did not run something, say so.
- If you broke something, say so and say how you fixed it.
- Do not put secrets, keys, real email addresses or customer data in the log.

## 3. Update the other docs

- If a phase changed state, update its row in `docs/ROADMAP.md`.
- If Mridu settled an open decision, add it to `docs/DECISIONS.md` and take it off the "Open" list.
- If you changed the folders, update the table in `README.md`.
- If a page disagreed with the app and you found the app was right, note which page and which contract file, so the content plan can be checked.

## 4. Commit

Commit with `docs: log session NN` on the session's branch. Do not open a new PR for a log-only change if the session's PR is still open: push to the same branch.
