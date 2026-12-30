// Fails when something readers see names a company or tool that AltSend runs on.
// The rule is in CLAUDE.md and docs/DECISIONS.md D-015.
import { existsSync, readFileSync } from "node:fs";
import { finish, listFiles } from "./lib.mjs";

// The word may touch digits, "_", "-" or "." (as in an error code or a DNS value), but not letters.
const banned =
  /(?<![a-z])(amazon(?:ses|aws)?|aws|ses|sns|sqs|dynamodb|cloudflare|wrangler|hyperdrive|neon|planetscale|supabase|postgres(?:ql)?)(?![a-z])/gi;

// Pages that may name one of these as the reader's own tool, not ours.
// Example: "content/docs/deliverability/dns-host-guides.mdx": ["cloudflare"]
const allowed = {};

const files = [
  ...listFiles("content/docs"),
  ...listFiles("snippets"),
  // The API reference pages are built from this file.
  ...(existsSync("contract/openapi.json") ? ["contract/openapi.json"] : []),
];

const problems = [];
for (const file of files) {
  const ok = allowed[file] ?? [];
  const lines = readFileSync(file, "utf8").split("\n");
  for (const [index, line] of lines.entries()) {
    for (const [, word] of line.matchAll(banned)) {
      if (!ok.includes(word.toLowerCase())) {
        problems.push(
          `${file}:${index + 1} names "${word}". Readers must not see what AltSend runs on.`,
        );
      }
    }
  }
}

finish("check:names", problems, `${files.length} files`);
