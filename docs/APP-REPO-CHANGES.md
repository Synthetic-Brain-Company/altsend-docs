# Changes the app repo needs for docs sync

**Status: Proposed. Not for now.** This goes to the app repo (`altsend`) only after Mridu says yes. It is here so the docs plan and the app plan match.

## Why

The app has no OpenAPI file today (its decision log says so). `docs/API.md` is the hand-written contract. Docs built from a hand-written file can drift from the code. The fix is a file made from the code.

## 1. Describe routes with schemas the code already uses

The API uses Hono and Zod. Add OpenAPI descriptions next to each route, from the same Zod schemas that check requests, so the description cannot differ from the check. Options: `@hono/zod-openapi` or `hono-openapi` (both work with Hono and Zod; pick in a decision entry). Zod 4 can also turn a schema into JSON Schema by itself.

Each operation gets: summary, description, scope, request schema, every answer and every error code, and `x-altsend-status` (`live`, `beta`, `planned`).

## 2. `pnpm contract:build` and `pnpm contract:check`

- `contract:build` writes `contract/` (see `docs/SYNC.md` in `altsend-docs` for the list of files) and `SOURCE.json` with the commit and file hashes.
- `contract:check` fails in CI when the code changed and `contract/` was not rebuilt.
- A test: every route the Hono app answers is in `openapi.json`, and every operation in `openapi.json` is answered by the app.

## 3. Sync job

After the production deploy workflow succeeds, and only if `contract/` changed, a job opens a pull request in the `altsend-docs` repo that replaces its `contract/` folder. It uses a token that can only write to the docs repo. Mridu makes that token.

## 4. Update the app's CLAUDE.md

The app's CLAUDE.md lists "Astro site and docs" under front ends and Phase 6. Record a decision: the docs moved to their own Fumadocs repo, `altsend-docs` (29 Dec 2026); `apps/site` stays the marketing site.

## 5. Keep `docs/API.md`

It stays the human-written contract and the place for decisions. A check can compare its route list with `openapi.json` so the two never disagree.
