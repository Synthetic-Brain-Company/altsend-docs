# contract/

**Read-only.** The files here are copied from the app repo by the sync pull request ("Sync API contract from app <commit>"). Never edit them by hand. `pnpm check:contract` fails if anything here does not match `SOURCE.json`.

Expected files (when the app starts making them): `openapi.json`, `errors.json`, `scopes.json`, `mcp-tools.json`, `limits.json`, `glossary.json`, `SOURCE.json`. See `docs/SYNC.md`.

Until then this folder holds only this README, and the API reference is empty. Do not write a placeholder `openapi.json` by hand.
