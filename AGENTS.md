# Agents

This file is for AI coding agents that are not Claude, working in the `altsend-docs` repo. The rules are in `CLAUDE.md`. Read it first and follow it.

The guard hook in `.claude/hooks/guard.mjs` only runs inside Claude Code. You must keep the same rules yourself:

- Never commit or push to `main`. Every change on its own branch (`docs/<topic>` or `fix/<topic>`), with a pull request into `main`.
- Never merge or approve a pull request. Only Mridu merges.
- Never deploy, preview, roll back or change Cloudflare settings by hand. Cloudflare Workers Builds deploys `main`.
- Never edit `contract/` or `content/docs/api-reference/`. They come from the app repo.
- pnpm only. Ask before adding or upgrading a dependency.
- No secrets, real keys or real customer data anywhere.

At the end of a session, follow the steps in `.claude/skills/ship/SKILL.md` and `.claude/skills/log-session/SKILL.md`.

This site is built with [Fumadocs](https://fumadocs.dev) on Next.js. Fumadocs' APIs may differ from your training data, so check its current docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/next/upgrade.md
- Every page: https://fumadocs.dev/llms.txt
