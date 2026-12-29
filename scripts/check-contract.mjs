// Fails when a file in contract/ does not match the hash recorded in contract/SOURCE.json.
// Expected shape: { "commit": "...", "files": { "openapi.json": "<sha256>" } }
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { relative } from "node:path";
import { finish, listFiles, readJson } from "./lib.mjs";

const files = listFiles("contract")
  .map((path) => relative("contract", path).replaceAll("\\", "/"))
  .filter((name) => name !== "README.md" && name !== "SOURCE.json");
const hasSource = existsSync("contract/SOURCE.json");
const recorded = hasSource ? (readJson("contract/SOURCE.json").files ?? {}) : {};
const problems = [];

if (!hasSource && files.length > 0) problems.push("contract/SOURCE.json is missing");
for (const name of files) {
  const hash = createHash("sha256")
    .update(readFileSync(`contract/${name}`))
    .digest("hex");
  if (recorded[name] !== hash) problems.push(`contract/${name} does not match SOURCE.json`);
}
for (const name of Object.keys(recorded)) {
  if (!files.includes(name))
    problems.push(`contract/${name} is in SOURCE.json but not in the folder`);
}

finish(
  "check:contract",
  problems,
  files.length ? `${files.length} files match` : "no contract yet",
);
