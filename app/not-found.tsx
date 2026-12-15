import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap stack">
        <h1>This stop is not on the map.</h1>
        <p className="lede">The page may have moved when we rebuilt the site.</p>
        <p>
          <Link className="btn btn--primary" href="/">
            Back to the route map
          </Link>
        </p>
      </div>
    </section>
  );
}
