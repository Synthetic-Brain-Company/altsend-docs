# altsend-docs

The docs site for AltSend, in its own repo (separate from the app repo `altsend`), served at `docs.<domain>` (the domain is not fixed yet).

Built with [Fumadocs](https://fumadocs.dev) on Next.js, exported as a static site, and hosted on Cloudflare Workers (static assets). No server runs for the docs.

**Status: Proposed.** The site builds and the checks pass. The first pages are written and marked `draft`, because AltSend is not live yet. Pages that are not written yet are not on the site. Drafts are public and each one says it is a draft (D-012 in `docs/DECISIONS.md`).

## The one rule

**The docs never say something the app does not do.** The app repo is the source of truth. Facts about the API (routes, fields, error codes, scopes, limits, MCP tools) come from the app as a contract bundle in `contract/`. People never type those facts by hand. See `docs/SYNC.md`.

## Quick start

```
pnpm install
pnpm dev          # local site at http://localhost:3000
pnpm build        # static site in out/
pnpm check        # every check CI runs
```

## Where things are

| Path | What it holds |
|---|---|
| `content/docs/` | The pages, in MDX. One folder per sidebar section (see `docs/STRUCTURE.md`). `meta.json` sets the order. |
| `contract/` | The API contract copied from the app repo. Read-only. A bot updates it. |
| `content/docs/api-reference/` | Made from `contract/openapi.json` at build time. Do not edit. |
| `snippets/` | Code examples. Pages import them, and CI checks them against the contract. |
| `app/`, `components/`, `lib/` | The Next.js and Fumadocs code: layout, theme, search, AI files. |
| `public/` | Static files. `_headers` sets security headers on Cloudflare. |
| `docs/` | How we work: setup, deploy, sync, writing style, decisions, roadmap, session log. Also the site plan and the app repo changes. |
| `scripts/` | The docs checks that CI runs. |
| `.claude/` | Rules that run for coding agents: the guard hook, and the ship and log-session skills. |

## How a change goes live

1. Make a branch from `main` (one feature or fix per branch).
2. Open a pull request into `main`. CI runs every check. Cloudflare posts a preview link.
3. Mridu reviews and merges.
4. Cloudflare builds `main` and puts it live.

Details: `CONTRIBUTING.md` and `docs/DEPLOYMENT.md`.
