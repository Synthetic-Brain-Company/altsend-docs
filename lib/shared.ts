// Status: proposed. Replaces the template's lib/shared.ts.
import { createGetUrl } from "fumadocs-core/source";

export const appName = "Alt Send Docs";
// The docs have their own address (docs.<domain>), so pages sit at the root.
export const docsRoute = "/";
export const docsImageRoute = "/og";

// Fill in when the repo exists. The "Open in GitHub" link only works once the repo is public.
export const gitConfig = {
  user: "Synthetic-Brain-Company",
  repo: "altsend-docs",
  branch: "main",
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.png"];
  return { segments, url: getImageUrl(segments, page.locale) };
}

// The public address, for example https://docs.example.com. The domain is not fixed yet, so it
// comes from the build settings. Without it we leave out canonical links and the sitemap.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
