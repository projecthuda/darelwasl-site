import { PageHero } from "@/components/PageHero";
import { independenceLine, logos } from "@/lib/logos";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Picture and Logo Credits",
  description:
    "The photographers and licences behind the pictures of Riyadh on this site, and where each authority’s logo comes from.",
  path: "/credits",
});

export default function CreditsPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Home", path: "/" },
          { name: "Credits", path: "/credits" },
        ]}
        title="Picture and logo credits"
        compact
      />
      <section className="section">
        <div className="wrap twocol">
          <div id="photo-credits">
            <h2 className="credits-head">Picture credits</h2>
            <p className="muted mt-16">
              Photographs of Riyadh used on this site, from Wikimedia Commons. Our thanks to the photographers. The
              printed guides and checklists are our own pictures.
            </p>
            <ul className="credits mt-24">
              {Object.values(photos).map(({ credit }) => (
                <li key={credit.source}>
                  <strong>
                    <a href={credit.source} rel="noopener">
                      {credit.title}
                    </a>
                  </strong>{" "}
                  by {credit.author}, licensed{" "}
                  <a href={credit.licenceUrl} rel="license noopener">
                    {credit.licence}
                  </a>
                  . {credit.changes}
                </li>
              ))}
            </ul>
          </div>
          <div id="logo-credits">
            <h2 className="credits-head">Logos on this site</h2>
            <p className="muted mt-16">
              {independenceLine} Each is shown as its owner publishes it, trimmed only of empty margin.
            </p>
            <ul className="credits mt-24">
              {Object.values(logos).map((l) => (
                <li key={l.id}>
                  <strong>{l.name}</strong>, from{" "}
                  <a href={l.source} rel="noopener">
                    {l.publisher}
                  </a>
                  .
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
