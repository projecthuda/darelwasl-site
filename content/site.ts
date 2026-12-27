import type { Authority, Business, MenuGroup, NavItem } from "./types";

export const business: Business = {
  name: "Wasl Arabia",
  /** The earlier name, still in the domain and the email address. For search engines only. */
  alternateNames: ["Dar El Wasl"],
  description:
    "Business setup in Jeddah, Saudi Arabia, for foreign investors, entrepreneurs and GCC nationals, with activation and ongoing PRO/GRO services.",
  url: "https://darelwasl.com",
  phoneE164: "+966579373003",
  phoneDisplay: "+966 57 937 3003",
  whatsappNumber: "966579373003",
  email: "admin@darelwasl.com",
  city: "Jeddah",
  region: "Makkah Province",
  countryCode: "SA",
  countryName: "Saudi Arabia",
  areaServed: "Jeddah",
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

/** The menus in the header. The licences and services menus are filled from their own content files in lib/content.ts. */
export const setupMenu: MenuGroup = {
  title: "How we set you up",
  items: [
    { href: "/saudi/foreign-investors", label: "Foreign investor setup", detail: "MISA registration, then your CR" },
    { href: "/saudi/entrepreneur", label: "Entrepreneur setup", detail: "For founder-led startups" },
    { href: "/saudi/gcc", label: "GCC national setup", detail: "Straight to commercial registration" },
    { href: "/saudi", label: "Compare the routes", detail: "Every step, side by side" },
    { href: "/saudi/whats-included", label: "What’s included", detail: "Setup, activation and ongoing support" },
  ],
};

/** What a visitor can use without asking us. */
export const toolsMenu: MenuGroup = {
  title: "Work it out yourself",
  items: [
    { href: "/setup-plan", label: "Your setup plan", detail: "Four questions, your own steps and papers" },
    { href: "/cost-estimate", label: "Cost estimate", detail: "Answer a few questions, get a reply" },
    { href: "/renewal-dates", label: "Renewal dates", detail: "What is due, for your phone’s calendar" },
    { href: "/client-page", label: "Try a client’s page", detail: "How you follow your company with us" },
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
      { href: "/setup-plan", label: "Your setup plan" },
      { href: "/cost-estimate", label: "Cost estimate" },
    ],
  },
  {
    title: "Services",
    items: [
      { href: "/saudi/licences", label: "Licences and industries" },
      { href: "/renewal-dates", label: "Renewal dates" },
    ],
  },
  {
    title: "Wasl Arabia",
    items: [
      { href: "/about", label: "About" },
      { href: "/client-page", label: "Your client page" },
      { href: "/guides", label: "Guides and PDF" },
      { href: "/resources/faqs", label: "FAQ" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/credits", label: "Picture and logo credits" },
    ],
  },
];
