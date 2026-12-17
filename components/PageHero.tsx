import type { PhotoName } from "@/lib/photos";
import { Poster } from "./Poster";
import { Breadcrumbs } from "./Sections";

/**
 * The top of an inner page: breadcrumbs, title and answer on the navy field.
 * A photo, when the page has one, hangs half on the field and half below it,
 * as a captioned poster, never under the text.
 */
export function PageHero({
  trail,
  title,
  lede,
  children,
  photo,
  focus,
}: {
  trail: { name: string; path: string }[];
  title: string;
  lede?: string;
  children?: React.ReactNode;
  photo?: PhotoName;
  focus?: string;
}) {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <h1>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children && <div className="phero__actions">{children}</div>}
        </div>
      </section>
      {photo && (
        <div className="hero-photo">
          <div className="wrap">
            <Poster name={photo} focus={focus} priority />
          </div>
        </div>
      )}
    </>
  );
}
