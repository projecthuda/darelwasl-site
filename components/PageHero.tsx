import { Breadcrumbs } from "./Sections";

export function PageHero({
  trail,
  title,
  lede,
  tag,
  children,
}: {
  trail: { name: string; path: string }[];
  title: string;
  lede?: string;
  tag?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="phero">
      <div className="wrap">
        <Breadcrumbs trail={trail} />
        {tag && <div style={{ marginBlockStart: 28 }}>{tag}</div>}
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children && <div className="phero__actions">{children}</div>}
      </div>
    </section>
  );
}
