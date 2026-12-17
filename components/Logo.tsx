import { asset } from "@/lib/deploy";
import { bandOrder, independenceLine, isWide, logos, opticalScale, type LogoId } from "@/lib/logos";

/** One official logo, at an even optical size for its context (set by --logo-h). */
export function Logo({ id, lazy = true }: { id: LogoId; lazy?: boolean }) {
  const l = logos[id];
  return (
    <img
      className="logo"
      src={asset(`/logos/${l.file}`)}
      alt={l.name}
      width={Math.round(l.width)}
      height={Math.round(l.height)}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      data-wide={isWide(l) ? "" : undefined}
      style={{ "--s": opticalScale(l).toFixed(3) } as React.CSSProperties}
    />
  );
}

/** The band under the home hero: the authorities and portals a new company deals with, in ruled cells. */
export function LogoBand() {
  return (
    <section className="logo-band" aria-labelledby="logo-band-h">
      <div className="wrap">
        <div className="logo-band__head">
          <h2 id="logo-band-h">The authorities and portals your company will deal with</h2>
          <p>{independenceLine}</p>
        </div>
        <ul className="logo-band__grid">
          {bandOrder.map((id) => (
            <li key={id}>
              <Logo id={id} lazy={false} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Logos in equal ruled cells, under a step or checklist row. */
export function LogoCells({ ids, label }: { ids: LogoId[]; label?: string }) {
  return (
    <ul className="logo-cells" aria-label={label}>
      {ids.map((id) => (
        <li key={id}>
          <Logo id={id} />
        </li>
      ))}
    </ul>
  );
}

/** A row of platform logos, each on its own white tile (works on the night band too). */
export function LogoTiles({ ids, label }: { ids: LogoId[]; label?: string }) {
  return (
    <ul className="logo-tiles" aria-label={label}>
      {ids.map((id) => (
        <li key={id}>
          <Logo id={id} />
        </li>
      ))}
    </ul>
  );
}
