import { Breadcrumbs } from "./Sections";

export function PageHero({
  trail,
  title,
  lede,
  children,
}: {
  trail: { name: string; path: string }[];
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="phero">
      <div className="wrap">
        <Breadcrumbs trail={trail} />
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children && <div className="phero__actions">{children}</div>}
      </div>
    </section>
  );
}
