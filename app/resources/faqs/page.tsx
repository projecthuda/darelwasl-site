import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand, FaqList } from "@/components/Sections";
import { getBusiness, getFaqs } from "@/lib/content";
import { breadcrumbGraph, faqGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Saudi Business Setup FAQ",
  description:
    "Answers on company setup in Saudi Arabia: 100% foreign ownership, choosing a route, activation, working remotely, pricing and languages.",
  path: "/resources/faqs",
});

export default async function FaqPage() {
  const [faqs, business] = await Promise.all([getFaqs(), getBusiness()]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/resources/faqs" },
  ];
  return (
    <>
      <JsonLd graph={[faqGraph(faqs, "/resources/faqs"), breadcrumbGraph(trail)]} />
      <PageHero
        trail={trail}
        title="Questions about setting up in Saudi Arabia"
        lede="Short, direct answers. For your own case, send us your activities and ownership."
        image="key"
        focus="60% 50%"
        compact
      />
      <section className="section">
        <div className="wrap wrap--narrow">
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand business={business} heading="Didn’t find your question? Ask it on WhatsApp." />
    </>
  );
}
