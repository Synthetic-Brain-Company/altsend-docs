# Session log

One entry per working session, newest at the top. At the start of a session, read the last 2 entries only. The `log-session` skill adds entries.

---

## Session 09: No more Lucide icons (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-31
**Scope:** Change the icons Fumadocs draws itself (buttons, arrows, note marks) to Phosphor.
**Done:** `scripts/phosphor-loader.cjs` swaps them during the build; 41 names mapped. Set up in `next.config.mjs`.
**Contract:** none yet in this repo.
**Decisions:** D-019 updated.
**Checked:** `pnpm check` passed. No "lucide" in any built page or script. Looked in a browser: quickstart, search box, phone width in dark mode. No page errors.
**Not done:** The GitHub logo and the reading progress ring are Fumadocs' own drawings, not Lucide, and stay.
**Status:** Complete

---

## Session 08: Icons from Phosphor (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-31
**Scope:** Add icons to the important parts of the docs. No Lucide.
**Done:** `@phosphor-icons/react` 2.1.10. Icons on the 12 menu headings, the 4 home page cards, two notes about agents and one about approval.
**Contract:** none yet in this repo.
**Decisions:** D-019.
**Checked:** `pnpm check` passed. Built pages looked at in a browser, light and dark: icons show, no page errors.
**Not done:** Fumadocs' own buttons and note marks still use its Lucide icons.
**Status:** Complete

---

## Session 07: A check for supplier names (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-30
**Scope:** Add a check that fails when a page names what AltSend runs on.
**Done:** `scripts/check-names.mjs` (`pnpm check:names`), part of `pnpm check` and of CI. It reads pages, menus, code examples and `contract/openapi.json` once that file exists. To let a page name the reader's own tool (for example a DNS host guide), add it to `allowed` in the script.
**Contract:** none yet in this repo.
**Decisions:** When the API facts file arrives, this check will fail until the app takes supplier names out of it.
**Checked:** `pnpm check` passed. check:names: 128 files. A test page with banned words failed as expected, and was removed.
**Not done:** Cloudflare's build runs only `pnpm build`, so the check stops a bad change in CI, not in the live build.
**Status:** Complete

---

## Session 06: New structure in 12 sections (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-30
**Scope:** Act on Mridu's file "AltSend docs structure" (research and a new structure).
**Done:** 83 pages in 12 sections, plan in `docs/STRUCTURE.md`. Old text was moved and split into the new pages. 19 pages are "coming soon". Code tabs now remember the reader's language. Old page addresses (`/get-started`, `/guides`, `/concepts`, `/agents-and-mcp`) no longer exist, and there are no redirects.
**Contract:** none yet in this repo.
**Decisions:** D-017 and D-018 in docs/DECISIONS.md.
**Checked:** `pnpm check` passed: check:api-refs 83 pages with 84 draft warnings, check:snippets 30 draft warnings, check:links 7892 links in 85 pages. Anchors checked by script, all found. Two pages viewed in a browser.
**Not done:** An engineer should check the DNS, DMARC, warm-up, spam and Gmail/Yahoo pages. How SPF works for mail sent through AltSend is not confirmed. Test safely page needs facts. No build check yet that fails on a supplier name. App changes from the file (rename 3 codes, DNS record values) are not done.
**Status:** Complete

---

## Session 05: Proofread the draft pages (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-30
**Scope:** Proofread the draft pages. Before that in the same session, the API facts file was asked for.
**Done:** Fixed places where pages disagreed with each other, out-of-date lines and unclear sentences in 18 pages and one code example. The support agent example now gives `contacts:read`, not `contacts:write`, to match the table on the same page. The API facts file was made in the app repo and is in app pull request 123, not merged. Mridu then asked to keep the work to this repo.
**Contract:** none yet in this repo.
**Decisions:** none.
**Checked:** `pnpm check` passed, check:links 776 links in 25 pages. The pages were checked against each other only, not against the app.
**Follow-up:** Mridu confirmed that emails already waiting when a stream is paused are kept. So `stream_paused` came off the list of failure reasons in `concepts/events`, which now says the same as `concepts/auto-pause`. This is from Mridu, not yet checked against the contract.
**Not done:** The API reference is still empty. `NEXT_PUBLIC_SITE_URL` is not set, so the sitemap is empty.
**Status:** Complete

---

## Session 04: Hide suppliers, add the glossary (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-30
**Scope:** Remove names of what AltSend runs on and other unneeded information. Add a page that defines the main words.
**Done:** Supplier names and internal wording removed from pages and sample answers. Two failure codes left out of `concepts/events`; the pause reason for a sending block is described without its code. DNS sample values changed to example values. `reference/glossary` written from the app's `docs/GLOSSARY.md` and linked from the home page and `concepts/how-it-works`. 16 placeholder pages removed. Writing rule added to `docs/WRITING.md` and `CLAUDE.md`.
**Contract:** none yet.
**Decisions:** D-015 (do not name suppliers), D-016 (no placeholder pages), in `docs/DECISIONS.md`.
**Checked:** `pnpm check` passed: check:api-refs 86 draft warnings, check:snippets 30 draft warnings, check:links 774 links in 25 pages, 3 lint warnings that were there before. The built site, `llms.txt`, `llms-full.txt` and the search index were searched for supplier names: none found.
**Not done:** The app still shows the supplier's name in the failure codes `ses_rejected` and `ses_reject_event`, the pause reason `ses_block`, the DNS record values and sent email headers. That needs a change in the app repo. Once the codes are renamed, add them back to the pages.
**Status:** Complete

