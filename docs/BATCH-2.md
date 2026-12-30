# AltSend docs, batch 2: contacts and marketing email

7 draft pages, about 4,300 words, and 10 code examples. Every fact was checked against the app repo at main `38ee5ad` (30 Dec 2026). Every page is marked `status: draft` with a Draft notice, because nothing is live yet.

## Pages

| File | Page |
|---|---|
| content/docs/concepts/streams.mdx | Streams |
| content/docs/concepts/contacts-and-active-contacts.mdx | Contacts and consent |
| content/docs/guides/lists.mdx | Lists |
| content/docs/guides/import-contacts.mdx | Import contacts |
| content/docs/concepts/suppressions.mdx | Suppressions and unsubscribe |
| content/docs/concepts/auto-pause.mdx | Auto-pause |
| content/docs/concepts/stats-and-usage.mdx | Stats and usage |

Also: `meta.json` (root, concepts, guides) to show the new pages in the sidebar, and 10 files in `snippets/`.

## How to add it to the repo

1. Make a branch from `main` in altsend-docs.
2. Copy the `altsend-docs/` folder of this batch over the repo root. It replaces the stub pages of the same names.
3. Run `pnpm build` and the checks, then open a PR as usual.

If you add batch 3 too, copy batch 3 after this one. Its meta files are the final ones.

## What I could not confirm

1. Approvals need the dashboard, which is not built. So deleting a list and importing more than 1,000 contacts cannot finish yet. The pages say so.
2. Lifting a pause needs a person in the dashboard. The email and the banner that tell you about a pause are not built either.
3. Marketing bounces are not judged yet (the app waits for broadcast results). The page says only complaints are judged for marketing today.
4. The usage limit is one setting for every account (`ACTIVE_CONTACTS_LIMIT`). Plans, and the 30 marketing emails per contact ceiling, are not in the code, so the pages do not mention the ceiling.
5. The address of the unsubscribe page (the tracking host) is not set yet, so the page names no address.
6. The app has a marketing daily cap setting (`MARKETING_DAILY_CAP`) for the whole service. I left it out because it is not a per-account number you can see or change.
7. A Go and Python example for these routes is not included. Only curl.
