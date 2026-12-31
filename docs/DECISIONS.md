# Decisions

**Status: Proposed.** Each entry: date, decision, why, who decided. Mridu settles open ones.

## D-001 Fumadocs (29 Dec 2026, Mridu)
Use Fumadocs, not Starlight or a site built from zero. Mridu did not like Starlight.

## D-002 Hosted on Cloudflare (29 Dec 2026, Mridu)
The docs are hosted on Cloudflare at their own address, `docs.<domain>`.

## D-003 Static export (29 Dec 2026, proposed)
Next.js `output: 'export'`, served as Workers static assets. Fumadocs does not run on the Edge runtime, and OpenNext adds a server we do not need at launch. Server-only features (playground proxy, Ask AI, docs MCP server) wait.

## D-004 Contract bundle from the app (29 Dec 2026, proposed)
API facts come from files the app makes from its own code. The docs never hand-type them. See `docs/SYNC.md`.

## D-005 Sync after the app deploy (29 Dec 2026, proposed)
The contract pull request opens only after the app deploys to production successfully, so docs never run ahead of the app.

## D-006 No API playground at launch (29 Dec 2026, proposed)
The API has no CORS and is meant for servers and agents. A playground would also put a real key in the browser. Examples only.

## D-007 No versioned docs at launch (29 Dec 2026, proposed)
The API is versioned by path (`/v1`). If `/v2` comes, it gets its own API reference folder from a second OpenAPI file, not a copy of the whole site.

## D-008 Branch rule (29 Dec 2026, Mridu's rule from AltPress)
Every feature on its own branch, pull request into `main`, Mridu merges, deploy from `main`.

## D-009 Own repo, named altsend-docs (29 Dec 2026, Mridu)
The docs live in their own repo, `altsend-docs`, not in a folder inside the app repo. Sync with the app goes through the contract bundle (D-004, D-005).

## D-010 Guard hook and ship skill (29 Dec 2026, Mridu)
Like the app repo: a guard hook in `.claude/hooks/guard.mjs` blocks commits and pushes on `main`, merges, hand deploys and edits to `contract/`. The ship and log-session skills in `.claude/skills/` carry the branch, PR and deploy steps.

## D-011 Temporary workers.dev address (29 Dec 2026, Mridu)
The domain is not fixed, so the site gets a public `workers.dev` address for now. Anyone with the link can open it. Turn it off when `docs.<domain>` works.

## D-012 Draft pages are public (29 Dec 2026, Mridu)
Pages marked `status: draft` describe what is built but not live yet. They are shown on the public docs site, each with a Draft notice. The site is not locked.

## D-013 Drafts only warn in two checks (29 Dec 2026, Mridu)
While the app does not make the contract bundle, `check:api-refs` and `check:snippets` give a warning, not a failure, for draft pages and for code examples that only draft pages use. Live pages still fail. Once `contract/openapi.json` arrives, drafts are checked like any other page.

## D-014 The name is AltSend (29 Dec 2026, Mridu)
One word, with a capital A and a capital S. Code and addresses use `altsend`.

## D-015 Do not name what AltSend runs on (30 Dec 2026, Mridu)
Pages, code examples and sample answers name no supplier or internal tool, and describe no internal parts or settings. Where the API itself returns a supplier's name (some failure codes, one pause reason, the DNS record values), the docs leave the name out until the app changes it.

## D-016 No placeholder pages (30 Dec 2026)
Pages that held only a title were removed, because readers could open them from search. `docs/SITE_PLAN.md` still lists what is planned. A page is added when it is written.

## D-017 New structure in 12 sections (30 Dec 2026, Mridu)
The docs follow `docs/STRUCTURE.md`: sections named after tasks, and one short page for each key term plus an A to Z glossary.

## D-018 Show "coming soon" pages (30 Dec 2026, Mridu)
A planned page with no facts yet is shown and marked "Coming soon". It says what it will cover and claims nothing. This replaces D-016. One exception: "Test safely before going live" stays off the site until an engineer confirms which test addresses work.

## D-019 Icons come from Phosphor (31 Dec 2026, Mridu)
The docs use one icon library, Phosphor, and not Lucide. Icons sit on the section headings in the side menu, the home page cards and a few notes about agents and approval, not on every page. All of them are listed in `components/icons.tsx`. Fumadocs carries its own copy of some Lucide icons for its buttons, arrows and note marks. `scripts/phosphor-loader.cjs` swaps each one for a Phosphor icon during the build (set up in `next.config.mjs`). After a Fumadocs upgrade, a new icon stops the build until it is added there; look at the built pages too, in case Fumadocs moves those files.

## Open
- Workers Builds or GitHub Actions for deploys.
- Preview links behind Cloudflare Access or open.
- Repo private now, public at launch.
- Add the contract bundle to the app repo.
- Preview builds for pull requests: the plan wants them, but Mridu's rule is that every deploy happens from `main` only. Off until Mridu decides.
- Page addresses follow the folders (`/get-started/quickstart`). The plan's example is `/quickstart`.
