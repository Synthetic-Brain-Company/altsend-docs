# snippets/

Every code example on the site lives here, one file per example, named after the operation and language: `send-email.curl.sh`, `send-email.js`, `send-email.py`, `send-email.go`.

Each file starts with a comment naming the operation from `contract/openapi.json`, for example `// operation: POST /v1/emails`. `pnpm check:snippets` reads that line and checks the request against the schema.

Rules: `example.com` addresses only, a fake key in the documented shape, no real data.
