import Link from "next/link";
import type { Guide, GuideBlock, GuideSection } from "@/content/types";
import { independenceLine } from "@/lib/logos";
import { ArrowIcon, ChatIcon } from "./Icons";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { SourceList } from "./Sources";

/** Paragraph text with [label](href) links: internal links stay in the site, external ones open a new tab. */
export function Inline({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(
      href.startsWith("/") ? (
        <Link key={m.index} href={href}>
          {label}
        </Link>
      ) : (
        <a key={m.index} href={href} target="_blank" rel="noopener">
          {label}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "list": {
      const items = block.items.map((x) => (
        <li key={x}>
          <Inline text={x} />
        </li>
      ));
      return block.ordered ? <ol className="numbered">{items}</ol> : <ul className="bullets">{items}</ul>;
    }
    case "steps":
      return (
        <ol className="steps">
          {block.items.map((s) => (
            <li key={s.title}>
              <div>
                <h3>{s.title}</h3>
                <p>
                  <Inline text={s.detail} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="gtable-wrap" role="region" aria-label={block.caption} tabIndex={0}>
          <table className="gtable">
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((h) =>
                  h ? (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ) : (
                    <td key="corner" />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">
                    <Inline text={r[0]} />
                  </th>
                  {r.slice(1).map((c, i) => (
                    <td key={i} data-label={block.head[i + 1]}>
                      {/* one box, so text and links stay together beside the label on a phone */}
                      <span>
                        <Inline text={c} />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "checklist": {
      const withLogos = block.items.some((x) => x.logos?.length);
      return (
        <div>
          <ul className="checklist checklist--guide">
            {block.items.map(({ text, logos = [] }) => (
              <li key={text}>
                <span className="checklist__open" aria-hidden="true" />
                <span className="checklist__text">
                  <Inline text={text} />
                </span>
                {logos.length > 0 && (
                  <span className="checklist__logos">
                    {logos.map((id) => (
                      <Logo key={id} id={id} />
                    ))}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {withLogos && <p className="small-note">{independenceLine}</p>}
        </div>
      );
    }
    case "rows":
      return (
        <dl className="rows">
          {block.items.map(({ name, text, logos = [] }) => (
            <div key={name}>
              <dt>
                <Inline text={name} />
                {logos.length > 0 && (
                  <span className="rows__logos">
                    {logos.map((id) => (
                      <Logo key={id} id={id} />
                    ))}
                  </span>
                )}
              </dt>
              <dd>
                <Inline text={text} />
              </dd>
            </div>
          ))}
        </dl>
      );
    case "bands":
      return (
        <dl className="bands" data-n={block.items.length}>
          {block.items.map((b) => (
            <div key={b.label}>
              <dt>{b.label}</dt>
              <dd>
                <strong>{b.figure}</strong>
                <span>
                  <Inline text={b.text} />
                </span>
              </dd>
            </div>
          ))}
        </dl>
      );
    case "sample":
      return (
        <figure className="sample">
          <figcaption>{block.label}</figcaption>
          <blockquote>
            <p>{block.text.split("==").map((x, i) => (i % 2 ? <mark key={i}>{x}</mark> : x))}</p>
          </blockquote>
        </figure>
      );
    case "note":
      return (
        <div className="gnote" role="note">
          <p className="gnote__title">{block.title}</p>
          <p>
            <Inline text={block.text} />
          </p>
        </div>
      );
  }
}

function Contents({ sections, extra }: { sections: GuideSection[]; extra: { id: string; title: string }[] }) {
  return (
    <ol className="toc__list">
      {[...sections, ...extra].map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{"step" in s && s.step ? `${s.step}. ${s.title}` : s.title}</a>
        </li>
      ))}
    </ol>
  );
}

const hasLogos = (s: GuideSection) =>
  s.blocks.some((b) => b.type === "rows" && b.items.some((x) => x.logos && x.logos.length > 0));

/** The article: contents, the sections, a few questions, and the sources folded away under a line that counts them. */
export function GuideArticle({ guide, faq }: { guide: Guide; faq: React.ReactNode }) {
  const extra = guide.faqs.length ? [{ id: "questions", title: "Questions" }] : [];
  const lastWithLogos = guide.sections.findLast(hasLogos);
  const ask = whatsappLink(
    `Hello Wasl Arabia, I read your guide on ${guide.short.toLowerCase()} and have a question about my case.`,
  );
  return (
    <div className="wrap guide-layout">
      <article className="guide">
        <details className="toc toc--inline">
          <summary>On this page</summary>
          <Contents sections={guide.sections} extra={extra} />
        </details>

        {guide.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>
              {s.step && <span className="guide__num">{s.step}</span>}
              {s.title}
            </h2>
            {s.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
            {s === lastWithLogos && <p className="small-note">{independenceLine}</p>}
          </section>
        ))}

        {guide.faqs.length > 0 && (
          <section id="questions" aria-labelledby="questions-h">
            <h2 id="questions-h">Questions</h2>
            {faq}
          </section>
        )}

        <SourceList reviewed={guide.reviewed} sources={guide.sources} />
      </article>

      <aside className="guide-aside" aria-label="Guide tools">
        {/* Marks the section being read. Kept out of globals.css, whose parser does not know the selector yet. */}
        <style href="toc-current" precedence="default">{`.toc__list a:target-current{color:var(--blue)}`}</style>
        <nav className="toc toc--side" aria-label="On this page">
          <p className="toc__h">On this page</p>
          <Contents sections={guide.sections} extra={extra} />
        </nav>
        <div className="guide-ask">
          <div className="guide-ask__body">
            <p className="guide-ask__h">Need this for your own company?</p>
            <p>Write to us with what the company will do and who will own it.</p>
            <a className="btn btn--wa" href={ask} target="_blank" rel="noopener">
              <ChatIcon />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}

/** Links as ruled lines: the short name, and what the page answers. Two columns where there is room. */
export function LinkLines({ items }: { items: { href: string; name: string; line: string }[] }) {
  return (
    <ul className="link-lines">
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href}>
            <span>
              <strong>{x.name}</strong>
              <small>{x.line}</small>
            </span>
            <ArrowIcon />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const guideLine = (g: Guide) => ({ href: `/guides/${g.slug}`, name: g.short, line: g.teaser });
