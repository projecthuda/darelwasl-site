import type { MetadataRoute } from "next";
import { business } from "@/content/site";
import { routes } from "@/content/routes";
import { CONTENT_UPDATED } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/saudi", priority: 0.9 },
    ...routes.map((r) => ({ path: `/saudi/${r.slug}`, priority: 0.9 })),
    { path: "/saudi/activation", priority: 0.8 },
    { path: "/saudi/pro-services", priority: 0.8 },
    { path: "/saudi/more-services", priority: 0.7 },
    { path: "/resources/faqs", priority: 0.6 },
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
  ];
  return paths.map(({ path, priority }) => ({
    url: path === "/" ? business.url : `${business.url}${path}`,
    lastModified: CONTENT_UPDATED,
    priority,
  }));
}
