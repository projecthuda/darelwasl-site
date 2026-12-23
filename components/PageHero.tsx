import Link from "next/link";
import { isPhoto, onNight, photos, type PictureName } from "@/lib/photos";
import { Photo } from "./Photo";
import { Breadcrumbs } from "./Sections";

/**
 * The top of an inner page: breadcrumbs, title and answer on the night field,
 * with a picture filling the other half to the edge of the screen.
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
}) {
  return (
    <section className={`phero${compact ? " phero--compact" : ""}${image ? "" : " phero--plain"}`}>
      <div className="phero__body">
        <Breadcrumbs trail={trail} />
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {meta && <p className="phero__meta">{meta}</p>}
        {children && <div className="phero__actions">{children}</div>}
      </div>
      {image && (
        <figure className="phero__fig" data-shade={onNight(image) ? "" : undefined}>
          <Photo name={image} focus={focus} sizes="(min-width: 1000px) 48vw, 100vw" priority className="phero__img" />
          {isPhoto(image) && (
            <figcaption>
              {photos[image].place}.{" "}
              <Link href="/about#photo-credits">
                Photo: {photos[image].credit.author}, {photos[image].credit.licence}
              </Link>
            </figcaption>
          )}
        </figure>
      )}
    </section>
  );
}
