# AltSend docs, batch 3: agents, approvals and broadcasts

6 draft pages, about 4,500 words, and 7 code examples. Checked against the app repo at main `38ee5ad` (30 Dec 2026). Every page is marked `status: draft`.

It also has fixes for 3 batch 1 pages, because the app moved on since batch 1.

## Pages

| File | Page |
|---|---|
| content/docs/agents-and-mcp/how-agents-work.mdx | How agents work |
| content/docs/agents-and-mcp/agent-keys.mdx | Agent keys (scopes, approval mode, daily limit, kill switch, key swap) |
| content/docs/agents-and-mcp/limits.mdx | What agents cannot do |
| content/docs/concepts/approvals.mdx | Approvals |
| content/docs/concepts/activity-log.mdx | Activity log |
| content/docs/guides/send-a-broadcast.mdx | Send a broadcast |

## Fixes to batch 1

| File | What changed |
|---|---|
| get-started/verify-a-domain.mdx | Senders can now be made, renamed and removed. The old "no route to make a sender" notice is gone. |
| get-started/api-keys.mdx | New short part on swapping a key, with a link to Agent keys |
| reference/errors.mdx | New codes: `key_expired`, `invalid_key_expiry`, `key_not_active`, sender codes, and short tables for contacts, lists, broadcasts and approvals |

Also: final `meta.json` files (root, concepts, guides, agents-and-mcp) and 7 files in `snippets/`.

## How to add it to the repo

1. Add batch 2 first (or at the same time).
2. Copy the `altsend-docs/` folder of this batch over the repo root.
3. Delete these two stubs. Agent keys now covers both:
   - content/docs/agents-and-mcp/approval-modes.mdx
   - content/docs/agents-and-mcp/kill-switch.mdx
4. Keep the `mcp-server.mdx` stub. It is left out of the sidebar until the MCP server is built.
5. Run `pnpm build` and the checks, then open a PR.

## What I could not confirm

1. Nobody can approve yet: the dashboard is not built. So a broadcast cannot be sent yet. The pages say so.
2. The MCP server and the built-in agents are empty packages in the app. The pages call them planned and describe nothing about how they will work, except the rule that a key never reaches the AI model.
3. `release_hold` and `merge_data` exist as approval kinds, but no route uses them. Held sends are not built. The pages list them as planned.
4. When a broadcast send answers `queued: false`, the app docs say "a later piece" queues the emails again. I could not find that job, so treat that line as a promise.
5. How long an approval waits before it expires is a setting that may be off. The pages give no time.
6. The list of activity log actions is partial. The app has no full list yet.
7. There are no webhooks, so an agent has to read an approval again to see the decision. The page says so.
8. A person swapping a key that has `keys:write` needs the dashboard, which is not built.
