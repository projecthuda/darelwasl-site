import type { MetadataRoute } from "next";
import { activities } from "@/content/activities";
import { business } from "@/content/site";
import { routes } from "@/content/routes";
import { servicePages } from "@/content/service-pages";
import { guides } from "@/content/guides";
import { CONTENT_UPDATED } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number; modified?: string }[] = [
    { path: "/", priority: 1 },
    { path: "/saudi", priority: 0.9 },
    ...routes.map((r) => ({ path: `/saudi/${r.slug}`, priority: 0.9, modified: r.reviewed })),
    { path: "/saudi/licences", priority: 0.9 },
    ...activities.map((a) => ({ path: `/saudi/licences/${a.slug}`, priority: 0.8, modified: a.reviewed })),
    { path: "/setup-plan", priority: 0.9 },
    { path: "/cost-estimate", priority: 0.8 },
    { path: "/renewal-dates", priority: 0.8 },
    { path: "/client-page", priority: 0.6 },
    { path: "/saudi/whats-included", priority: 0.7 },
    ...servicePages.map((s) => ({ path: `/saudi/${s.slug}`, priority: 0.8, modified: s.reviewed })),
    { path: "/guides", priority: 0.7 },
    ...guides.map((g) => ({ path: `/guides/${g.slug}`, priority: 0.7, modified: g.reviewed })),
    { path: "/resources/faqs", priority: 0.6 },
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
    { path: "/credits", priority: 0.1 },
  ];
  return paths.map(({ path, priority, modified }) => ({
    url: path === "/" ? business.url : `${business.url}${path}`,
    lastModified: modified ?? CONTENT_UPDATED,
    priority,
  }));
}
