# Contributing

**Status: Proposed.**

## The flow

Coding agents follow the same flow through the ship skill (`.claude/skills/ship/SKILL.md`). The guard hook stops commits and pushes on `main`.

1. Branch from `main`: `docs/<topic>` for new pages, `fix/<topic>` for corrections.
2. Write the change. Run `pnpm check` before you push.
3. Open a pull request into `main`. Fill in the template.
4. CI runs. Cloudflare posts a preview link on the pull request.
5. Mridu reviews the preview and merges.
6. Cloudflare builds `main` and the change is live. Delete the branch.

## What a reviewer checks

- **Truth:** every claim about the product matches the app. API facts come from `contract/`, not from memory.
- **The two promises:** nothing suggests an agent can send without a person approving, or that transactional mail can be held.
- **Plain words:** a new developer can follow the page without asking anyone.
- **Examples work:** code examples are in `snippets/` and pass `pnpm check:snippets`.
- **No secrets** and no real customer data, anywhere, including screenshots.

## Pull requests from the sync bot

A pull request titled "Sync API contract from app <commit>" is made by the app repo after a successful app deploy. It changes `contract/` only, plus the generated API reference. If CI fails on it, a page somewhere says something the app no longer does. Fix that page in the same pull request before merging. See `docs/SYNC.md`.

## Pages that need an engineer

Pages about sending, DNS, deliverability, security, agents and approvals need a second look from an engineer before merge (proposed). The pull request template has a box for it.
