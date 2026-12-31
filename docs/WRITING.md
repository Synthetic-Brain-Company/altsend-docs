# Writing style

**Status: Proposed.**

## Voice

- Talk to the reader as "you". Talk about the product as "AltSend", never "we" inside a how-to.
- Plain words and short sentences. One idea per sentence. A new developer should follow the page without help.
- US spelling (design system rule DS4).
- Say what to do first, then why. Put the command or code right after the sentence that asks for it.
- No marketing words inside the docs: no "seamless", "powerful", "effortless", "blazing fast". The marketing site sells; the docs explain.
- No signs of AI-written text. The blog's anti-slop check (`altsend-blog-writer/scripts/slop_check.py`) can run on docs pages in warn-only mode (proposed).

## Names

- "AltSend" is one word, with a capital A and a capital S. Use `altsend` in code and addresses.
- Never name a supplier or a tool that runs under AltSend (for example the email sending, hosting or database company) on any page, code example or sample answer. Do not describe internal parts or settings.
- The page `content/docs/key-terms/glossary.mdx` follows the app's `docs/GLOSSARY.md`. Add a term there when the app adds one.
- Use the app's terms from its glossary (`contract/glossary.json`): Account, Active contact, Agent, Agent key, Approval request, Broadcast, Hold, Stream, Suppression, Transactional. One term per thing.
- Stream names are lower case in code (`transactional`, `marketing`) and capitalized in headings.

## Page shape

Every page has frontmatter with `title` and `description` (the description is used in search, `llms.txt` and the page's meta description). Keep the description under 160 characters.

| Kind | Shape |
|---|---|
| Quickstart | Goal, what you need, numbered steps, "it worked if...", next steps |
| Guide | One task from start to finish. Numbered steps. Ends with a check. |
| Concept | What it is, why it exists, how it behaves, limits, related pages |
| Reference | Generated from the contract. Until then, the errors and glossary pages are written by hand. |
| Troubleshooting | The symptom as the heading, then cause, then fix |

## Callouts

- `info`: a helpful fact.
- `warn`: something that can cost a send, a domain's reputation or money.
- `error`: something that breaks or is refused.
- Agent callout (violet): anything an agent does, suggests or waits on. Always says a person approves.

## Icons

Icons come from Phosphor only, through `components/icons.tsx`. Use them for menu headings, home page cards and notes about agents or approval. Do not put one on every page.

In a page: `icon={<Icon name="Robot" />}`. In a menu (`meta.json`): `---[Robot]AI agents---`.

## Code examples

- Live in `snippets/`. Import them into the page. Never paste a request body inline.
- Use `example.com` addresses and a fake key in the documented shape. Never a real key.
- Show the answer too, trimmed to the fields that matter.
- Languages at launch: curl, JavaScript (fetch), Python, Go (proposed).