---

## Session 03: Add batches 2 and 3 (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-30
**Scope:** Check the batch 2 and batch 3 zips and add them.
**Done:** 13 draft pages and 17 code examples added. `verify-a-domain`, `api-keys` and `errors` updated. The `approval-modes` and `kill-switch` stubs removed. Batch notes saved as `docs/BATCH-2.md` and `docs/BATCH-3.md`. One sentence fixed in `concepts/streams`: an unverified sending domain can also stop a transactional email (app `CLAUDE.md`, rule 3).
**Contract:** none yet.
**Decisions:** none new.
**Checked:** `pnpm check` passed: check:api-refs 86 draft warnings, check:snippets 30 draft warnings, check:links 1180 links in 41 pages, 3 lint warnings that were there before. Against app `main` at `38ee5ad`: routes, scopes, error codes, length and count limits, auto-pause rates and sample sizes, and the idempotency header on broadcast drafts were found in the code or its decisions. The timed job that queues broadcast emails again, which `docs/BATCH-3.md` could not find, is in `apps/pipeline`. The other statements in the pages were not checked one by one.
**Not done:** No one can approve, lift a pause or resume a key until the dashboard exists. Contract bundle in the app repo. Code examples are not validated.
**Status:** Complete

---

## Session 02: Add the first batch of docs (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-29
**Scope:** Add batch 1 of the docs (8 pages, 13 code examples). Use the name AltSend everywhere.
**Done:** Batch 1 added. All 8 pages are marked `status: draft`. The sidebar now lists only the written sections (Get started, Learn, Reference). "Alt Send" changed to "AltSend" in pages, site files, notes, `wrangler.jsonc`, `.claude/settings.json` and the guard hook (text only). Mridu decided that the site stays public, drafts included.
**Contract:** none yet. The app does not make the contract bundle yet.
**Decisions:** D-012 (draft pages are public), D-013 (drafts only warn in two checks), D-014 (the name is AltSend), all in `docs/DECISIONS.md`. The batch notes asked to hide drafts from the build; D-012 replaces that.
**Checked:** `pnpm check` passed: check:api-refs 20 draft warnings, check:snippets 13 draft warnings, 3 lint warnings that were there before. With one page changed to live, both checks failed as expected. Scopes, error codes and routes named in the pages were searched for in the app code and found. The other statements in the pages were not checked again. On the pull request, GitHub CI did not start (account payment or spending limit problem). Cloudflare built the branch, then its preview step failed (the config has no previews setting), so no preview was published.
**Not done:** Set the build variable `NEXT_PUBLIC_SITE_URL` (sitemap is empty without it). First key and API address are still gaps in the pages. Contract bundle in the app repo. Fix GitHub billing so CI runs (Mridu). Turn off Cloudflare builds for branches other than `main` (Mridu).
**Status:** Complete

---

## Session 01: Scaffold the docs site (branch `claude/exciting-goldberg-jxzlo9`)

**Date:** 2026-12-29
**Scope:** Read the starter files, prepare the docs, open the pull request.
**Done:** Starter files added. Fumadocs static template set up with docs at the root, AltSend theme and fonts, page skeleton (34 pages), search, `llms.txt`, sitemap, robots, JSON-LD, four check scripts, Biome settings from the app repo.
**Contract:** none yet. The app does not make the contract bundle yet.
**Decisions:** The branch name was set by the coding session, not by the `docs/` or `fix/` rule. Preview builds stay off until Mridu decides.
**Checked:** `pnpm check` (see the pull request for results). Site served with `wrangler dev`: security headers present, search works, axe found no WCAG 2.2 AA problems in light or dark on the pages tried.
**Not done:** API reference (`fumadocs-openapi`, waits for the contract). Cloudflare setup (Mridu, `docs/DEPLOYMENT.md`). Domain. Page content. `check:api-refs` does not check error codes, scopes or MCP tool names yet, and `check:snippets` does not check request bodies yet.
**Status:** Complete

---

## Session 0: Starter files (no branch yet)

**Date:** 2026-12-29
**Scope:** Starter docs for the altsend-docs repo, from the plan "AltSend docs site: setup plan".
**Done:** README, CLAUDE.md, AGENTS.md, CONTRIBUTING, docs/ guides, Cloudflare and CI config, theme, page skeleton, guard hook, ship and log-session skills.
**Contract:** none yet. The app does not make the contract bundle yet.
**Checked:** JSON, JSONC and YAML files parse. The guard hook was tried on sample commands. Nothing was built.
**Not done:** everything in docs/SETUP.md. Open choices are in docs/DECISIONS.md.
**Status:** Complete

---
