import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { getBusiness, getNav } from "@/lib/content";
import { organizationGraph } from "@/lib/seo";
import { asset, IS_PREVIEW } from "@/lib/deploy";
import { fontFaceCss, LATIN_FONT } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://waslarabia.com"),
  title: {
    default: "Business Setup in Jeddah, Saudi Arabia | Wasl Arabia",
    template: "%s | Wasl Arabia",
  },
  description:
    "Business setup in Jeddah, Saudi Arabia, for foreign investors, entrepreneurs and GCC nationals, with activation and PRO/GRO services.",
  applicationName: "Wasl Arabia",
  formatDetection: { telephone: false },
  robots: IS_PREVIEW ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = {
  themeColor: "#00123c",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  preload(asset(LATIN_FONT), { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  const [business, nav] = await Promise.all([getBusiness(), getNav()]);
  return (
    <html lang="en" dir="ltr">
      <head>
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <JsonLd graph={organizationGraph()} />
        <Header nav={nav.main} menus={nav.menus} business={business} />
        <main id="main">{children}</main>
        <Footer business={business} groups={nav.footer} />
      </body>
    </html>
  );
}
