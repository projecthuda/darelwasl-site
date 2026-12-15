import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { getBusiness, getHowWeWork, getPromises } from "@/lib/content";
import { breadcrumbGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Dar El Wasl | Business Setup in Riyadh",
  absoluteTitle: true,
  description:
    "Dar El Wasl is a Riyadh-based business setup firm. We turn Saudi company setup into a written plan and a clear sequence, in English, Arabic or Urdu.",
  path: "/about",
});

const whatWeDo = [
  "Help you choose the right setup route for your case",
  "Turn the consultation into a written requirements checklist and a clear next step",
  "Coordinate formation and activation, then hand off cleanly for banking, accounting and baseline compliance",
];

const principles = [
  { title: "Clarity and sequencing", detail: "The correct order reduces delays and rework." },
  { title: "Written and reviewable", detail: "Requirements you can check, and clear next steps." },
  { title: "No overpromising", detail: "Timelines and deliverables are confirmed once we review your inputs and scope." },
  { title: "Specialists when needed", detail: "We coordinate specialist opinions through licensed partners when your case needs them." },
];

export default async function AboutPage() {
  const [business, steps] = await Promise.all([getBusiness(), getHowWeWork(), getPromises()]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];
  return (
    <>
      <JsonLd graph={[breadcrumbGraph(trail)]} />
      <PageHero
        trail={trail}
        title="We turn Saudi setup into a clear plan"
        lede="Dar El Wasl is based in Riyadh and works across Saudi Arabia. We take the inputs, set the sequence, and hand you something you can act on, in English, Arabic or Urdu."
      />

      <section className="section">
        <div className="wrap twocol">
          <h2>What we do</h2>
          <ul className="bullets">
            {whatWeDo.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="section-head">
            <h2>How an engagement runs</h2>
          </div>
          <ol className="strip" style={{ maxInlineSize: 640 }}>
            {steps.map((s, i) => (
              <li key={s.title} data-line="blue" data-shared={i === 0 || i === steps.length - 1}>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What we hold ourselves to</h2>
          </div>
          <ul className="promises">
            {principles.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand business={business} />
    </>
  );
}
