import type { MetadataRoute } from "next";
import { business } from "@/content/site";
import { IS_PREVIEW } from "@/lib/deploy";

export const dynamic = "force-static";

// One wildcard rule: search engines and AI assistants can read every page.
// A preview build (GitHub Pages) blocks everything so it never competes with waslarabia.com.
export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${business.url}/sitemap.xml`,
  };
}
