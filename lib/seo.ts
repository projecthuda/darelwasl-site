import type { Metadata } from "next";
import { business } from "@/content/site";
import type { Activity, Faq, Guide, SetupRoute } from "@/content/types";

const ORG_ID = `${business.url}/#organization`;
const SITE_ID = `${business.url}/#website`;

/** The share card for a page, drawn from its heading and picture by scripts/og.mjs. */
export const shareCard = (path: string) => `/og/${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.jpg`;

/** Per-page metadata with a self-referencing canonical and matching social cards. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  published,
  modified,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  /** "article" for guides, with their publish and review dates. */
  type?: "website" | "article";
  published?: string;
  modified?: string;
}): Metadata {
  const url = path === "/" ? business.url : `${business.url}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${business.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...(type === "article"
        ? { type: "article", publishedTime: published, modifiedTime: modified }
        : { type: "website" }),
      url,
      title: fullTitle,
      description,
      siteName: business.name,
      locale: "en_US",
      images: [{ url: shareCard(path), width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareCard(path)],
    },
  };
}

/** Sitewide entities: the business and the website. */
export function organizationGraph() {
  return [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: business.name,
      alternateName: business.alternateNames,
      url: business.url,
      logo: `${business.url}/logo.png`,
      image: `${business.url}${shareCard("/")}`,
      description: business.description,
      telephone: business.phoneE164,
      email: business.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: business.city,
        addressRegion: business.region,
        addressCountry: business.countryCode,
      },
      areaServed: { "@type": "City", name: business.areaServed },
      knowsLanguage: business.languages.map((l) => l.code),
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: business.phoneE164,
          email: business.email,
          availableLanguage: business.languages.map((l) => l.name),
          areaServed: business.countryCode,
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: business.url,
      name: business.name,
      alternateName: business.alternateNames,
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ];
}

export function breadcrumbGraph(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: t.path === "/" ? business.url : `${business.url}${t.path}`,
    })),
  };
}

export function serviceGraph({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@type": "Service",
    "@id": `${business.url}${path}#service`,
    name,
    description,
    serviceType,
    url: `${business.url}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "City", name: business.areaServed },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: { "@type": "ContactPoint", telephone: business.phoneE164 },
      serviceUrl: `${business.url}/contact`,
    },
  };
}

/** A free tool that runs in the browser. */
export function toolGraph({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@type": "WebApplication",
    "@id": `${business.url}${path}#tool`,
    name,
    description,
    url: `${business.url}${path}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "SAR" },
    provider: { "@id": ORG_ID },
  };
}

export function routeServiceGraph(route: SetupRoute) {
  return serviceGraph({
    name: route.title,
    description: route.summary,
    path: `/saudi/${route.slug}`,
    serviceType: "Business setup",
  });
}

/** Semantic markup for FAQs that are visible on the page. (Google no longer shows FAQ rich results; other engines still read it.) */
export function faqGraph(items: Faq[], path: string) {
  return {
    "@type": "FAQPage",
    "@id": `${business.url}${path}#faq`,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
    })),
  };
}

export function jsonLd(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

/** A guide as an Article: written and reviewed by the firm, with its sources as citations. */
export function articleGraph(g: Guide) {
  const url = `${business.url}/guides/${g.slug}`;
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: g.title,
    description: g.seo.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    datePublished: g.published,
    dateModified: g.reviewed,
    image: `${business.url}${shareCard(`/guides/${g.slug}`)}`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    about: g.seo.primaryKeyword,
    citation: g.sources.map((s) => ({
      "@type": "CreativeWork",
      name: s.title,
      url: s.url,
      publisher: { "@type": "Organization", name: s.publisher },
    })),
  };
}

/** The guides index as a list of articles. */
export function guideListGraph(items: Guide[]) {
  return {
    "@type": "ItemList",
    "@id": `${business.url}/guides#list`,
    itemListElement: items.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${business.url}/guides/${g.slug}`,
      name: g.title,
    })),
  };
}

/** Licence types and industries as a list of pages. */
export function activityListGraph(items: Activity[]) {
  return {
    "@type": "ItemList",
    "@id": `${business.url}/saudi/licences#list`,
    itemListElement: items.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${business.url}/saudi/licences/${a.slug}`,
      name: a.title,
    })),
  };
}
