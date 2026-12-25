import Link from "next/link";
import { isPhoto, photos, type PictureName } from "@/lib/photos";
import { Photo } from "./Photo";
import { Breadcrumbs } from "./Sections";

/**
 * The top of an inner page on the night field: breadcrumbs, then title and answer beside a picture.
 * The picture keeps to the page margins and its credit sits underneath, so nothing lies on it.
 */
export function PageHero({
  trail,
  title,
  lede,
  children,
  image,
  focus,
  meta,
  compact = false,
  facts,
  remember,
}: {
  trail: { name: string; path: string }[];
  title: string;
  lede?: string;
  children?: React.ReactNode;
  image?: PictureName;
  focus?: string;
  /** A quiet line under the answer, such as when a guide was last reviewed. */
  meta?: React.ReactNode;
  /** A shorter top for pages people come to read. */
  compact?: boolean;
  /** The facts of the page on a card, where a picture would say less. */
  facts?: { label: string; value: string }[];
  /** The one figure or fact to take away, set large. */
  remember?: { figure: string; text: string };
}) {
  return (
    <section className={`phero${compact ? " phero--compact" : ""}${image || facts || remember ? "" : " phero--plain"}`}>
      <div className="wrap">
        <Breadcrumbs trail={trail} />
        <div className="phero__grid">
          <div>
            <h1>{title}</h1>
            {lede && <p className="lede">{lede}</p>}
            {meta && <p className="phero__meta">{meta}</p>}
            {children && <div className="phero__actions">{children}</div>}
          </div>
          {facts && (
            <div className="glance">
              <h2>At a glance</h2>
              <dl>
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {remember && (
            <p className="remember" data-long={remember.figure.length > 14 ? "" : undefined}>
              <strong>{remember.figure}</strong>
              <span>{remember.text}</span>
            </p>
          )}
          {image && (
            <figure className="phero__fig">
              <Photo
                name={image}
                focus={focus}
                sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw"
                priority
                className="phero__img"
              />
              {isPhoto(image) && (
                <figcaption>
                  {photos[image].place}.{" "}
                  <Link href="/credits#photo-credits">
                    Photo: {photos[image].credit.author}, {photos[image].credit.licence}
                  </Link>
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
