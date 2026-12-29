import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/shared";

export const dynamic = "force-static";

// Allow all crawlers until Mridu decides on AI crawlers (docs/SETUP.md step 6).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteUrl ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
