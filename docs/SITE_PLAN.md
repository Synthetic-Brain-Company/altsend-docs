# AltSend docs site: setup plan

29 Dec 2026 · Mridu

**The list of sections and pages is now in `docs/STRUCTURE.md` (30 Dec 2026).** The sidebar list further down is the older plan.

## In short

The AltSend docs site will use **Fumadocs**, built as a **static site** and hosted on **Cloudflare** at `docs.<domain>`. The site is plain files, so no server runs and there is nothing to attack or pay for as traffic grows.

The most important part is how the docs stay true. **The app repo is the source of truth.** It will publish a small "contract bundle" made from its own code: the API routes, fields, error codes, scopes, MCP tools and limits. The docs repo copies that bundle and builds the API pages from it. Checks in both repos fail when the docs and the app disagree. Nobody types an API fact by hand.

The starter repo files (README, CLAUDE.md, AGENTS.md, setup, deploy, sync and writing guides, Cloudflare and CI config, theme and page skeleton) are in `altsend/docs-site/altsend-docs-starter.zip`. Nothing has been built, installed or pushed.

## What I checked (29 Dec 2026)

- **Fumadocs 17** came out on 11 Dec 2026 (UI moved to Base UI, new code block look, old APIs removed). Current versions: `fumadocs-ui` and `fumadocs-core` 17.0.7, `fumadocs-mdx` 16.1.7, `fumadocs-openapi` 13.0.3, on Next.js 16.
- Fumadocs' own deploy page says it **does not run on Cloudflare's Edge runtime** and points to OpenNext for Cloudflare.
- Fumadocs ships an **official static template** (Next.js with `output: 'export'`). It already builds search, `llms.txt`, `llms-full.txt`, a Markdown copy of every page and social images at build time. I read its files.
- Cloudflare now builds sites from GitHub with **Workers Builds**, and gives each pull request its own **preview link** (Worker Previews, Sep 2026), which can be locked with Cloudflare Access.
- The **app repo has no OpenAPI file yet**. Its own decision log says so. `docs/API.md` is a hand-written contract for about 40 routes. The API is built with Hono and Zod, which can produce an OpenAPI file from the same schemas that check requests.

## Why a static site and not OpenNext

| | Static export (my pick) | OpenNext on Workers |
|---|---|---|
| Pages, sidebar, dark mode, search | Yes | Yes |
| `llms.txt` and Markdown per page | Yes | Yes |
| API reference | Yes | Yes |
| API "Try it" playground with a proxy | No | Yes |
| "Ask AI" chat, docs MCP server | No | Yes |
| Server code to run, patch and secure | None | A Next.js server |
| Cost | Static files are free to serve | Worker requests count |

