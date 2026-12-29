// Fails when a page names an API path that is not live or beta in the contract.
// While there is no contract, no page may name an API path at all.
// Not checked yet: error codes, scopes and MCP tool names. Their file shapes are not fixed.
import { readFileSync } from "node:fs";
import { finish, listFiles, readOpenApi } from "./lib.mjs";

const methods = ["get", "put", "post", "patch", "delete"];
const spec = readOpenApi();
const normalize = (path) => path.replace(/\{[^}]*\}|:[A-Za-z_]+/g, "{}").replace(/[/.]+$/, "");
const known = new Set(
  Object.entries(spec?.paths ?? {})
    .filter(([, item]) => methods.some((m) => item[m] && item[m]["x-altsend-status"] !== "planned"))
    .map(([path]) => normalize(path)),
);

// "/v1/..." anywhere, or "/switch..." right after an HTTP method. Plain "/switch/..." is a docs page.
const patterns = [
  /(?<![\w-])(\/v1\/[\w\-{}:/.]*)/g,
  /\b(?:GET|PUT|POST|PATCH|DELETE)\s+(\/switch[\w\-{}:/.]*)/g,
];

const pages = listFiles("content/docs").filter((path) => path.endsWith(".mdx"));
const problems = [];
for (const page of pages) {
  const text = readFileSync(page, "utf8");
  for (const pattern of patterns) {
    for (const [, path] of text.matchAll(pattern)) {
      if (!known.has(normalize(path))) problems.push(`${page} names ${path}, not in the contract`);
    }
  }
}

finish("check:api-refs", problems, `${pages.length} pages`);
