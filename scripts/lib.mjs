// Shared helpers for the docs checks.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function listFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

export const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

// The API contract, or null while the app repo does not make it yet.
export function readOpenApi() {
  return existsSync("contract/openapi.json") ? readJson("contract/openapi.json") : null;
}

// A page is a draft when its frontmatter says so.
export function isDraft(text) {
  const frontmatter = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  return /^status:\s*draft\s*$/m.test(frontmatter);
}

export function finish(name, problems, summary, warnings = []) {
  for (const warning of warnings) console.warn(`${name}: warning (draft): ${warning}`);
  for (const problem of problems) console.error(`${name}: ${problem}`);
  if (problems.length > 0) process.exit(1);
  console.log(`${name}: ok (${summary})`);
}
