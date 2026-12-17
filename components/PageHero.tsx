import type { PhotoName } from "@/lib/photos";
import { Photo } from "./Photo";
import { Breadcrumbs } from "./Sections";

export function PageHero({
  trail,
  title,
  lede,
  children,
  photo = "kafd-night",
  focus = "50% 35%",
}: {
  trail: { name: string; path: string }[];
  title: string;
  lede?: string;
  children?: React.ReactNode;
  photo?: PhotoName;
  focus?: string;
}) {
  return (
    <section className="phero">
      <Photo name={photo} sizes="100vw" priority decorative className="phero__bg" focus={focus} />
      <div className="wrap phero__inner">
        <Breadcrumbs trail={trail} />
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children && <div className="phero__actions">{children}</div>}
      </div>
      <LineBand />
    </section>
  );
}

/** Three route lines and the circle line running along the foot of a dark band. */
export function LineBand() {
  return (
    <div className="line-band" aria-hidden="true">
      <i data-line="blue" />
      <i data-line="orange" />
      <i data-line="green" />
    </div>
  );
}
