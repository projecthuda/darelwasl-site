import Link from "next/link";

export default function NotFound() {
  return (
    <section className="phero">
      <div className="wrap">
        <h1>We could not find that page.</h1>
        <p className="lede">The page may have moved when we rebuilt the site.</p>
        <div className="phero__actions">
          <Link className="btn btn--ghost btn--lg" href="/">
            Back to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
