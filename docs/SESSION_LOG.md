# Session log

One entry per working session, newest at the top. At the start of a session, read the last 2 entries only. The `log-session` skill adds entries.

---

## Session 01: Scaffold the docs site (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-29
**Scope:** Read the starter files, prepare the docs, open the pull request.
**Done:** Starter files added. Fumadocs static template set up with docs at the root, Alt Send theme and fonts, page skeleton (34 pages), search, `llms.txt`, sitemap, robots, JSON-LD, four check scripts, Biome settings from the app repo.
**Contract:** none yet. The app does not make the contract bundle yet.
**Decisions:** The branch name was set by the coding session, not by the `docs/` or `fix/` rule. Preview builds stay off until Mridu decides.
**Checked:** `pnpm check` (see the pull request for results). Site served with `wrangler dev`: security headers present, search works, axe found no WCAG 2.2 AA problems in light or dark on the pages tried.
**Not done:** API reference (`fumadocs-openapi`, waits for the contract). Cloudflare setup (Mridu, `docs/DEPLOYMENT.md`). Domain. Page content. `check:api-refs` does not check error codes, scopes or MCP tool names yet, and `check:snippets` does not check request bodies yet.
**Status:** Complete

---

## Session 0: Starter files (no branch yet)

**Date:** 2026-12-29
**Scope:** Starter docs for the altsend-docs repo, from the plan "Alt Send docs site: setup plan".
**Done:** README, CLAUDE.md, AGENTS.md, CONTRIBUTING, docs/ guides, Cloudflare and CI config, theme, page skeleton, guard hook, ship and log-session skills.
**Contract:** none yet. The app does not make the contract bundle yet.
**Checked:** JSON, JSONC and YAML files parse. The guard hook was tried on sample commands. Nothing was built.
**Not done:** everything in docs/SETUP.md. Open choices are in docs/DECISIONS.md.
**Status:** Complete

---
