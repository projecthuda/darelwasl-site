import type { Business, NavItem } from "./types";

export const business: Business = {
  name: "Dar El Wasl",
  alternateNames: ["Dar Alwasl", "Dar Al Wasl", "دار الوصل"],
  description:
    "Business setup in Saudi Arabia for foreign investors, entrepreneurs and GCC nationals, with activation and ongoing PRO/GRO services.",
  url: "https://darelwasl.com",
  phoneE164: "+966579373003",
  phoneDisplay: "+966 57 937 3003",
  whatsappNumber: "966579373003",
  email: "admin@darelwasl.com",
  city: "Riyadh",
  region: "Riyadh Province",
  countryCode: "SA",
  countryName: "Saudi Arabia",
  areaServed: "Saudi Arabia",
  languages: [
    { code: "en", name: "English" },
    { code: "ar", name: "Arabic" },
    { code: "ur", name: "Urdu" },
  ],
  disclaimer:
    "100% foreign ownership is possible in many activities, but some activities are restricted or have conditions. We confirm yours before you start. General information, not legal advice.",
};

export const mainNav: NavItem[] = [
  { href: "/saudi", label: "Setup routes" },
  { href: "/saudi/activation", label: "Activation" },
  { href: "/saudi/pro-services", label: "PRO/GRO" },
  { href: "/saudi/more-services", label: "More services" },
  { href: "/resources/faqs", label: "FAQ" },
  { href: "/about", label: "About" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Setup routes",
    items: [
      { href: "/saudi/foreign-investors", label: "Foreign investor" },
      { href: "/saudi/entrepreneur", label: "Entrepreneur" },
      { href: "/saudi/gcc", label: "GCC national" },
      { href: "/saudi", label: "Compare routes" },
    ],
  },
  {
    title: "After setup",
    items: [
      { href: "/saudi/activation", label: "Activation" },
      { href: "/saudi/pro-services", label: "PRO/GRO services" },
      { href: "/saudi/more-services", label: "Attestation, trademarks, residency" },
    ],
  },
  {
    title: "Dar El Wasl",
    items: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/resources/faqs", label: "FAQ" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];
