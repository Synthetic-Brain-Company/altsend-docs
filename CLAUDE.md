# AltSend docs: rules for coding agents

AltSend is an email platform (transactional and marketing mail) hosted by us only, sending through our Amazon SES account. This repo, `altsend-docs`, is its docs site. It is a separate repo from the app (`altsend`), decided by Mridu on 29 Dec 2026. Read `README.md` first.

**Status: Proposed.** Lines marked (proposed) are not confirmed by Mridu.

## Reply style

Caveman ultra mode is on for every session in this repo.
Use simple, everyday words. Stop when the user says "stop caveman" or "normal mode".

@.claude/skills/ultracave/SKILL.md

## The promise this repo keeps

**The docs never say something the app does not do, and never miss something the app does.**

- API facts come only from `contract/` (copied from the app repo). Never type a route, field, error code, scope, limit or MCP tool name by hand from memory or from an old page.
- `contract/` is read-only. Only the sync bot changes it (`docs/SYNC.md`). If it looks wrong, say so and stop. The fix belongs in the app repo.
- `content/docs/api-reference/` is generated. Never edit it by hand.
- A code example lives in `snippets/` and is imported into the page. CI checks it against `contract/openapi.json`.
- Document only what is live in production. A route or field marked `x-altsend-status: planned` in the contract is never documented as working.
- The two product promises must never be contradicted on any page:
  - **Agents prepare, people approve.** No page may suggest an agent, agent key or MCP tool can send a broadcast or release a held send without a person approving it.
  - **Transactional mail is never held.** No page may suggest billing limits, the marketing ceiling or marketing safeguards delay or block a transactional send.

## Branches and merging

- Every feature or fix gets its own branch from `main`. Name it `docs/<short-topic>` or `fix/<short-topic>`.
- Open a pull request into `main`. Never commit or push to `main` directly.
- Mridu merges. An agent never merges, approves or deletes `main`.
- `main` is the main branch. Every deploy happens from `main` only. Do not deploy from any other branch.
- Cloudflare Workers Builds builds `main` and puts it live. Nobody deploys by hand. Delete the branch after the live build succeeds.

## How a session runs

1. Read the last 2 entries of `docs/SESSION_LOG.md`. If a PR from an earlier session was merged, finish step 6 of the ship skill for it first.
2. Make a branch from an up-to-date `main`.
3. Do the work. Run `pnpm check`.
4. Run the **ship** skill (`.claude/skills/ship/SKILL.md`): push, open the PR, watch CI and the preview, hand the PR to Mridu.
5. Run the **log-session** skill (`.claude/skills/log-session/SKILL.md`).

## Guard hook

`.claude/hooks/guard.mjs` runs before every shell command and file edit (set in `.claude/settings.json`). It blocks: commits or pushes while on `main`, pushes to `main`, force-pushes, `--no-verify`, merging or approving PRs, deleting `main`, deploys and previews by hand (`wrangler deploy`, `wrangler versions`, `wrangler preview`), Cloudflare secrets, rollbacks, deletes and domains, npm, npx, yarn and bun, edits to `contract/` and to the generated API reference, real-looking keys, and scripts from other sites. It asks first before: adding or upgrading a dependency, and editing CI workflows, the guard itself, `wrangler.jsonc`, `public/_headers`, the check scripts, build and lint settings, and `robots`.

If the guard blocks something you think is right, stop and ask Mridu. Never work around it, and never edit the guard to get past it.

## Stack (proposed)

- Next.js 16 with `output: 'export'` (static site, no server). Fumadocs UI, Core and MDX 17-era versions, pinned exactly in `package.json`.
- Tailwind CSS 4. Theme in `app/global.css`, mapped from the AltSend design system.
- Search: Fumadocs built-in static search (Orama index built at build time, runs in the browser).
- API reference: `fumadocs-openapi` reading `contract/openapi.json`. Playground (the "Send" button that calls the API from the browser) is **off** (proposed).
- AI files: `/llms.txt`, `/llms-full.txt`, and a Markdown copy of every page under `/llms.mdx/...`.
- Hosting: Cloudflare Workers with static assets (`wrangler.jsonc`). Builds by Cloudflare Workers Builds.
- **pnpm only.** Never npm, yarn or bun. Do not upgrade a major version without asking.

Fumadocs changes fast and may differ from your training data. Before you change Fumadocs code, read its current docs: https://fumadocs.dev/llms.txt lists every page. Useful pages are in `AGENTS.md`.

## Commands

```
pnpm install            # CI uses --frozen-lockfile
pnpm dev
pnpm build              # static site in out/
pnpm typecheck
pnpm lint               # Biome, same settings as the app repo
pnpm check:contract     # contract/ matches its recorded source and hash
pnpm check:api-refs     # every /v1 path, error code and scope named in a page exists in contract/
pnpm check:snippets     # every request example is valid against contract/openapi.json
pnpm check:names        # no page or example names a company or tool that AltSend runs on
pnpm check:links        # no broken internal links (run on the built site)
pnpm check              # all of the above
```

If a script is missing, add it in the same change that first needs it.

## Writing

Follow `docs/WRITING.md`: US spelling, plain words, short sentences, second person, no marketing claims inside the docs. Use the app's terms from its `docs/GLOSSARY.md` (copied into `contract/glossary.json` when the app starts making it).

## Never

- Never name on a page what AltSend runs on (the email sending, hosting or database company), and never describe internal parts or settings. Customers must not learn them from the docs.
- Never put secrets, real API keys, real customer data or real email addresses in a page, snippet, fixture or screenshot. Use `example.com` addresses and keys that start with the documented test prefix.
- Never add third-party tracking scripts, chat widgets or fonts loaded from another site at runtime. Fonts are self-hosted by `next/font`.
- Never document a workaround that skips an approval, a safeguard or a limit.
- Never change `wrangler.jsonc` routes or `public/_headers` without saying so in the pull request.

## Source of truth

Order: **this file > session prompt > `docs/SYNC.md` > other docs here.** For facts about how the product works: **the app repo wins over anything here.** If they disagree, say so and stop.

At the start of every session, read the last 2 entries of `docs/SESSION_LOG.md`. At the end, add one with the log-session skill.
