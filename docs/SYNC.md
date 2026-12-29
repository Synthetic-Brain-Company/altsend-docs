# Keeping the docs and the app in step

**Status: Proposed.** Mridu's rule: we never write something in the docs that the app does not do.

## The idea in one line

The app repo is the source of truth. It publishes a **contract bundle**. The docs repo (`altsend-docs`) copies that bundle and builds the API pages from it. Checks in both repos fail when the two drift.

## 1. The contract bundle (made in the app repo)

The app repo adds a script, `pnpm contract:build`, that writes these files from the code itself:

| File | What it holds | Made from |
|---|---|---|
| `contract/openapi.json` | Every public route under `/v1` and `/switch`: paths, fields, types, scopes, answers, error codes per route | The Hono routes and Zod schemas |
| `contract/errors.json` | Every error code: status, meaning, what to do | The error list in `apps/api` |
| `contract/scopes.json` | Every API key scope and what it allows | The scope list in `packages/core` |
| `contract/mcp-tools.json` | Every MCP tool: name, inputs, whether it needs approval | `packages/mcp` |
| `contract/limits.json` | Public limits and defaults, such as page size and request size | Settings defaults |
| `contract/glossary.json` | The terms from `docs/GLOSSARY.md` | The glossary |
| `contract/SOURCE.json` | App commit, build time, and a hash of every file above | The script |

Each route in `openapi.json` carries `x-altsend-status`: `live`, `beta` or `planned`. The docs show `live` and `beta` (with a beta badge) and never document `planned`.

In the app repo, CI runs `pnpm contract:check`. It fails when the code changed and the bundle was not rebuilt, the same way `pnpm db:check` guards migrations. A test also checks that every route the Hono app answers is in `openapi.json`, and the other way round.

The detail for the app side is in `docs/APP-REPO-CHANGES.md`. It goes to the app repo later, with Mridu's yes.

## 2. Getting the bundle into the docs repo

1. The app's deploy workflow finishes **successfully** in production.
2. Only then, if `contract/` changed, a job opens a pull request in the `altsend-docs` repo: "Sync API contract from app <commit>". It replaces `contract/` and nothing else.
3. Docs CI runs on that pull request. If a page now says something the app no longer does, CI fails and names the page.
4. Someone fixes those pages in the same pull request. Mridu merges.

Waiting for the app deploy means the docs never describe a feature before it is live. The gap the other way (app live, docs not yet merged) is shown on the site: the API reference footer says which app commit it matches.

The job needs a token that can open pull requests in the docs repo only: a GitHub App installed on the docs repo, or a fine-grained token limited to it (contents and pull requests, write). Mridu makes it. It is never stored in the docs repo.

## 3. Checks in the docs repo

| Script | Fails when |
|---|---|
| `check:contract` | A file in `contract/` does not match the hash in `SOURCE.json` (someone edited it by hand). |
| `check:api-refs` | A page names a `/v1` or `/switch` path, an error code, a scope or an MCP tool that is not in the contract, or names a `planned` one. It scans MDX text and code. |
| `check:snippets` | A request example in `snippets/` does not match the operation's schema in `openapi.json` (unknown field, missing required field, wrong type, wrong method). Offline, no calls to the API. |
| `check:coverage` | A `live` route, error code or scope has no page that mentions it (warning at first, error after launch). |
| `check:links` | A link inside the built site goes nowhere. |
| `build` | Fumadocs or MDX cannot build a page. |

## 4. What is generated and what is written

| Generated from the contract (never edited) | Written by people |
|---|---|
| API reference pages | Quickstart, guides, concepts |
| Error code table | Explanations of why and when |
| Scope table | Examples (but checked against the contract) |
| MCP tool list | Agent and approval guides |
| Limits table | Deliverability guides |

A written page that needs a value from the contract (for example the most items in a page) imports it from `contract/limits.json` with a small `<ContractValue>` component, so the number is never typed by hand.

## 5. Later (not at launch)

- A nightly job that runs every snippet against a test account on a staging API.
- A Markdown answer for agents that send `Accept: text/markdown`, through a small Worker.
