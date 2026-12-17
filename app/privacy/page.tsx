import { PageHero } from "@/components/PageHero";
import { getBusiness } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "How Dar El Wasl handles your information when you use this website or contact us.",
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
      />
      <section className="section">
        <div className="wrap prose">
          <h2>This website</h2>
          <p>
            This website does not use cookies, analytics or advertising trackers. The message form on the home and
            contact pages sends nothing to us and stores nothing: it only opens WhatsApp with your message filled in,
            and you choose whether to send it. Our hosting
            provider may keep standard server logs, such as IP addresses and the pages requested, for security and
            reliability.
          </p>
          <h2>When you contact us</h2>
          <p>
            When you message us on WhatsApp, call, or email, we receive the details you choose to share, such as your
            name, contact details and information about your business. We use them only to answer you and, if you
            engage us, to deliver the work.
          </p>
          <p>
            WhatsApp messages are also handled by WhatsApp under its own privacy policy.
          </p>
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
