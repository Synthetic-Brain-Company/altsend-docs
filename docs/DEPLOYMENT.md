# Deployment

**Status: Proposed.**

## What runs where

- The site is plain files (HTML, CSS, JS, JSON, Markdown) made by `next build` with `output: 'export'` into `out/`.
- Cloudflare serves `out/` with Workers static assets. No Worker code runs. Reads of static files are free on Cloudflare's plans.
- Address: `docs.<domain>`, added as a Custom Domain on the Worker.

## Why static, not OpenNext

Fumadocs does not run on Cloudflare's Edge runtime. Its docs say to use OpenNext for Cloudflare when you need a server. We do not need one at launch:

| Feature | Static | Needs a server (OpenNext) |
|---|---|---|
| Pages, sidebar, dark mode | Yes | |
| Search | Yes (index in the browser) | Server search |
| `llms.txt`, Markdown per page | Yes | |
| API reference | Yes | |
| API playground with proxy | | Yes |
| "Ask AI" chat | | Yes |
| Docs MCP server | | Yes |
| Markdown answer when an agent sends `Accept: text/markdown` | | Yes (or a small Worker, see below) |

Static means fewer moving parts, nothing to attack at runtime, and no bill that grows with traffic. If we later want one of the server features, we can switch to OpenNext (`@opennextjs/cloudflare`) or add a small Worker in front (`run_worker_first`) for that one feature.

## `wrangler.jsonc`

See the file in the repo root. Key points:

- `assets.directory` is `./out`.
- `not_found_handling` is `404-page`, so a wrong address gets our 404 page with a real 404 status.
- `workers_dev` is `true` for now: the site also has a public `altsend-docs.<account>.workers.dev` address until the domain is fixed (D-011). Set it to `false` once `docs.<domain>` works.
- `preview_urls` is `false`: no preview addresses.

## Lock the site while pages are drafts (D-012)

1. In the Cloudflare dashboard, open **Workers & Pages** and select `altsend-docs`.
2. Open **Settings**, then **Domains & Routes** (in some accounts it is the **Domains** tab).
3. For the `workers.dev` address, choose **Enable Cloudflare Access**. If Zero Trust is not set up on the account yet, Cloudflare asks you to set it up first.
4. Choose **Manage Cloudflare Access** and allow only the email addresses of the people who may read the docs.
5. Open the site in a private browser window. It must ask you to sign in.

Do this before draft pages are merged into `main`. When `docs.<domain>` is added, lock that address too.

## Builds: Cloudflare Workers Builds (proposed)

1. In the Cloudflare dashboard, create the Worker `altsend-docs` and connect it to the GitHub repo `altsend-docs`.
2. Production branch: `main`. Build command: `pnpm install --frozen-lockfile && pnpm build`. Deploy command: `pnpm exec wrangler deploy`.
3. **Preview builds: leave off until Mridu decides.** The plan wants a preview link for each pull request. The repo rule says every deploy happens from `main` only. See "Open" in `docs/DECISIONS.md`.
4. If preview builds are turned on, protect the links with **Cloudflare Access** (proposed), so pages about features that are not live yet are not public.
5. Node version 22 or newer, set in the build settings or `.node-version`.
6. When the domain is fixed, add the build variable `NEXT_PUBLIC_SITE_URL` (for example `https://docs.example.com`). Without it the site has no canonical links and an empty sitemap.

The other way is a GitHub Actions deploy job with `wrangler deploy` and an API token, as the app repo does. Workers Builds needs no Cloudflare token in GitHub, so we start with it.

## Security headers

`public/_headers` is copied into `out/` and Cloudflare applies it: a strict Content Security Policy (no outside scripts), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and long caching for hashed files under `/_next/static/`.

## Branch rule

Every change on its own branch, pull request into `main`, Mridu merges, Cloudflare deploys `main`. Delete the branch after the live build succeeds. The ship skill (`.claude/skills/ship/SKILL.md`) has the exact steps, and the guard hook blocks deploys by hand.

Note: on GitHub's free plan for private repos, branch protection cannot force "only Mridu merges" (found in the security review on 29 Dec 2026). Until the plan changes, this rule is kept by the guard hook and the agents' rules, not by GitHub. The guard only runs inside Claude Code.

## Roll back

In the Cloudflare dashboard, Worker `altsend-docs`, Deployments: pick the last good one and roll back. Then fix forward on a branch.