We need none of the server features at launch. If we want one later, we can add a small Worker in front for that one feature, or switch to OpenNext. Other routes exist (Cloudflare's own vinext, or Fumadocs on TanStack Start), but they are newer and less tested with Fumadocs, so I would not start there.

## The repo

A new repo of its own, `altsend-docs`, in the same GitHub organization as the app. Mridu chose a separate repo on 29 Dec 2026.

| Folder | What it holds |
|---|---|
| `content/docs/` | The pages in MDX. One folder per sidebar section. `meta.json` sets the order. |
| `contract/` | The bundle copied from the app. Read-only. Only the sync bot changes it. |
| `snippets/` | Every code example, one file each. Pages import them, and CI checks them. |
| `app/`, `components/`, `lib/` | Next.js and Fumadocs code: layout, theme, search, AI files. |
| `public/_headers` | Security and caching headers that Cloudflare applies. |
| `docs/` | How we work: setup, deploy, sync, writing style, decisions, roadmap, session log. |
| `.claude/` | The guard hook and the ship and log-session skills for coding agents. |

The docs sit at the root of their own address: `docs.<domain>/quickstart`, not `/docs/quickstart`.

## Sidebar

Only the skeleton for now. The pages get written after the content plan from the app repo.

- **Get started:** quickstart, send your first email, verify a domain, API keys
- **Concepts:** streams (transactional and marketing), contacts and active contacts, suppressions, auto-pause, approvals, idempotency, pagination, events
- **Agents and MCP:** how agents work, agent keys, approval modes, the kill switch, the MCP server
- **Deliverability:** DNS records, warm-up, bounces and complaints, unsubscribe
- **Guides:** the launch guides from the marketing site plan
- **Switch from another sender:** from Resend, from Loops, the `/switch` API
- **API reference:** made from the contract
- **Reference:** errors, scopes, limits, glossary (made from the contract)
- **Account:** plans and billing, team and roles, security, support
- **Changelog**

## Look

The theme maps the AltSend design system onto Fumadocs' color settings, so the docs match the app and marketing site.

- Airmail blue (`brand`) for links, the main button and focus rings. Cool slate greys for everything else.
- Instrument Sans for text, JetBrains Mono for code. Fonts are bundled at build, so readers' browsers never call Google.
- Code blocks stay dark in both themes, as the design system says.
- Anything about agents uses postmark violet callouts, and always says a person approves.
- Light and dark both checked for WCAG 2.2 AA.
- No logo is invented. The name sits next to the small airmail-stripe stamp.

## Search

Fumadocs' built-in search, made at build time and run in the reader's browser. No paid service and no server. It suits a site of a few hundred pages. If the site grows much larger, Algolia DocSearch (free for docs sites) is the next step.

## API reference

- Made by `fumadocs-openapi` from `contract/openapi.json` at build time. Pages are generated in memory, so nobody can edit them by hand.
- Each route shows its scope, request fields, answer, every error code, and examples in curl, JavaScript, Python and Go.
- **No "Try it" playground at launch.** The API is for servers and agents and has no browser access (CORS), and a playground would put a real API key in the browser.
- Only routes the app marks as `live` or `beta` appear. A `planned` route is never shown as working.

## Files for AI tools

- `/llms.txt`: a list of every page with its one-line description.
- `/llms-full.txt`: the whole site in one Markdown file (split per section if it grows).
- A Markdown copy of every page, with "Copy Markdown" and "Open in AI app" buttons on each page.
- API pages include the route's schema in their Markdown copy.
- Later, if wanted: a small Worker so an AI agent that asks for Markdown gets it at the normal page address.

## SEO

A sitemap, `robots.txt`, a canonical address on every page, a social image per page, and JSON-LD (`TechArticle` and breadcrumbs). `robots.txt` follows your decision on AI crawlers from the blog report (still open). Until then it allows all.

## Versions

No versioned docs at launch. The API is versioned in its address (`/v1`). If a `/v2` ever comes, it gets its own API reference section from a second OpenAPI file, not a copy of the whole site.

## Hosting on Cloudflare

- The build makes plain files in `out/`. Cloudflare serves them from a Worker named `altsend-docs`, with no code running.
- **Cloudflare Workers Builds** connects to the repo: it builds `main` and puts it live, and builds every pull request as a preview link posted on the pull request.
- Preview links **locked with Cloudflare Access**, so pages about features that are not live yet stay private.
- Security headers: a strict content policy (no outside scripts), plus the usual safe headers. No tracking scripts or chat widgets.
- Rolling back is one click in the Cloudflare dashboard.

## Keeping the docs and the app in step

This is the part that answers your worry, so it has four layers.

1. **The app makes the facts.** A script in the app repo writes the contract bundle from the code: `openapi.json` from the same Zod schemas that check every request, plus error codes, scopes, MCP tools, limits and the glossary. App CI fails if someone changes a route and forgets to rebuild the bundle, the same way it already guards database migrations.
2. **The docs copy them only after the app is live.** When the app's production deploy succeeds and the bundle changed, a job opens a pull request in the docs repo: `Sync API contract from app <commit>`. So the docs never describe something before it ships.
3. **The docs check every page against them.** CI fails if a page names a route, error code, scope or MCP tool that is not in the bundle, if a code example sends a field the API would refuse, or if someone edited the bundle by hand. A number such as the page size limit is pulled from the bundle, never typed.
4. **Generated where possible.** The API reference, error table, scope table, MCP tool list and limits are all made from the bundle. People write only the explanations and guides.

The app-side changes are listed in `APP-REPO-CHANGES.md` in the zip. They are not for now: they wait for your yes and for the detailed content plan.

## Branches and who merges

Same rule as AltPress: every feature or fix on its own branch, a pull request into `main`, you merge, Cloudflare deploys `main`, then the branch is deleted. As in the app repo, a guard hook stops coding agents from committing or pushing on `main`, merging, deploying by hand or editing the contract files, and a ship skill walks them through the branch, pull request and deploy steps. Pages about sending, DNS, deliverability, security and agents get a second look from an engineer.

One limit from the security review: on GitHub's free plan for private repos, GitHub cannot enforce "only Mridu merges". Until that changes, the rule is kept by the agents' instructions, not by GitHub.

## Starter files in the zip

- `.claude/`: the guard hook (`hooks/guard.mjs`, tried on sample commands), and the `ship` and `log-session` skills
- `README.md`, `CLAUDE.md` (rules for coding agents), `AGENTS.md` (for other agents, with Fumadocs doc links), `CONTRIBUTING.md`, pull request template
- `docs/SETUP.md`: nine steps from an empty repo to a working site, each with a check
- `docs/DEPLOYMENT.md`, `docs/SYNC.md`, `docs/WRITING.md`, `docs/DECISIONS.md`, `docs/ROADMAP.md`, `docs/SESSION_LOG.md`
- `wrangler.jsonc`, `public/_headers`, `.github/workflows/ci.yml` (actions pinned to exact versions), `app/global.css` (theme), `lib/shared.ts`
- `content/docs/` skeleton (sidebar order only, no content), `contract/README.md`, `snippets/README.md`
- `APP-REPO-CHANGES.md` (for the app repo, later)

## Choices for you

1. **Separate repo or a folder in the app repo?** Decided: its own repo, `altsend-docs` (Mridu, 29 Dec 2026).
2. **How Cloudflare deploys:** Workers Builds (my pick, no Cloudflare key stored in GitHub) or a GitHub Actions job like the app uses.
3. **Preview links:** locked with Cloudflare Access (my pick) or open to anyone with the link.
4. **API "Try it" playground:** off at launch (my pick), or on, which needs browser access added to the API.
5. **Repo visibility:** private now and public at launch (my pick), or private for good.
6. **App repo changes:** add the contract bundle and the sync job to the app repo (my pick: yes, before the API pages are built). This is app work, so it needs your yes.

## What I could not check

- Nothing was built. The config files follow the official static template and Cloudflare's docs as of today, but the first build may need small fixes. `docs/SETUP.md` says to check each step.
- Fumadocs 17 is two weeks old, so its docs may change. The agent files point to Fumadocs' live docs for that reason.
- The exact class names for code block styling and the dark theme switch need checking against the installed version.
- The domain is not fixed, so all addresses say `docs.<domain>`.

## Sources

- [Fumadocs: deploying](https://fumadocs.dev/docs/deploying)
- [Fumadocs: static build](https://www.fumadocs.dev/docs/deploying/static)
- [Fumadocs: OpenAPI](https://fumadocs.dev/docs/integrations/openapi)
- [Fumadocs: OpenAPI proxy](https://fumadocs.dev/docs/ui/openapi/proxy)
- [Fumadocs: AI and llms.txt](https://fumadocs.dev/docs/integrations/llms)
- [Fumadocs: static search](https://fumadocs.dev/docs/headless/search/orama)
- [Fumadocs blog (v17 on 11 Dec 2026)](https://www.fumadocs.dev/blog)
- [Cloudflare: Workers static assets](https://developers.cloudflare.com/workers/static-assets/)
- [Cloudflare: Worker Previews](https://developers.cloudflare.com/changelog/post/2026-09-22-worker-previews/)
- [Cloudflare: Workers Builds branch builds](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/)
- [Cloudflare: Next.js on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
