import Link from "next/link";
import type { Guide, GuideBlock, GuideSection } from "@/content/types";
import { independenceLine } from "@/lib/logos";
import { ChatIcon, CheckIcon } from "./Icons";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo, LogoCells } from "./Logo";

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
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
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

/** The article: contents, "In short", the sections, the authorities involved, questions and sources. */
export function GuideArticle({ guide, faq }: { guide: Guide; faq: React.ReactNode }) {
  const extra = [
    ...(guide.faqs.length ? [{ id: "questions", title: "Questions" }] : []),
    { id: "sources", title: "Sources" },
  ];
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

        <div className="inshort">
          <h2>In short</h2>
          <ul className="bullets">
            {guide.keyPoints.map((k) => (
              <li key={k}>
                <Inline text={k} />
              </li>
            ))}
          </ul>
        </div>

        {guide.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>
              {s.step && <span className="guide__num">{s.step}</span>}
              {s.title}
            </h2>
            {s.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </section>
        ))}

        {guide.authorities && guide.authorities.length > 0 && (
          <section aria-labelledby="authorities-h">
            <h2 id="authorities-h">Authorities in this guide</h2>
            <LogoCells ids={guide.authorities} label="Authorities named in this guide" />
            <p className="small-note">{independenceLine}</p>
          </section>
        )}

        {guide.faqs.length > 0 && (
          <section id="questions" aria-labelledby="questions-h">
            <h2 id="questions-h">Questions</h2>
            {faq}
          </section>
        )}

        <section id="sources" aria-labelledby="sources-h">
          <h2 id="sources-h">Sources</h2>
          <p>
            Checked against these official and published sources on{" "}
            <time dateTime={guide.reviewed}>{formatDate(guide.reviewed)}</time>. Rules change: we confirm the current
            requirements for your case before you file anything.
          </p>
          <ol className="sources">
            {guide.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener">
                  {s.title}
                </a>
                <span>{s.publisher}</span>
              </li>
            ))}
          </ol>
          <p className="small-note">General information, not legal advice.</p>
        </section>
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
            <p>Send your activities and ownership. One adviser replies with your route and a written checklist.</p>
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

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
