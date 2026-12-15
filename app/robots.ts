import type { MetadataRoute } from "next";
import { business } from "@/content/site";

export const dynamic = "force-static";

// One wildcard rule: search engines and AI assistants can read every page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${business.url}/sitemap.xml`,
  };
}
