import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";

export default function NotFound() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Home", path: "/" },
          { name: "Page not found", path: "/404" },
        ]}
        title="We could not find that page."
        lede="The page may have moved when we rebuilt the site."
        image="key"
        focus="50% 50%"
      >
        <Link className="btn btn--ghost btn--lg" href="/">
          Back to the home page
        </Link>
      </PageHero>
      <CtaBand heading="Looking for something? Ask us." />
    </>
  );
}
