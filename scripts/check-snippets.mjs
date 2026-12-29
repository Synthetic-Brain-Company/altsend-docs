// Each snippet must name an operation that exists: "// operation: POST /v1/..." (or "# operation:").
// Checking the request body against the schema is not written yet. It needs a real contract.
// Until then this check fails as soon as a snippet exists, so nothing passes unchecked.
import { readFileSync } from "node:fs";
import { finish, listFiles, readOpenApi } from "./lib.mjs";

const snippets = listFiles("snippets").filter((path) => !path.endsWith("README.md"));
const spec = readOpenApi();
const problems = [];

for (const file of snippets) {
  const match = readFileSync(file, "utf8").match(/operation:\s*([A-Z]+)\s+(\S+)/);
  if (!spec) problems.push(`${file}: there is no contract to check it against`);
  else if (!match) problems.push(`${file}: no "operation: METHOD /path" line`);
  else if (!spec.paths?.[match[2]]?.[match[1].toLowerCase()])
    problems.push(`${file}: ${match[1]} ${match[2]} is not in the contract`);
  else problems.push(`${file}: the request body check is not written yet (docs/SYNC.md)`);
}

finish("check:snippets", problems, "no snippets yet");
