import type { Metadata } from "next";
import { business } from "@/content/site";
import type { Faq, SetupRoute } from "@/content/types";

const ORG_ID = `${business.url}/#organization`;
const SITE_ID = `${business.url}/#website`;

/** Per-page metadata with a self-referencing canonical and matching social cards. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = path === "/" ? business.url : `${business.url}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${business.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: business.name,
      locale: "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${business.name}: business setup in Saudi Arabia` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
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
      logo: `${business.url}/logo-full.svg`,
      image: `${business.url}/og.png`,
      description: business.description,
      telephone: business.phoneE164,
      email: business.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: business.city,
        addressRegion: business.region,
        addressCountry: business.countryCode,
      },
      areaServed: { "@type": "Country", name: business.countryName },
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
    areaServed: { "@type": "Country", name: business.countryName },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: { "@type": "ContactPoint", telephone: business.phoneE164 },
      serviceUrl: `${business.url}/contact`,
    },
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
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function jsonLd(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
