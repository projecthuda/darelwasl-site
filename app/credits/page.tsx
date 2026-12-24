import { PageHero } from "@/components/PageHero";
import { independenceLine, logos } from "@/lib/logos";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Picture and Logo Credits",
  description: "Where the pictures of Jeddah on this site come from, and where each authority’s logo comes from.",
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
              The photographs of Jeddah on this site were taken by astronauts on the International Space Station and are
              published by NASA. NASA does not endorse this site. The printed guides and checklists are our own
              pictures.
            </p>
            <ul className="credits mt-24">
              {[...new Map(Object.values(photos).map((p) => [p.credit.source, p.credit])).values()].map((credit) => (
                <li key={credit.source}>
                  <strong>
                    <a href={credit.source} rel="noopener">
                      {credit.title}
                    </a>
                  </strong>{" "}
                  by {credit.author},{" "}
                  <a href={credit.licenceUrl} rel="license noopener">
                    {credit.licence}
                  </a>
                  . Cropped, resized and colour graded.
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
