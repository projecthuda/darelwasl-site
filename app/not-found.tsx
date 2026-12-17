import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap stack">
        <h1>We could not find that page.</h1>
        <p className="lede">The page may have moved when we rebuilt the site.</p>
        <p>
          <Link className="btn btn--primary" href="/">
            Back to the home page
          </Link>
        </p>
      </div>
    </section>
  );
}
