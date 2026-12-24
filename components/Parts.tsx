import type { GuideSource, PagePart, PartList } from "@/content/types";
import { independenceLine } from "@/lib/logos";
import { Block, formatDate, Inline } from "./Guide";
import { LogoTiles } from "./Logo";

/**
 * The background of section `i` of `total` that follow one another down a page: white, sky, white, stone.
 * No two neighbours match, and the last is never stone, the colour of the closing band under it.
 */
const toneOf = (i: number, total: number) =>
  i % 2 === 0 ? "" : i % 4 === 3 && i !== total - 1 ? " section--stone" : " section--sky";

/** A counter that hands out backgrounds in order. `from` skips the sections a page has drawn already. */
export const tones = (total: number, from = 0) => {
  let i = from;
  return () => toneOf(i++, total);
};

function List({ list }: { list: PartList }) {
  return (
    <div className="stack">
      <h2>{list.title}</h2>
      <ul className={`bullets${list.open ? " bullets--open" : ""}`}>
        {list.items.map((x) => (
          <li key={x}>
            <Inline text={x} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Head({ title, lede }: { title: string; lede?: string }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {lede && (
        <p className="lede">
          <Inline text={lede} />
        </p>
      )}
    </div>
  );
}

function Part({ part }: { part: PagePart }) {
  switch (part.type) {
    case "grid":
      return (
        <>
          <Head title={part.title} lede={part.lede} />
          <ul className="promises">
            {part.items.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>
                  <Inline text={x.detail} />
                </p>
              </li>
            ))}
          </ul>
        </>
      );
    case "lines":
      return (
        <>
          <Head title={part.title} lede={part.lede} />
          <dl className="defs">
            {part.items.map((x) => (
              <div key={x.title}>
                <dt>{x.title}</dt>
                <dd>
                  <Inline text={x.detail} />
                </dd>
              </div>
            ))}
          </dl>
        </>
      );
    case "steps":
      return (
        <div className="faq-grid">
          <div className="stack">
            <h2>{part.title}</h2>
            {part.note && (
              <p className="muted">
                <Inline text={part.note} />
              </p>
            )}
          </div>
          <Block block={{ type: "steps", items: part.items }} />
        </div>
      );
    case "pair":
      return (
        <div className="twocol">
          {part.lists.map((l) => (
            <List key={l.title} list={l} />
          ))}
        </div>
      );
    case "text":
      return (
        <div className="twocol">
          <h2>{part.title}</h2>
          <div className="stack">
            {part.text.map((p) => (
              <p key={p}>
                <Inline text={p} />
              </p>
            ))}
          </div>
        </div>
      );
    case "table":
      return (
        <>
          <Head title={part.title} lede={part.lede} />
          <Block block={{ type: "table", caption: part.caption, head: part.head, rows: part.rows }} />
          {part.note && (
            <p className="small-note">
              <Inline text={part.note} />
            </p>
          )}
        </>
      );
    case "logos":
      return (
        <>
          <Head title={part.title} />
          <LogoTiles ids={part.ids} label={part.title} />
          <p className="small-note">{independenceLine}</p>
        </>
      );
  }
}

/**
 * The parts of a page as sections, each on a different background from the one before.
 * A plain function, not a component: the page calls it in place, so the counter runs in reading order.
 */
export function partSections(parts: PagePart[], tone: () => string) {
  return parts.map((part) => {
    const key = part.type === "pair" ? part.lists[0].title : part.title;
    return (
      <section key={key} className={`section${part.type === "logos" ? " section--night" : tone()}`}>
        <div className="wrap">
          <Part part={part} />
        </div>
      </section>
    );
  });
}

/** How many of the parts take a background from the counter; the logo wall has its own. */
export const toned = (parts: PagePart[]) => parts.filter((p) => p.type !== "logos").length;

/** Where the rules on a page come from, and when we last read them. */
export function PartSources({ reviewed, sources }: { reviewed: string; sources: GuideSource[] }) {
  return (
    <div className="stack">
      <h2>Sources</h2>
      <p className="muted">
        Checked on <time dateTime={reviewed}>{formatDate(reviewed)}</time>. Rules change, so we confirm yours on the
        first call. General information, not legal advice.
      </p>
      <ul className="sources">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener">
              {s.title}
            </a>
            <span>{s.publisher}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
