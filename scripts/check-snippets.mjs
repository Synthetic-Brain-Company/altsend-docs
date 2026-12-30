// Each snippet must name an operation that exists: "// operation: POST /v1/..." (or "# operation:").
// Checking the request body against the schema is not written yet. It needs a real contract.
// Until then a snippet fails, unless there is no contract yet and only draft pages use it. Then it
// is a warning (docs/DECISIONS.md D-013).
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { finish, isDraft, listFiles, readOpenApi } from "./lib.mjs";

const snippets = listFiles("snippets").filter((path) => !path.endsWith("README.md"));
const spec = readOpenApi();
const problems = [];
const warnings = [];
const pages = listFiles("content/docs")
  .filter((path) => path.endsWith(".mdx"))
  .map((path) => readFileSync(path, "utf8"));
const usedByDraftsOnly = (file) => {
  const users = pages.filter((text) => text.includes(`snippets/${basename(file)}<`));
  return users.length > 0 && users.every(isDraft);
};

for (const file of snippets) {
  const match = readFileSync(file, "utf8").match(/operation:\s*([A-Z]+)\s+(\S+)/);
  if (!match) problems.push(`${file}: no "operation: METHOD /path" line`);
  else if (!spec)
    (usedByDraftsOnly(file) ? warnings : problems).push(
      `${file}: there is no contract to check it against`,
    );
  else if (!spec.paths?.[match[2]]?.[match[1].toLowerCase()])
    problems.push(`${file}: ${match[1]} ${match[2]} is not in the contract`);
  else problems.push(`${file}: the request body check is not written yet (docs/SYNC.md)`);
}

finish(
  "check:snippets",
  problems,
  `${snippets.length} snippets, ${warnings.length} draft warnings`,
  warnings,
);
