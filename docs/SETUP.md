# Setup: from an empty repo to a working site

**Status: Proposed.** Follow these steps in order. Each step ends with a check. Stop and ask Mridu if a check fails.

Checked against Fumadocs on 29 Dec 2026: `fumadocs-ui` and `fumadocs-core` 17.0.7, `fumadocs-mdx` 16.1.7, `fumadocs-openapi` 13.0.3, `next` 16.5.3, `create-fumadocs-app` 16.3.37. Versions move fast. Use the newest patch of the same major, and pin exact versions.

## Step 0. Make the repo

Mridu makes an empty private repo named `altsend-docs` in the same GitHub organization as the app, with `main` as the default branch. Agents do not create repos.

The first change goes on a branch too (`chore/scaffold`), with a pull request into `main`, so the guard hook and the flow work from day one. Copy `.claude/` from this starter first, so the guard runs while you build.

## Step 1. Start from the official static template

Fumadocs ships a template made for static export: `+next+fuma-docs-mdx+static`. It already has static search, `llms.txt`, `llms-full.txt`, a Markdown copy of each page and OG images, all built at build time.

```
pnpm create fumadocs-app
```

Pick: Next.js, Fumadocs MDX, the **static** option, pnpm. Then copy this starter's files on top, `.claude/` included (they replace the template's README, AGENTS.md, `app/global.css` and `lib/shared.ts`).

**Check:** `pnpm dev` shows the template site; `pnpm build` writes `out/`.

## Step 2. Serve the docs at the root

The docs live on their own address, `docs.<domain>`, so pages sit at `/quickstart`, not `/docs/quickstart`.

- In `lib/shared.ts`, `docsRoute` is `/` (done in this starter).
- Move `app/docs/[[...slug]]` to `app/[[...slug]]` and `app/docs/layout.tsx` to `app/(docs)/layout.tsx`, or keep the folders and add a rewrite. Use the way the current Fumadocs docs show for a root base URL.
- Remove the template's `(home)` page. The welcome page is `content/docs/index.mdx`.

**Check:** `/` shows the welcome page; `/get-started/quickstart` works (the address follows the folder); `/llms.txt` lists pages without `/docs`.

## Step 3. Apply the Alt Send look

- `app/global.css` in this starter maps the design system tokens to Fumadocs' color variables. Copy `tokens.css` from the design system into `app/tokens.css`.
- Fonts with `next/font/google` (self-hosted at build, no request to Google at runtime): Instrument Sans for text, JetBrains Mono for code. Instrument Serif only for the welcome page title, if at all.
- Code blocks stay dark in both themes (`code-bg`), as in the design system.
- Name in the top bar: "Alt Send Docs" set in Instrument Sans 600 with the small airmail-stripe stamp. No invented logo.
- Agent content (MCP, agent keys, approvals) uses violet (`agent`) callouts. Approve buttons in screenshots stay brand blue.

**Check:** light and dark both pass WCAG 2.2 AA (run axe on the built site).

## Step 4. Add the contract and the API reference

1. Create `contract/` with the files described in `docs/SYNC.md`. Until the app makes them, keep only `contract/README.md`. Do not write a hand-made `openapi.json`.
2. Install `fumadocs-openapi`. Follow https://fumadocs.dev/docs/integrations/openapi. Point `input` at `./contract/openapi.json`.
3. Use `staticSource()` (pages made in memory at build) rather than writing MDX files, so nobody can edit them by hand.
4. Turn the playground off: `playground: { enabled: false }` (proposed). Show request examples instead (curl, JavaScript, Python, Go).
5. Show the response schemas and every error code per route.

**Check:** with a sample `openapi.json` from the app, `/api-reference` lists every operation, and `pnpm build` still writes a fully static `out/`.

## Step 5. AI and search files

The template already adds them. Confirm:

- `/llms.txt`: a list of every page with a one-line description.
- `/llms-full.txt`: every page in one Markdown file. Add one per top section if it gets large.
- `/llms.mdx/<page>.md`: each page as Markdown. The "Copy Markdown" and "Open in" buttons point here.
- API pages: their Markdown copy includes the operation's schema as JSON.
- Search: static Orama index, English.

**Check:** `curl` each file on the preview link.

## Step 6. SEO

- `app/sitemap.ts` and `app/robots.ts` as static metadata routes.
- `robots.txt` follows Mridu's decision on AI crawlers (blog report choice 1, still open). Until then: allow all.
- Each page: title, description, canonical URL on `docs.<domain>`, OG image (template makes one per page).
- JSON-LD: `TechArticle` on every page and `BreadcrumbList` from the sidebar path.

## Step 7. Checks and CI

Add the scripts in `CLAUDE.md` ("Commands") and `.github/workflows/ci.yml`. Specs for the check scripts are in `docs/SYNC.md`.

## Step 8. Cloudflare

Follow `docs/DEPLOYMENT.md`.

## Step 9. Page skeleton

Create the folders and `meta.json` files from `content/docs/` in this starter. Pages stay as titles and one-line descriptions until the content plan (from the app repo) is done. Do not write product content from memory.
