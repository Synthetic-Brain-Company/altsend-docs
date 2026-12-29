#!/usr/bin/env node
// Alt Send docs guard (altsend-docs). Runs before every shell command and file edit Claude makes.
// It enforces the rules in CLAUDE.md so they hold even when the context is full.
//   deny -> exit 2 with a reason on stderr (the action is blocked)
//   ask  -> JSON on stdout (the person is asked to approve)
// Written in Node (no jq) so it works on Windows, macOS and Linux.
// Adapted from the guard in the Alt Send app repo. Status: proposed.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0); // unreadable input: don't block, normal permissions apply
}

const tool = input.tool_name ?? "";
const ti = input.tool_input ?? {};
const cwd = input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();

const deny = (why) => {
  process.stderr.write(`Blocked by Alt Send docs rules: ${why}\n`);
  process.exit(2);
};
const ask = (why) => {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: why,
      },
    }),
  );
  process.exit(0);
};

// The branch the repo is on now, or "" if git can't tell.
const currentBranch = () => {
  try {
    return execFileSync("git", ["branch", "--show-current"], { cwd, encoding: "utf8" }).trim();
  } catch {
    return "";
  }
};

// ---------- Shell commands ----------
if (tool === "Bash" || tool === "PowerShell") {
  const cmd = String(ti.command ?? "");
  const seg = "[^\\n;&|]*"; // stay inside one command segment

  const denyRules = [
    // Cloudflare: Workers Builds deploys main and builds previews. Nobody deploys by hand.
    [new RegExp(`\\bwrangler\\s+deploy\\b(?!${seg}--dry-run)`), "only Cloudflare Workers Builds deploys. Use the ship skill."],
    [/\bwrangler\s+(versions\s+(upload|deploy)|preview)\b/, "previews and versions are made by Cloudflare Workers Builds only."],
    [/\bwrangler\s+(secret|rollback|delete)\b/, "secrets, rollbacks and deletes are done by Mridu in the Cloudflare dashboard."],
    [/\bwrangler\s+(routes?|domains?|custom-domains?)\b/, "addresses and domains are set by Mridu in the Cloudflare dashboard."],
    // Git: every change on its own branch, a PR into main, Mridu merges.
    [new RegExp(`\\bgit\\s+push\\b${seg}[\\s:+](main|master)(?=\\s|$)`), "never push to main. Push your branch and open a PR."],
    [new RegExp(`\\bgit\\s+push\\b${seg}(\\s--force(?!-with-lease)\\b|\\s-f\\b)`), "no force-push. Use --force-with-lease on your own branch only."],
    [new RegExp(`\\bgit\\s+commit\\b${seg}--no-verify\\b`), "don't skip git hooks."],
    [/\bgh\s+pr\s+merge\b/, "only Mridu merges PRs. Tell Mridu the PR is ready."],
    [/\bgh\s+api\b[^\n;&|]*\/merge\b/, "only Mridu merges PRs."],
    [/\bgh\s+pr\s+review\b[^\n;&|]*--approve\b/, "only Mridu approves PRs."],
    [/\bgit\s+branch\s+(-d|-D|--delete)\s+(main|master)\b/, "never delete main."],
    [/\bgit\s+push\b[^\n;&|]*--delete\s+(main|master)\b/, "never delete main."],
    [/(^|[\s;&|(])(npm|npx|yarn|bun)\s/, "this repo uses pnpm only (use pnpm dlx instead of npx)."],
  ];
  for (const [re, why] of denyRules) if (re.test(cmd)) deny(why);

  // No commits or pushes while on main, even without naming it.
  if (/\bgit\s+(commit|push|merge|rebase|cherry-pick)\b/.test(cmd)) {
    const branch = currentBranch();
    if (branch === "main" || branch === "master") {
      deny("you are on main. Make a branch first: git switch -c docs/<topic> (or fix/<topic>).");
    }
  }

  const addsDependency =
    new RegExp(`\\bpnpm\\b${seg}\\sadd\\b`).test(cmd) ||
    new RegExp(`\\bpnpm\\b${seg}\\s(i|install)\\s+(?![-&;|])\\S`).test(cmd) ||
    new RegExp(`\\bpnpm\\b${seg}\\s(up|update|upgrade)\\b`).test(cmd);
  if (addsDependency) ask("Adding or upgrading a dependency needs approval (CLAUDE.md > Stack).");

  process.exit(0);
}

// ---------- File edits ----------
if (tool === "Edit" || tool === "Write" || tool === "MultiEdit") {
  const file = String(ti.file_path ?? "").replace(/\\/g, "/");
  const newText = [
    ti.content,
    ti.new_string,
    ...(Array.isArray(ti.edits) ? ti.edits.map((e) => e?.new_string) : []),
  ]
    .filter(Boolean)
    .join("\n");

  // The contract comes from the app repo. Only the sync PR changes it.
  if (/\/contract\/(?!README\.md$)/.test(file)) {
    deny("contract/ is copied from the app repo and is read-only. If it is wrong, the fix belongs in the app repo (docs/SYNC.md).");
  }

  // The API reference is generated from the contract.
  if (/\/content\/docs\/api-reference\/(?!meta\.json$)/.test(file)) {
    deny("the API reference is generated from contract/openapi.json. Change the app, not these pages.");
  }

  // Never put a real secret in the repo.
  const secretPattern =
    /\b(AKIA[0-9A-Z]{16}|ASIA[0-9A-Z]{16}|sk-ant-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{32,}|re_[A-Za-z0-9_]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/;
  if (secretPattern.test(newText)) {
    deny("this looks like a real key or token. Never put secrets in the repo (CLAUDE.md > Never).");
  }

  // Outside scripts break the "no third-party scripts" rule and the security headers.
  if (/\.(mdx?|tsx?|jsx?|html)$/.test(file) && /<script[^>]+src=["']https?:\/\//i.test(newText)) {
    deny("no scripts from other sites (CLAUDE.md > Never).");
  }

  const protectedPaths = [
    [/\/\.github\/workflows\//, "CI workflow files"],
    [/\/\.claude\/(hooks|settings)/, "the guard rules themselves"],
    [/\/wrangler\.jsonc?$/, "the Cloudflare settings"],
    [/\/public\/_headers$|\/public\/_redirects$/, "the security headers or redirects"],
    [/\/scripts\/check-/, "the docs checks (contract, API references, snippets, links)"],
    [/\/biome\.jsonc?$|\/tsconfig\.json$|\/next\.config\.[cm]?[jt]s$/, "build, lint or TypeScript settings"],
    [/\/app\/robots\.[jt]s$/, "the rules for search and AI crawlers"],
  ];
  for (const [re, what] of protectedPaths) if (re.test(file)) ask(`Editing ${what} needs approval.`);

  process.exit(0);
}

process.exit(0);
