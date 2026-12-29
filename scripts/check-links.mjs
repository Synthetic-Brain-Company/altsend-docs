// Fails when a link inside the built site goes nowhere. Run after `pnpm build`.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { finish, listFiles } from "./lib.mjs";

const isFile = (path) => existsSync(path) && statSync(path).isFile();
const pages = listFiles("out").filter((path) => path.endsWith(".html"));
const problems = [];
let checked = 0;

if (pages.length === 0) problems.push("out/ has no pages. Run pnpm build first.");

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  // Only real tags: the page data inside <script> repeats links in another form.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  for (const [, url] of markup.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const path = decodeURIComponent(url.split(/[?#]/)[0]);
    const base = join("out", path);
    checked += 1;
    if (![base, `${base}.html`, join(base, "index.html")].some(isFile)) {
      problems.push(`${page} links to ${url}`);
    }
  }
}

finish("check:links", [...new Set(problems)], `${checked} links in ${pages.length} pages`);
