import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand, ServiceRows } from "@/components/Sections";
import { getBusiness, getConnectingServices } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, serviceGraph } from "@/lib/seo";

const description =
  "Document attestation and Arabic translation, trademark registration and investor or premium residency pathways in Saudi Arabia, alongside your company setup.";

export const metadata = pageMetadata({
  title: "Attestation, Trademarks & Residency in KSA",
  description,
  path: "/saudi/more-services",
});

export default async function MoreServicesPage() {
  const [services, business] = await Promise.all([getConnectingServices(), getBusiness()]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: "More services", path: "/saudi/more-services" },
  ];
  return (
    <>
      <JsonLd
        graph={[
          ...services.map((s) =>
            serviceGraph({
              name: s.title,
              description: s.summary,
              path: `/saudi/more-services#${s.id}`,
              serviceType: s.title,
            }),
          ),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero
        trail={trail}
        title="Connecting services for your Saudi company"
        lede="Services you can add during setup or at any point after you open: document attestation and translation, trademark registration, and investor or premium residency."
        image="kafd-metro"
        focus="40% 50%"
      />
      <section className="section">
        <div className="wrap">
          <ServiceRows items={services} />
          <p className="small-note mt-32">Availability depends on your case. General information, not legal advice.</p>
        </div>
      </section>
      <CtaBand business={business} />
    </>
  );
}
