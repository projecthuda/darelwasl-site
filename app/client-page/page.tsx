import { ClientPageDemo } from "@/components/ClientPageDemo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { breadcrumbGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Follow Your Company Setup Online: Try a Client Page",
  description:
    "Every client of Wasl Arabia gets a private page that shows which step the company is on, which papers are missing and what comes next. Try an example.",
  path: "/client-page",
});

const facts = [
  {
    title: "Only you can open it",
    detail: "We send you a private link on WhatsApp. You choose a PIN the first time you open it.",
  },
  {
    title: "Nothing to install",
    detail: "It opens in the browser of any phone or computer. You add a paper with the camera or as a PDF.",
  },
  {
    title: "Money is on it too",
    detail: "Our proposal, which you can accept there, what is still to pay, and your receipts.",
  },
  {
    title: "Passports go another way",
    detail: "We ask for passports, iqamas and IDs on WhatsApp. The page does not take them.",
  },
];

export default function ClientPagePage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Your client page", path: "/client-page" },
  ];
  return (
    <>
      <JsonLd graph={[breadcrumbGraph(trail)]} />
      <PageHero
        trail={trail}
        title="See where your company stands, any day"
        lede="Each of our clients gets a page like the one below. Try it. The company on it is made up, but the page works like the real one."
        compact
      />
      <section className="section" aria-label="An example of a client’s page">
        <div className="wrap">
          <ClientPageDemo />
        </div>
      </section>
      <section className="section section--sky">
        <div className="wrap">
          <div className="section-head">
            <h2>What else to know about it</h2>
          </div>
          <ul className="promises">
            {facts.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        heading="Want to see your company there?"
        body="Tell us what you want to open. After the first call you get a written checklist, and your page once we start."
      />
    </>
  );
}
