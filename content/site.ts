import type { Authority, Business, MenuGroup, NavItem } from "./types";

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

/** Plain links after the three menus. */
export const mainNav: NavItem[] = [
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** The menus in the header. The licences menu is filled from content/activities.ts in lib/content.ts. */
export const setupMenu: MenuGroup = {
  title: "Company setup",
  items: [
    { href: "/saudi/foreign-investors", label: "Foreign investor setup", detail: "MISA registration, then your CR" },
    { href: "/saudi/entrepreneur", label: "Entrepreneur setup", detail: "For founder-led startups" },
    { href: "/saudi/gcc", label: "GCC national setup", detail: "Straight to commercial registration" },
    { href: "/saudi", label: "Compare the routes", detail: "Every step, side by side" },
    { href: "/saudi/whats-included", label: "What’s included", detail: "Setup, activation and ongoing support" },
    { href: "/cost-estimate", label: "Cost estimate", detail: "Answer a few questions, get a reply" },
  ],
};

export const servicesMenu: MenuGroup = {
  title: "Services",
  items: [
    { href: "/saudi/activation", label: "Activation", detail: "Address, ZATCA, GOSI, Chamber, portals" },
    { href: "/saudi/pro-services", label: "PRO/GRO services", detail: "Renewals, visas, government tasks" },
    {
      href: "/saudi/more-services#attestation-translation",
      label: "Attestation and translation",
      detail: "Legalised documents, Arabic translation",
    },
    { href: "/saudi/more-services#trademarks", label: "Trademark registration", detail: "Filing and renewals" },
    {
      href: "/saudi/more-services#residency",
      label: "Investor and premium residency",
      detail: "Where a pathway fits",
    },
  ],
};

export const authorities: Authority[] = [
  {
    name: "Ministry of Investment",
    nameAr: "وزارة الاستثمار",
    short: "MISA",
    what: "Investment registration",
    logo: "misa",
  },
  { name: "Ministry of Commerce", nameAr: "وزارة التجارة", what: "Commercial registration" },
  {
    name: "Zakat, Tax and Customs Authority",
    nameAr: "هيئة الزكاة والضريبة والجمارك",
    short: "ZATCA",
    what: "Zakat and tax",
    logo: "zatca",
  },
  { name: "Social Insurance", nameAr: "التأمينات الاجتماعية", short: "GOSI", what: "Employee registration" },
  { name: "Chamber of Commerce", nameAr: "الغرفة التجارية", what: "Membership" },
  { name: "Qiwa", nameAr: "قوى", what: "Labour services", logo: "qiwa" },
  { name: "Muqeem", nameAr: "مقيم", what: "Residency and visa services", logo: "muqeem" },
  { name: "National Address", nameAr: "العنوان الوطني", short: "SPL", what: "Company address", logo: "spl" },
  { name: "Balady", nameAr: "بلدي", what: "Municipal licences", logo: "balady" },
  {
    name: "Saudi Authority for Intellectual Property",
    nameAr: "الهيئة السعودية للملكية الفكرية",
    short: "SAIP",
    what: "Trademarks",
    logo: "saip",
  },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Company setup",
    items: [
      { href: "/saudi/foreign-investors", label: "Foreign investor" },
      { href: "/saudi/entrepreneur", label: "Entrepreneur" },
      { href: "/saudi/gcc", label: "GCC national" },
      { href: "/saudi", label: "Compare routes" },
      { href: "/saudi/whats-included", label: "What’s included" },
      { href: "/cost-estimate", label: "Cost estimate" },
    ],
  },
  {
    title: "Services",
    items: [
      { href: "/saudi/licences", label: "Licences and industries" },
      { href: "/saudi/activation", label: "Activation" },
      { href: "/saudi/pro-services", label: "PRO/GRO services" },
      { href: "/saudi/more-services", label: "Attestation, trademarks, residency" },
    ],
  },
  {
    title: "Dar El Wasl",
    items: [
      { href: "/about", label: "About" },
      { href: "/guides", label: "Guides and PDF" },
      { href: "/resources/faqs", label: "FAQ" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/about#photo-credits", label: "Picture and logo credits" },
    ],
  },
];
