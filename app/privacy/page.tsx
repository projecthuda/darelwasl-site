import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getBusiness } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "How Wasl Arabia handles your information when you use this website or contact us.",
  path: "/privacy",
});

export default async function PrivacyPage() {
  const business = await getBusiness();
  return (
    <>
      <PageHero
        trail={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
        title="Privacy"
        lede="Plain-language summary of what this website collects and how we use what you send us."
        compact
      />
      <section className="section">
        <div className="wrap prose">
          <h2>This website</h2>
          <p>
            This website does not use cookies, analytics or advertising trackers. The message form on the contact
            page and the cost estimate send nothing to us and store nothing: they only open WhatsApp with your
            message filled in, and you choose whether to send it. Our hosting provider may keep standard server logs,
            such as IP addresses and the pages requested, for security and reliability.
          </p>
          <p>
            The <Link href="/setup-plan">setup plan</Link> and the <Link href="/renewal-dates">renewal dates</Link>{" "}
            are worked out in your own browser. The link to a plan holds your answers, so anyone you give it to sees
            them. Your browser does not send that part of the link to us. The dates and names you type for the
            renewals stay in the browser tab until you close it.
          </p>
          <h2>When you contact us</h2>
          <p>
            When you message us on WhatsApp, call, or email, we receive the details you choose to share, such as your
            name, contact details and information about your business. We use them only to answer you and, if you
            engage us, to deliver the work.
          </p>
          <p>WhatsApp messages are also handled by WhatsApp under its own privacy policy.</p>
          <h2>Your choices</h2>
          <p>
            You can ask us what information we hold about you, or ask us to correct or delete it, by emailing{" "}
            <a href={`mailto:${business.email}`}>{business.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
