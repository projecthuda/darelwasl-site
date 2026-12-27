import { companiesLaw, investmentLaw, misaFaq, misaGuide, rhqContracting } from "./guide-sources";
import type { Activity, GuideSource } from "./types";

/**
 * Licence types and industries, one page each. Every rule here was checked against the sources listed with it;
 * what the sources leave open is left out or said to be open. MISA's guide lists special conditions for some
 * activities only: where it lists none, say exactly that, never "100% guaranteed".
 */
const src = (publisher: string, title: string, url: string): GuideSource => ({ publisher, title, url });

const MC = "Ministry of Commerce";
const GAZETTE = "Umm Al-Qura, the official gazette";
const HRSD = "Ministry of Human Resources and Social Development";
const REGA = "Real Estate General Authority";
const TGA = "Transport General Authority";
const MOMAH = "Ministry of Municipalities and Housing";

const marketing60 = src(
  HRSD,
  "Higher Saudization in marketing and sales jobs",
  "https://www.hrsd.gov.sa/en/media-center/news/%D8%B1%D9%81%D8%B9-%D9%86%D8%B3%D8%A8-%D8%A7%D9%84%D8%AA%D9%88%D8%B7%D9%8A%D9%86-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D9%87%D9%86",
);
const engineering30 = src(
  HRSD,
  "Saudization in engineering professions",
  "https://www.hrsd.gov.sa/en/media-center/news/%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D8%B1%D9%81%D8%B9-%D9%86%D8%B3%D8%A8%D8%A9-%D8%A7%D9%84%D8%AA%D9%88%D8%B7%D9%8A%D9%86-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D9%87%D9%86-%D8%A7%D9%84%D9%87%D9%86%D8%AF%D8%B3%D9%8A%D8%A9",
);
const commercialLicence = src(
  "Balady",
  "Issuing a commercial licence",
  "https://balady.gov.sa/en/services/issuing-commercial-license",
);
const tvtcFaq = src(
  "Technical and Vocational Training Corporation (TVTC)",
  "Private training: frequently asked questions",
  "https://tvtc.gov.sa/en/ContactUS/FAQs/Pages/default.aspx",
);
const ecommerceLaw = src(
  "Bureau of Experts, published by MISA",
  "E-Commerce Law",
  "https://misa.gov.sa/app/uploads/2025/07/E-Commerce-Law.pdf",
);
const storeAuthentication = src(
  MC,
  "Authentication of online stores (Arabic)",
  "https://mc.gov.sa/ar/mediacenter/News/Pages/29-03-23-02.aspx",
);
const classificationLaw = src(
  MOMAH,
  "Contractor Classification Law",
  "https://momah.gov.sa/sites/default/files/2024-12/Contractor%20Classification%20Law.pdf",
);
const foodLicence = src(
  "Saudi Food and Drug Authority (SFDA)",
  "Licensing food manufacturers and warehouses",
  "https://www.sfda.gov.sa/sites/default/files/2025-02/GuideObtainingLicenseOperateFoodFeedManufacturersWarehouses.pdf",
);
const industrialLicence = src(
  "Ministry of Industry and Mineral Resources",
  "Issuance of an industrial licence",
  "https://www.mim.gov.sa/en/services/issuance-of-industrial-license",
);

const activityCodes = src(
  "United Nations",
  "ISIC Rev. 4, the international list of business activities",
  "https://unstats.un.org/unsd/publication/seriesm/seriesm_4rev4e.pdf",
);
const olderList = src(
  "JETRO",
  "Activities closed to foreign investors under the older rules",
  "https://www.jetro.go.jp/world/middle_east/sa/invest_02.html",
);
const brokerageRegulations = src(
  REGA,
  "Implementing Regulations of the Real Estate Brokerage Law",
  "https://rega.gov.sa/en/rules-regulations-and-guidelines/regulations/implementing-regulations-of-real-estate-brokerage-law/",
);
const deliveryCircular = src(
  "Okaz",
  "Circular on delivery and delivery platforms (Arabic, June 2026)",
  "https://www.okaz.com.sa/economy/na/2253890",
);

const reviewed = "2026-12-24";

export const activities: Activity[] = [
  {
    slug: "trading",
    kind: "licence",
    name: "Trading",
    what: "a trading company",
    line: "Wholesale, retail, import and online shops",
    title: "Trading licence and company setup in Saudi Arabia",
    seo: {
      title: "Trading Licence in Saudi Arabia for Foreigners",
      description:
        "Trading licence in Saudi Arabia for foreign owners: the minimum capital, the 25% Saudi partner option, the 100% route, product approvals and online shops.",
      primaryKeyword: "trading licence Saudi Arabia",
    },
    answer:
      "A foreign company can trade in Saudi Arabia with a Saudi partner or on its own. Both ways carry a minimum capital, and full foreign ownership also asks for a presence in three markets and a large investment over five years.",
    glance: [
      { label: "Foreign ownership", value: "Up to 100%, with conditions" },
      { label: "Saudi partner", value: "At least 25%, if you have one" },
      { label: "Minimum capital", value: "SAR 26,666,667 with a Saudi partner, SAR 30,000,000 without" },
      { label: "Product approvals", value: "SFDA and SABER, by product" },
    ],
    covers: [
      "Wholesale and retail of any goods you sell without changing them",
      "Importing goods to resell in the Kingdom",
      "Shops, showrooms and distribution",
      "Online shops: the activity codes class them as retail trade",
    ],
    ownership: [
      "With a Saudi partner holding at least 25%, the minimum capital is SAR 26,666,667.",
      "With 100% foreign ownership, the minimum capital is SAR 30,000,000 and the group must already be present in at least three regional or global markets. Over five years it must also train 30% of its Saudi staff each year and invest at least SAR 300 million, or SAR 200 million if it also manufactures, does research or runs a logistics centre here. The SAR 30 million counts towards this.",
      "Two cases are different. GCC nationals with no foreign partners [register through the Ministry of Commerce](/saudi/gcc) instead. And making the goods here is an [industrial activity](/saudi/licences/industrial), for which the guide lists no such capital.",
    ],
    approvals: [
      {
        who: "Ministry of Investment (MISA)",
        what: "Checks the trading conditions: the capital, the three markets and the commitments, or the Saudi partner’s share.",
        logo: "misa",
      },
      {
        who: "Your municipality, through Balady",
        what: "A commercial licence for the shop, showroom or office you trade from.",
        logo: "balady",
      },
      {
        who: "Saudi Food and Drug Authority (SFDA)",
        what: "Registers importers and their products, if you bring in food, cosmetics or medical devices.",
      },
      {
        who: "SABER",
        what: "The platform for product and shipment certificates, for consumer goods that fall under Saudi technical rules.",
      },
      {
        who: "Saudi Center for Competitiveness and Business",
        what: "Authenticates online stores. This replaced the older Maroof registration.",
      },
    ],
    prepare: [
      { text: "Proof that the group already trades in three markets, if you want full ownership", plan: "company" },
      { text: "Evidence of the capital, and of the Saudi partner’s share if you have one", plan: "foreign" },
      { text: "The foreign company’s registration and latest financial statements, [certified for use in Saudi Arabia](/guides/document-attestation-saudi-arabia)", plan: "covered" },
      "A list of the products you will sell, with the certificates they already have",
      { text: "The address you plan to trade from", plan: "covered" },
    ],
    delays: [
      "Planning to act as a commercial agent for a foreign brand. The Ministry of Commerce says non-Saudis cannot be commercial agents.",
      "Registering as a technology or services company when the business sells goods.",
      "Shipping products before their certificates are in place.",
      "Hiring a sales team without the Saudization rule in mind. Since April 2026, companies with three or more people in the listed marketing jobs need 60% of them to be Saudi. The same rule applies separately to the listed sales jobs.",
    ],
    faqs: [
      {
        q: "Can a foreigner open a trading company in Saudi Arabia?",
        a: "Yes. With a Saudi partner holding at least 25%, the minimum capital is SAR 26,666,667. Without one it is SAR 30,000,000, and the group must be present in at least three markets and commit to training Saudi staff and investing at least SAR 300 million over five years, or SAR 200 million in some cases.",
      },
      {
        q: "Do the trading conditions apply to an online shop?",
        a: "The activity codes class online sales of goods as retail trade, so plan for the trading conditions. MISA’s guide does not mention online shops separately, so we ask MISA to confirm your case before you commit.",
      },
      {
        q: "Is the minimum capital a government fee?",
        a: "No. It is the company’s own capital, which it uses for the business. Fees for registrations and licences are separate and go to the authorities.",
      },
    ],
    guides: ["foreign-ownership-saudi-arabia", "llc-vs-branch-saudi-arabia", "trademark-registration-saudi-arabia"],
    related: ["industrial", "technology", "transport"],
    sources: [
      misaGuide,
      misaFaq,
      activityCodes,
      src(
        "Saudi Food and Drug Authority (SFDA)",
        "Conditions for clearing imported food",
        "https://sfda.gov.sa/sites/default/files/2025-04/ConditionsRequirementsFoodClearanceE.pdf",
      ),
      src(
        "KPMG",
        "Clearing consumer goods through the SABER platform",
        "https://kpmg.com/sa/en/home/insights/2020/10/customs-alert-clearance-of-consumer-goods-through-saber-platform.html",
      ),

      src(
        MC,
        "Commercial agencies: who can register",
        "https://mc.gov.sa/en/eservices/Pages/ServiceDetails.aspx?sid=41",
      ),
      marketing60,
      ecommerceLaw,
      storeAuthentication,
      commercialLicence,
    ],
    reviewed,
  },
  {
    slug: "services",
    kind: "licence",
    name: "Services",
    what: "a service company",
    line: "Marketing, IT support, cleaning, facilities",
    title: "Service company setup in Saudi Arabia",
    seo: {
      title: "Service Licence in Saudi Arabia for Foreigners",
      description:
        "Setting up a service company in Saudi Arabia as a foreigner: what MISA asks for, which services need their own regulator, and what to have ready.",
      primaryKeyword: "service licence Saudi Arabia",
    },
    answer:
      "Most service businesses are open to foreign owners: MISA’s current investor guide lists no Saudi partner and no minimum capital for ordinary services. There is no single service licence. What you need depends on the exact activity.",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Minimum capital", value: "None listed in MISA’s guide" },
      { label: "Sector approval", value: "Depends on the service" },
      { label: "Exceptions", value: "Communications and professional work" },
    ],
    covers: [
      "Marketing, advertising and social media management",
      "IT support and software services",
      "Cleaning, maintenance and facilities management",
      "Training and events",
    ],
    ownership: [
      "MISA’s guide sets special conditions for trading, communications, professional activities and recruitment. Ordinary services are not on that list. MISA also keeps a list of excluded activities, so we confirm your exact activity code before you file.",
      "Two neighbours have rules of their own. Communications services need at least 40% Saudi ownership, or 30% for supportive communications. Consulting, engineering, accounting and law are [professional activities](/saudi/licences/professional).",
    ],
    approvals: [
      {
        who: "Your municipality, through Balady",
        what: "A commercial licence for your premises. Civil Defence approval may be needed first.",
        logo: "balady",
      },
      {
        who: "General Authority of Media Regulation",
        what: "Licenses advertising and marketing offices and agencies, including those that run clients’ social media accounts.",
      },
      {
        who: "Technical and Vocational Training Corporation (TVTC)",
        what: "Licenses training centres, then approves their programmes one by one.",
      },
      {
        who: "Real Estate General Authority",
        what: "Licenses companies that manage property and facilities for owners.",
      },
      {
        who: "General Entertainment Authority",
        what: "Licenses entertainment venues and events. A new Entertainment Activities Law applies from 30 December 2026.",
      },
    ],
    prepare: [
      { text: "Each service you will sell, in one plain sentence", plan: "covered" },
      { text: "A lease for an office or site that suits the activity", plan: "covered" },
      { text: "The foreign company’s registration and latest financial statements, certified for use in Saudi Arabia", plan: "covered" },
      "The names and qualifications of key staff, where a regulator asks for them",
    ],
    delays: [
      "An activity code that does not match the work. TVTC, for example, checks it against your commercial registration and your municipal licence.",
      "Opening a marketing agency first and asking about the media licence later.",
      "Building a business on online-only training, which TVTC does not license.",
      "Overlooking Saudization. Since April 2026, companies with three or more people in the listed marketing jobs need 60% of them to be Saudi. The same rule applies separately to the listed sales jobs.",
    ],
    faqs: [
      {
        q: "Can a foreigner own 100% of a service company in Saudi Arabia?",
        a: "Usually yes. MISA’s current investor guide lists no Saudi partner and no minimum capital for them. Communications and professional activities are the main exceptions, and we check your exact code first.",
      },
      {
        q: "What is a MISA service licence?",
        a: "It is the old name for registering a foreign investment in a service activity. Since 2025 MISA registers investments instead of licensing them. Where the activity itself needs a licence, its own regulator issues it.",
      },
      {
        q: "Can one company offer several services?",
        a: "Yes. One MISA registration can now cover several activities. Professional activities, such as engineering or law, need a registration of their own.",
      },
    ],
    guides: ["misa-investment-registration", "foreign-ownership-saudi-arabia", "saudi-government-portals"],
    related: ["professional", "education", "real-estate"],
    sources: [
      misaGuide,
      brokerageRegulations,

      investmentLaw,
      commercialLicence,
      src(
        "General Authority of Media Regulation",
        "Licensing of advertising and marketing offices and agencies",
        "https://gamr.gov.sa/en/services/licensing-of-advertising-offices-marketing-offices-and-advertising-agencies",
      ),
      tvtcFaq,
      src(
        "Clifford Chance",
        "The new Entertainment Activities Law (briefing, October 2026)",
        "https://www.cliffordchance.com/content/dam/cliffordchance/briefings/2026/10/gea-briefing.pdf",
      ),
      marketing60,
    ],
    reviewed,
  },
  {
    slug: "industrial",
    kind: "licence",
    name: "Industrial",
    what: "a factory",
    line: "Factories and manufacturing",
    title: "Industrial licence and factory setup in Saudi Arabia",
    seo: {
      title: "Industrial Licence in Saudi Arabia: Factories",
      description:
        "How a foreign company sets up a factory in Saudi Arabia: the industrial licence and its three stages, choosing a site, environmental and safety approvals.",
      primaryKeyword: "industrial licence Saudi Arabia",
    },
    answer:
      "A factory needs an industrial licence from the Ministry of Industry and Mineral Resources on top of its company registration. The licence comes in three stages, and the first one does not allow production.",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Minimum capital", value: "None listed in MISA’s guide" },
      { label: "Main approval", value: "Ministry of Industry and Mineral Resources" },
      { label: "Licence stages", value: "Establishment, construction, production" },
    ],
    covers: [
      "Making new products from materials or components",
      "Food, plastics, chemicals, metal, furniture and machinery plants",
      "Assembling parts into finished goods",
    ],
    ownership: [
      "MISA’s current investor guide lists no Saudi partner and no minimum capital for manufacturing. The list of excluded activities is kept separately and is not printed in the guide, so we confirm your product’s activity code before you commit to a site.",
      "Buying finished goods to resell is [trading](/saudi/licences/trading), which has much higher conditions. If your plan mixes the two, tell us early.",
    ],
    approvals: [
      {
        who: "Ministry of Industry and Mineral Resources",
        what: "The industrial licence, through its Senaei platform, in three stages: establishment, construction and production.",
      },
      {
        who: "The land owner: MODON, a Royal Commission or an economic city",
        what: "The contract for the site. A factory in a MODON city also needs a MODON operating licence.",
      },
      {
        who: "National Center for Environmental Compliance",
        what: "The environmental permit for the plant.",
      },
      { who: "Civil Defence", what: "The safety approval for the building and its fire systems." },
      {
        who: "Saudi Food and Drug Authority (SFDA)",
        what: "A further licence for food factories and food warehouses.",
      },
    ],
    prepare: [
      "What you will make, and roughly how much of it",
      "A site, or a shortlist of sites",
      "How much power the plant needs",
      "A factory layout and safety plan",
      { text: "The foreign company’s registration and latest financial statements, certified for use in Saudi Arabia", plan: "covered" },
    ],
    delays: [
      "Treating the first-stage licence as permission to produce.",
      "Signing for a site before its power supply and environmental requirements are checked.",
      "Ordering machinery too early. The customs exemption opens at the construction stage.",
      "A commercial registration whose activity does not match the product.",
    ],
    faqs: [
      {
        q: "Can a foreigner own a factory in Saudi Arabia?",
        a: "Usually yes. MISA’s current investor guide lists no Saudi partner and no minimum capital for manufacturing. A list of excluded activities still applies, so we confirm the code for your product first.",
      },
      {
        q: "Does a factory have to be in an industrial city?",
        a: "Not always. Rules announced in July 2025 also allow factories outside industrial zones. A small number of low-impact activities may be on commercial streets. Others may operate on the outskirts of cities, with industrial, environmental, municipal and safety permits.",
      },
      {
        q: "Who issues the industrial licence?",
        a: "The Ministry of Industry and Mineral Resources, through its Senaei platform. You need a commercial registration with the industrial activity, a contract for the site and the environmental permit.",
      },
    ],
    guides: ["company-setup-saudi-arabia", "foreign-ownership-saudi-arabia", "commercial-registration-saudi-arabia"],
    related: ["trading", "energy", "contracting"],
    sources: [
      misaGuide,
      src(
        "Ministry of Industry and Mineral Resources",
        "Moving a licence to the construction stage",
        "https://www.mim.gov.sa/en/services/upgrade_to_established",
      ),
      src("National platform, my.gov.sa", "Industrial licence: requirements", "https://my.gov.sa/en/services/25187"),

      industrialLicence,
      src(
        "MODON",
        "Requirements for a factory operating licence",
        "https://modon.gov.sa/en/Terms-and-requirements-of-factory-operating-license",
      ),
      src(
        "Asharq Al-Awsat",
        "Factories allowed outside industrial zones (July 2025)",
        "https://english.aawsat.com/node/5160135",
      ),
      foodLicence,
    ],
    reviewed,
  },
  {
    slug: "professional",
    kind: "licence",
    name: "Professional",
    what: "a professional firm",
    line: "Consulting, engineering, accounting, law",
    title: "Professional and consulting licence in Saudi Arabia",
    seo: {
      title: "Professional Licence in Saudi Arabia: Rules",
      description:
        "Consulting, engineering, accounting and law firms in Saudi Arabia: the 25% Saudi partner rule, the 100% foreign route for engineers, and who licenses whom.",
      primaryKeyword: "professional licence Saudi Arabia",
    },
    answer:
      "Consulting, engineering, accounting and law are professional activities. They need their own registration with MISA and a licence from their professional body. With a Saudi partner, that partner holds at least 25% and is licensed in the same field.",
    glance: [
      { label: "Saudi partner", value: "At least 25%, licensed in the same field" },
      { label: "100% foreign", value: "Engineering: four countries, ten years" },
      { label: "Main approval", value: "The profession’s own body" },
      { label: "MISA registration", value: "Separate from other activities" },
    ],
    covers: [
      "Management consulting",
      "Architecture and engineering consulting",
      "Accounting and audit",
      "Legal practice",
    ],
    ownership: [
      "With a Saudi partner: at least 25% Saudi, both partners licensed in the same field, and at most 30% for any partner from outside the profession.",
      "With 100% foreign ownership: MISA’s guide has a route for engineering consulting, which asks for a presence in four countries and at least ten years of experience. Law firms have a separate and detailed set of conditions, which still includes a licensed Saudi lawyer as a partner.",
      "For management consulting and accounting the guide lists no fully foreign route, so we ask MISA before you plan around one.",
    ],
    approvals: [
      {
        who: "Ministry of Investment (MISA)",
        what: "A professional registration. It cannot share a registration with other activities.",
        logo: "misa",
      },
      { who: "Saudi Council of Engineers", what: "Licenses engineering offices and companies." },
      {
        who: "Ministry of Commerce",
        what: "Licenses consulting professions, for Saudi and GCC nationals with a degree and documented experience.",
      },
      {
        who: "Saudi Organization for Chartered and Professional Accountants (SOCPA)",
        what: "Licenses accountants and auditors.",
      },
      { who: "Ministry of Justice", what: "Licenses lawyers and foreign law firms." },
    ],
    prepare: [
      { text: "The firm’s professional licences from its home country", plan: "company" },
      { text: "Proof of how long and in which countries the firm has practised", plan: "company" },
      { text: "The Saudi partner’s own licence in the same field", plan: "foreign" },
      "A manager licensed in the profession. A sole manager must also be a partner",
    ],
    delays: [
      "A Saudi partner who is licensed in a different field.",
      "Mixing professional and commercial work. The Companies Law keeps a professional company to its own profession.",
      "Registering an engineering firm under services. The engineering licence needs MISA’s professional registration.",
      "Hiring engineers without counting: since mid-2026, firms with five or more engineers need 30% of them to be Saudi.",
    ],
    faqs: [
      {
        q: "Can a foreign engineering firm be 100% foreign-owned?",
        a: "Yes, if it has a presence in four countries and at least ten years of experience. Otherwise it needs a licensed Saudi partner in the same field with at least 25%.",
      },
      {
        q: "Can a foreigner open a consulting company in Saudi Arabia?",
        a: "The Ministry of Commerce licenses consulting for Saudi and GCC nationals with a degree and documented experience. A foreign consultancy should plan for a licensed partner, unless MISA confirms another route for its activity.",
      },
      {
        q: "Can one company do both engineering and contracting?",
        a: "Not as a professional company, because the law keeps it to its profession. [Contracting](/saudi/licences/contracting) is a commercial activity, so it belongs in a company of its own.",
      },
    ],
    guides: ["foreign-ownership-saudi-arabia", "misa-investment-registration", "llc-vs-branch-saudi-arabia"],
    related: ["services", "contracting", "technology"],
    sources: [
      misaGuide,
      src(
        "IFAC",
        "Saudi Arabia: SOCPA and the accounting profession",
        "https://www.ifac.org/about-ifac/membership/profile/saudi-arabia",
      ),

      companiesLaw,
      src(MC, "Professional licence for consulting", "https://mc.gov.sa/en/eservices/Pages/ServiceDetails.aspx?sID=47"),
      src(
        "Saudi Council of Engineers",
        "Licence for engineering offices and companies",
        "https://www.saudieng.sa/English/Eservices/Pages/Service-Details.aspx?pid=70",
      ),
      engineering30,
    ],
    reviewed,
  },
  {
    slug: "contracting",
    kind: "licence",
    name: "Contracting",
    what: "a contracting company",
    line: "Construction, fit-out and maintenance",
    title: "Contracting company setup in Saudi Arabia",
    seo: {
      title: "Contracting Licence in Saudi Arabia",
      description:
        "How a foreign contractor sets up in Saudi Arabia: ownership, contractor classification, the Saudi Contractors Authority, and what public projects ask for.",
      primaryKeyword: "contracting licence Saudi Arabia",
    },
    answer:
      "A foreign contractor can set up in Saudi Arabia, and MISA’s current guide lists no Saudi partner and no minimum capital for construction. For public work you also need membership of the Saudi Contractors Authority and, where the work requires it, a classification certificate.",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Minimum capital", value: "None listed in MISA’s guide" },
      { label: "Public work", value: "Saudi Contractors Authority membership" },
      { label: "Classification", value: "Where the public work requires it" },
    ],
    covers: [
      "New buildings and civil works",
      "Repairs, additions, alterations and fit-out",
      "Building on contract for private or public clients",
    ],
    ownership: [
      "MISA’s guide has no special conditions for contracting. A list of excluded activities still exists, so we confirm your activity code first.",
      "Foreign-owned contractors are classified by the same procedures as Saudi ones. The Contractor Classification Law says so directly.",
      "Design is a different matter. Engineering and architecture are [professional activities](/saudi/licences/professional), with their own registration.",
    ],
    approvals: [
      {
        who: "Ministry of Municipalities and Housing",
        what: "The classification certificate, by field, activity and grade. A public body may not accept a bid for classified work without it.",
      },
      {
        who: "Saudi Contractors Authority",
        what: "Membership, which public bodies require before they deal with a contractor.",
      },
      {
        who: "Your municipality, through Balady",
        what: "The commercial licence for your office, workshop or yard.",
        logo: "balady",
      },
      {
        who: "ZATCA, GOSI and the Ministry of Human Resources",
        what: "Current zakat or tax, social insurance and Saudization certificates, which go with every public bid.",
        logo: "zatca",
      },
    ],
    prepare: [
      "Audited financial statements",
      "A list of completed projects, with proof",
      "Your organisation chart and technical staff",
      "Accredited engineers. Firms with five or more need 30% of them to be Saudi",
      { text: "The foreign company’s registration, certified for use in Saudi Arabia", plan: "covered" },
    ],
    delays: [
      "Expecting public work on day one. Classification looks at finances, organisation, staff and past projects.",
      "Bidding outside the field or grade on your certificate.",
      "Government contracts above SAR 1 million, if your group is on MISA’s list of companies with a [regional headquarters](/guides/regional-headquarters-saudi-arabia) elsewhere in the region but none in the Kingdom.",
      "Quoting old tender rules. A new Government Tenders and Procurement Law was published in September 2026 and applies from the start of 2027.",
    ],
    faqs: [
      {
        q: "Can a foreign company own 100% of a contracting company in Saudi Arabia?",
        a: "MISA’s current investor guide lists no Saudi partner for contracting. We confirm your exact activity with MISA before you file, because the list of excluded activities is not printed in the guide.",
      },
      {
        q: "Do I need contractor classification for private projects?",
        a: "The classification law is about public work: public bodies may not accept a bid for classified work from a contractor without the certificate. For private work, ask the client what they expect, and the Saudi Contractors Authority about membership.",
      },
      {
        q: "Is building homes to sell contracting or real estate?",
        a: "The international activity codes that the Saudi list is based on class it as construction. Selling, letting and managing property is [real estate](/saudi/licences/real-estate). We check which code fits your plan before you register.",
      },
    ],
    guides: ["regional-headquarters-saudi-arabia", "company-setup-saudi-arabia", "llc-vs-branch-saudi-arabia"],
    related: ["professional", "real-estate", "industrial"],
    sources: [
      misaGuide,
      activityCodes,
      rhqContracting,
      commercialLicence,

      classificationLaw,
      src(
        GAZETTE,
        "Implementing Regulations of the Government Tenders and Procurement Law (Arabic)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4002573",
      ),
      src(
        GAZETTE,
        "Government Tenders and Procurement Law, Royal Decree M/76 (Arabic)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4001762",
      ),
      engineering30,
    ],
    reviewed,
  },
  {
    slug: "real-estate",
    kind: "licence",
    name: "Real estate",
    what: "a real estate company",
    line: "Development, brokerage and management",
    title: "Real estate company setup in Saudi Arabia",
    seo: {
      title: "Real Estate Licence in Saudi Arabia",
      description:
        "Real estate companies in Saudi Arabia under foreign ownership: the Fal brokerage licence, Wafi for off-plan sales, and the 2026 law on foreign ownership.",
      primaryKeyword: "real estate licence Saudi Arabia",
    },
    answer:
      "Foreign investors can set up real estate companies in Saudi Arabia. Brokers need a Fal licence, each off-plan project needs a Wafi licence, and since January 2026 a new law decides which property a foreign-owned company may own.",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Minimum capital", value: "None listed in MISA’s guide" },
      { label: "Brokerage", value: "Fal licence" },
      { label: "Off-plan sales", value: "Wafi licence for each project" },
    ],
    covers: [
      "Buying, selling and letting property",
      "Brokerage and marketing",
      "Property and facilities management",
      "Development, including off-plan sales",
    ],
    ownership: [
      "The company: MISA’s current investor guide lists no Saudi partner and no minimum capital for real estate. The old minimum of SAR 30 million per project, still quoted on many websites, is no longer in it.",
      "The property: under the law in force since 22 January 2026, unlisted Saudi companies with foreign owners may own property inside zones set by the Cabinet. Outside those zones, except in Makkah and Madinah, they may own what their activity or staff housing needs, with MISA’s approval.",
    ],
    approvals: [
      {
        who: "Real Estate General Authority: Fal",
        what: "The brokerage licence, also for marketing, managing and auctioning property.",
      },
      {
        who: "Real Estate General Authority: Wafi",
        what: "A licence for each project you sell or let off-plan.",
      },
      {
        who: "Ministry of Investment (MISA)",
        what: "Approval before a foreign-owned company buys property outside the zones.",
        logo: "misa",
      },
    ],
    prepare: [
      { text: "A commercial registration that names the real estate activity", plan: "covered" },
      "A qualified manager",
      { text: "A registered National Address", plan: "covered" },
      "For off-plan sales: clean title, a feasibility study, audited accounts and a separate escrow account",
    ],
    delays: [
      "Advertising a property without a licence for that advertisement.",
      "Verbal brokerage deals. Contracts must be written and deposited with the Authority.",
      "Buying land first and asking about the ownership zones afterwards.",
      "Choosing the wrong activity code. Building to sell may count as [construction](/saudi/licences/contracting).",
    ],
    faqs: [
      {
        q: "Can a foreigner own real estate in Saudi Arabia?",
        a: "Yes, under conditions. A law in force since 22 January 2026 lets non-Saudis own property inside zones set by the Cabinet. In Makkah and Madinah, individual owners must be Muslim. The Real Estate General Authority publishes the map of the zones.",
      },
      {
        q: "What is a Fal licence?",
        a: "The licence of the Real Estate General Authority for brokerage and related services. A company needs a commercial registration with the activity, a qualified manager and a National Address.",
      },
      {
        q: "What is Wafi?",
        a: "The programme for selling or letting projects before they are built. Every project gets its own licence, and buyers’ money goes into a separate escrow account.",
      },
    ],
    guides: ["foreign-ownership-saudi-arabia", "premium-residency-saudi-arabia", "saudi-government-portals"],
    related: ["contracting", "hospitality", "services"],
    sources: [
      misaGuide,
      brokerageRegulations,
      activityCodes,

      src(
        REGA,
        "Law of Real Estate Ownership and Investment by Non-Saudis",
        "https://rega.gov.sa/media/qpobkwq5/law-of-real-estate-ownership-and-investment-by-non-saudis.pdf",
      ),
      src(REGA, "Map of the ownership zones", "https://saudiproperties.rega.gov.sa/zones"),
      src(
        REGA,
        "Real Estate Brokerage Law",
        "https://rega.gov.sa/en/rules-regulations-and-guidelines/rules/real-estate-brokerage-law/",
      ),
      src(
        REGA,
        "Procedural manual for off-plan sales and leases",
        "https://rega.gov.sa/media/i0sd5oav/procedural-manual-for-sale-and-lease-of-off-plan-real-estate-projects.pdf",
      ),
      src(
        "Greenberg Traurig",
        "Implementing regulations on foreign ownership of real estate (July 2026)",
        "https://www.gtlaw.com/en/insights/2026/7/the-kingdom-of-saudi-arabia-publishes-implementing-regulations-to-the-foreign-ownership-of-real-estate-law",
      ),
    ],
    reviewed,
  },
  {
    slug: "transport",
    kind: "licence",
    name: "Transport and logistics",
    what: "a transport or logistics company",
    line: "Freight, delivery, customs and storage",
    title: "Transport and logistics company setup in Saudi Arabia",
    seo: {
      title: "Transport & Logistics Licence in Saudi Arabia",
      description:
        "Transport, freight, customs clearance and warehousing licences in Saudi Arabia for foreign owners: who issues them, the minimum fleet and what to prepare.",
      primaryKeyword: "transport licence Saudi Arabia",
    },
    answer:
      "Road transport in Saudi Arabia needs a licence from the Transport General Authority. MISA’s current guide lists no Saudi partner and no minimum capital for transport, but each licence has its own conditions, such as a minimum number of trucks.",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Minimum capital", value: "None listed in MISA’s guide" },
      { label: "Main approval", value: "Transport General Authority" },
      { label: "Heavy freight for hire", value: "At least 10 trucks" },
    ],
    covers: [
      "Moving goods or passengers by road",
      "Freight forwarding and broking",
      "Customs clearance",
      "Warehousing, courier and delivery",
    ],
    ownership: [
      "Older guides ask foreign land-transport companies for SAR 10 million in capital, three countries and ten years of experience. MISA’s investor guide dropped those conditions in 2025.",
      "The guide now lists no special ownership condition for transport. A list of excluded activities still applies, so we confirm your code before you buy or lease vehicles.",
    ],
    approvals: [
      {
        who: "Transport General Authority",
        what: "Licences for road freight, passenger transport and freight broking, through its Logisti platform.",
      },
      {
        who: "Zakat, Tax and Customs Authority (ZATCA)",
        what: "The customs clearance licence. It needs a clearance specialist and a classification specialist, both Saudi. One qualified person may hold both roles.",
        logo: "zatca",
      },
      {
        who: "Your municipality, through Balady",
        what: "The commercial licence for the office, yard or warehouse.",
        logo: "balady",
      },
      { who: "Saudi Food and Drug Authority (SFDA)", what: "A further licence for warehouses that store food." },
    ],
    prepare: [
      { text: "A commercial registration that names the exact transport activity", plan: "covered" },
      "For heavy freight for hire: at least 10 trucks, owned or finance-leased",
      { text: "Premises for the operation", plan: "covered" },
      "Social insurance and zakat certificates",
      "Your vehicles’ link to the Authority’s platform",
    ],
    delays: [
      "Starting work on the temporary trucking licence. It is there to complete the conditions, not to operate.",
      "A general activity on the commercial registration instead of the exact one.",
      "Customs clearance plans without Saudi specialists.",
      "Following guides that still name the Naql platform. Applications now go through Logisti.",
    ],
    faqs: [
      {
        q: "How many trucks do I need for a transport licence in Saudi Arabia?",
        a: "At least 10, for moving other people’s goods in trucks over 3.5 tonnes. They can be owned or finance-leased. Other transport activities have their own conditions.",
      },
      {
        q: "Does a freight forwarder need its own trucks?",
        a: "The freight broker licence does not list a fleet among its conditions. It is for companies only, and asks for the right commercial registration, current certificates, premises and a link to the Authority’s system.",
      },
      {
        q: "Does an online shop need a transport licence to deliver its own orders?",
        a: "Not a delivery platform licence, according to a 2026 circular of the Transport General Authority reported in the press. The shop still has to use licensed vehicles or a licensed carrier.",
      },
    ],
    guides: ["foreign-ownership-saudi-arabia", "commercial-registration-saudi-arabia", "saudi-government-portals"],
    related: ["trading", "technology", "industrial"],
    sources: [
      misaGuide,
      commercialLicence,
      foodLicence,

      src(
        "Bureau of Experts, published by MISA",
        "Road Transport Law",
        "https://misa.gov.sa/app/uploads/2025/07/Road-Transport-Law.pdf",
      ),
      src(TGA, "Licence issuance", "https://tga.gov.sa/en/activities-services/services/service/license-issuance"),
      src(TGA, "Rules for heavy goods transport (Arabic)", "https://www.tga.gov.sa/Regulations/Regulation/4785"),
      src(GAZETTE, "Rules for freight brokers (Arabic)", "https://www.uqn.gov.sa/details?p=23863"),
      src(
        "ZATCA",
        "Customs clearance rules (Arabic)",
        "https://zatca.gov.sa/ar/RulesRegulations/Documents/Customs-Clearance.pdf",
      ),
      deliveryCircular,
    ],
    reviewed,
  },
  {
    slug: "technology",
    kind: "industry",
    name: "Technology and e-commerce",
    what: "a technology or e-commerce company",
    line: "Software, platforms, cloud and online shops",
    title: "Technology and e-commerce company setup in Saudi Arabia",
    seo: {
      title: "E-commerce & Tech Company Setup, Saudi Arabia",
      description:
        "Setting up a software, platform or online shop business in Saudi Arabia: the entrepreneur route, store authentication, data protection and cloud rules.",
      primaryKeyword: "e-commerce licence Saudi Arabia",
    },
    answer:
      "Software and platform companies have no special ownership conditions in MISA’s current guide, and startups can use the entrepreneur route. An online shop that sells goods is a different case, because selling goods is normally treated as trading.",
    glance: [
      { label: "Software", value: "No Saudi partner listed in MISA’s guide" },
      { label: "Startups", value: "Entrepreneur route" },
      { label: "Online shops", value: "Plan for the trading conditions" },
      { label: "Personal data", value: "Data protection law applies" },
    ],
    covers: ["Software, apps and SaaS", "Marketplaces and platforms", "Cloud and hosting services", "Online shops"],
    ownership: [
      "Software and platforms: MISA’s guide lists no Saudi partner and no minimum capital. Technology startups with the backing of an approved support body can use the [entrepreneur route](/saudi/entrepreneur).",
      "Online shops: selling goods is classed as retail, so plan for the [trading conditions](/saudi/licences/trading) and let us confirm them with MISA for your case.",
      "Communications services need at least 40% Saudi ownership, or 30% for supportive communications.",
    ],
    approvals: [
      {
        who: "Saudi Center for Competitiveness and Business",
        what: "Authenticates online stores. It needs a valid commercial registration and a linked business bank account.",
      },
      {
        who: "Communications, Space and Technology Commission",
        what: "Registers cloud service providers. It is also the telecom regulator.",
      },
      {
        who: "Saudi Data and AI Authority (SDAIA)",
        what: "Registers companies whose main business is processing personal data, or that handle sensitive data.",
      },
      {
        who: "Transport General Authority",
        what: "Licenses platforms that deliver goods they do not own, or that match freight, according to a 2026 circular reported in the press.",
      },
    ],
    prepare: [
      "A short description of the product and how it earns money",
      { text: "For startups: a support letter from an approved university, incubator or fund", plan: "covered" },
      "For shops: a business bank account, a returns policy and your company details on the site",
      "A privacy notice, and a list of the personal data you collect",
    ],
    delays: [
      "Calling an online shop a technology company and missing the trading conditions.",
      "Trying to register on Maroof. Store authentication replaced it.",
      "Leaving data protection until after launch. The Personal Data Protection Law has been enforced since September 2024.",
      "Terms and conditions written for the old rules. A new Consumer Protection Law replaces the E-Commerce Law in 2027. Buyers keep a 7-day right to cancel, but its conditions and exceptions change.",
    ],
    faqs: [
      {
        q: "Can a foreigner start an e-commerce business in Saudi Arabia?",
        a: "Yes, with planning. If the shop sells goods, expect the trading conditions: a minimum capital, and either a Saudi partner with 25% or a presence in three markets with a five-year investment commitment. We confirm with MISA how they apply to your shop.",
      },
      {
        q: "Can a startup use the entrepreneur route?",
        a: "Yes, if it builds an innovative or technology product and has a support letter from a body that MISA accepts, such as a Saudi university or an accredited incubator.",
      },
      {
        q: "Do I need a licence for an app?",
        a: "We found no general licence for an app as such, but what it does may need one. Delivery, payments, health services and telecom each have their own regulator, so tell us what the app does and we check.",
      },
    ],
    guides: ["company-setup-saudi-arabia", "misa-investment-registration", "trademark-registration-saudi-arabia"],
    related: ["trading", "services", "transport"],
    sources: [
      misaGuide,
      activityCodes,
      deliveryCircular,

      misaFaq,
      storeAuthentication,
      ecommerceLaw,
      src(
        GAZETTE,
        "Consumer Protection Law, Royal Decree M/143 (Arabic)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4002491",
      ),
      src(
        "Communications, Space and Technology Commission",
        "Cloud computing registration",
        "https://www.cst.gov.sa/en/business/services/Cloud-Computing-Registration",
      ),
      src(
        "CMS",
        "The Personal Data Protection Law is now enforceable",
        "https://cms.law/en/are/legal-updates/new-sdaia-rules-and-guidelines-published-as-ksa-s-personal-data-protection-framework-is-now-enforceable",
      ),
    ],
    reviewed,
  },
  {
    slug: "healthcare",
    kind: "industry",
    name: "Healthcare",
    what: "a healthcare business",
    line: "Medical centres, labs, pharmacies, devices",
    title: "Healthcare company setup in Saudi Arabia",
    seo: {
      title: "Healthcare & Clinic Licence in Saudi Arabia",
      description:
        "Can a foreigner open a clinic in Saudi Arabia? Who may own clinics, medical centres and pharmacies, the Ministry of Health licence and SFDA approvals.",
      primaryKeyword: "clinic licence Saudi Arabia",
    },
    answer:
      "Foreign investors can open medical complexes, labs, day-surgery centres and hospitals with a Ministry of Health licence. A single clinic is different: its owner must be a Saudi doctor. Devices, cosmetics and supplements go through the Saudi Food and Drug Authority.",
    glance: [
      { label: "A single clinic", value: "Owned by a Saudi doctor" },
      { label: "Larger facilities", value: "No Saudi-owner condition in the Ministry’s guide" },
      { label: "Main approval", value: "Ministry of Health" },
      { label: "Devices, cosmetics", value: "Saudi Food and Drug Authority" },
    ],
    covers: [
      "Medical complexes, day-surgery centres and hospitals",
      "Laboratories and radiology centres",
      "Pharmacies",
      "Medical devices, cosmetics and food supplements",
    ],
    ownership: [
      "Clinics: the Private Health Institutions Law says a clinic’s owner must be a Saudi doctor, specialised in the clinic’s field and supervising it full-time.",
      "Larger facilities: the Ministry of Health’s licensing guide sets no Saudi-owner condition for medical complexes, laboratories, radiology centres, day-surgery centres or hospitals. It lists MISA’s document among the papers of a non-Saudi investor.",
      "Pharmacies: a royal decree of March 2025 opened retail pharmacies to foreign owners. Some official pages still show the old rule, so we confirm it with the Ministry before you commit.",
      "Importing devices or medicines to resell is [trading](/saudi/licences/trading), with its own capital conditions.",
    ],
    approvals: [
      {
        who: "Ministry of Health",
        what: "The facility licence, through its Seha platform. No facility may open before it is issued.",
      },
      {
        who: "Saudi Commission for Health Specialties",
        what: "Classifies and registers every doctor, nurse and technician.",
      },
      {
        who: "Saudi Food and Drug Authority (SFDA)",
        what: "Licenses medical device companies and approves each device. Cosmetics and supplements have their own listing.",
      },
      {
        who: "Your municipality and Civil Defence",
        what: "The licence and safety certificate for the building, needed before the final health licence. Hospital plans go to the Ministry of Health before building starts.",
        logo: "balady",
      },
    ],
    prepare: [
      "Premises that meet the municipal, safety and health requirements",
      "A Saudi administrative manager with a bachelor’s degree, for every type of facility",
      "A full-time medical or technical supervisor, who must be Saudi in the main cities. A hospital needs a Saudi medical director",
      "Clinical staff who are already classified, or can be",
      "An equipment list, a medical waste contract and a health information system",
    ],
    delays: [
      "Planning a single clinic under foreign ownership.",
      "A medical complex without a senior doctor in each main specialty on its licence.",
      "Fitting out the building before the health requirements for that type of facility are checked.",
      "Hiring staff whose classification is still open.",
    ],
    faqs: [
      {
        q: "Can a foreigner open a clinic in Saudi Arabia?",
        a: "Not a single clinic: the law asks for a Saudi doctor as its owner. A foreign investor can instead apply for a medical complex or another type of facility, which has no Saudi-owner condition in the Ministry’s licensing guide.",
      },
      {
        q: "Can a foreign company own a pharmacy in Saudi Arabia?",
        a: "Since a royal decree of March 2025, yes. The decree is a step before a wider healthcare law, and some official pages still show the earlier rule, so we confirm the current practice before you commit.",
      },
      {
        q: "What does a medical device importer need?",
        a: "An establishment licence from the Saudi Food and Drug Authority, marketing authorisation for each device, and the trading conditions for a foreign-owned company.",
      },
    ],
    guides: ["foreign-ownership-saudi-arabia", "company-setup-saudi-arabia", "document-attestation-saudi-arabia"],
    related: ["trading", "industrial", "education"],
    sources: [
      misaGuide,
      src(
        "Ministry of Health",
        "Investor’s guide to health facility licensing",
        "https://www.moh.gov.sa/eServices/Licences/Documents/Investors-Guide-to-Health-facilities-Licensing.pdf",
      ),
      src(
        "Ministry of Health",
        "Private Health Institutions Law and regulations (Arabic)",
        "https://www.moh.gov.sa/Ministry/Rules/Documents/Private-Health-Institutions-Law.pdf",
      ),
      src(
        GAZETTE,
        "Amendment of the Private Health Institutions Law (Arabic)",
        "https://www.uqn.gov.sa/details?p=21415",
      ),
      src(
        "Latham & Watkins",
        "Decree permitting foreign ownership of retail pharmacies (2025)",
        "https://lw.com/en/admin/upload/SiteAttachments/Saudi-Arabia-Issues-Decree-to-Permit-Foreign-Ownership-of-Retail-Pharmacies.pdf",
      ),
      src(
        "Saudi Food and Drug Authority (SFDA)",
        "Licensing of medical device establishments",
        "https://www.sfda.gov.sa/sites/default/files/2023-03/RequirementsLicensingMDEstablishments_0.pdf",
      ),
      src(
        "Saudi Commission for Health Specialties",
        "Mumaris Plus: questions and answers",
        "https://scfhs.org.sa/en/mumaris-faq",
      ),
    ],
    reviewed,
  },
  {
    slug: "hospitality",
    kind: "industry",
    name: "Restaurants and hospitality",
    what: "a restaurant, café or hotel",
    line: "Restaurants, cafés, hotels and travel",
    title: "Restaurant and hospitality setup in Saudi Arabia",
    seo: {
      title: "Restaurant & Café Licence in Saudi Arabia",
      description:
        "Opening a restaurant, café or hotel in Saudi Arabia as a foreign owner: the municipal licence, Civil Defence, tourism licences and the new 2026 rules.",
      primaryKeyword: "restaurant licence Saudi Arabia",
    },
    answer:
      "A foreign owner can open a restaurant, café or hotel in Saudi Arabia: MISA’s current guide lists no Saudi partner and no minimum capital for them. The municipal licence comes after Civil Defence approval, and hotels and travel agencies also need the Ministry of Tourism.",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Minimum capital", value: "None listed in MISA’s guide" },
      { label: "Restaurants, cafés", value: "Civil Defence, then the municipality" },
      { label: "Hotels, travel agencies", value: "Ministry of Tourism" },
    ],
    covers: [
      "Restaurants, cafés and cloud kitchens",
      "Hotels and serviced apartments",
      "Travel agencies",
      "Food production and catering",
    ],
    ownership: [
      "MISA’s guide has no special ownership conditions for restaurants or tourism. Tourism tied to pilgrimage was closed to foreign investors under the older rules, so we check that part case by case.",
      "Importing food to resell is [trading](/saudi/licences/trading), not hospitality. Making it in a plant is [industrial](/saudi/licences/industrial).",
    ],
    approvals: [
      {
        who: "Your municipality, through Balady",
        what: "The commercial licence for each branch. The commercial registration has to name the activity.",
        logo: "balady",
      },
      { who: "Civil Defence", what: "The safety approval, which comes before the municipal licence." },
      {
        who: "Ministry of Tourism",
        what: "Licences for hotels, serviced apartments and travel agencies, with an inspection for hotels.",
      },
      {
        who: "Saudi Food and Drug Authority (SFDA)",
        what: "A licence for food factories and food warehouses. We check with SFDA whether a central kitchen needs one.",
      },
    ],
    prepare: [
      "A site whose zoning allows the activity",
      "Kitchen layout, signs and safety plan",
      { text: "A commercial registration worded like the licence you apply for", plan: "covered" },
      "For hotels: the brand agreement and the classification you aim for",
      "For franchises: the franchise agreement and the [trademark](/guides/trademark-registration-saudi-arabia)",
    ],
    delays: [
      "Signing the lease before anyone has checked the Civil Defence and municipal requirements for that building.",
      "Quoting the old four classes of travel licence. Since September 2026 there are two.",
      "Applying for a holiday-home licence as a company. That one is for individuals only.",
      "Saudi hiring targets in tourism, which rise in steps until 2028.",
    ],
    faqs: [
      {
        q: "Can a foreigner open a restaurant in Saudi Arabia?",
        a: "Yes. MISA’s current investor guide lists no Saudi partner and no minimum capital for restaurants. You register the investment, get the commercial registration, then the Civil Defence approval and the municipal licence for the site.",
      },
      {
        q: "Who licenses hotels in Saudi Arabia?",
        a: "The Ministry of Tourism. It asks for the commercial registration, the municipal licence, the Civil Defence permit and proof of the brand rights, and inspects the hotel. A new regulation applies from July 2027.",
      },
      {
        q: "Does every branch need its own licence?",
        a: "The municipal licence belongs to the site, so each branch needs one. The company itself keeps one commercial registration for the whole Kingdom.",
      },
    ],
    guides: ["company-setup-saudi-arabia", "trademark-registration-saudi-arabia", "saudi-government-portals"],
    related: ["real-estate", "trading", "services"],
    sources: [
      misaGuide,
      olderList,
      src(
        GAZETTE,
        "Regulation of private hospitality units (Arabic, 2026)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4001817",
      ),
      src(
        GAZETTE,
        "Start date of the hospitality regulation (Arabic, 2026)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4001830",
      ),

      src(
        MOMAH,
        "Municipal requirements for restaurants (Arabic, 2025)",
        "https://momah.gov.sa/sites/default/files/2025-04/ashtratat%20almta%60m.pdf",
      ),
      commercialLicence,
      src(
        GAZETTE,
        "Regulation of tourist hospitality facilities (Arabic, 2026)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4001816",
      ),
      src(
        GAZETTE,
        "Regulation of travel and tourism services (Arabic, 2026)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4001822",
      ),
      foodLicence,
      src(
        "Clyde & Co",
        "Saudization in tourism (February 2026)",
        "https://www.clydeco.com/en/insights/2026/02/new-ministry-of-tourism-policy-on-saudisation",
      ),
    ],
    reviewed,
  },
  {
    slug: "education",
    kind: "industry",
    name: "Education and training",
    what: "a school or training centre",
    line: "Schools, nurseries and training centres",
    title: "School and training centre setup in Saudi Arabia",
    seo: {
      title: "School & Training Centre Licence, Saudi Arabia",
      description:
        "Opening a private school or training centre in Saudi Arabia as a foreign investor: Ministry of Education and TVTC licences, and the law starting in 2027.",
      primaryKeyword: "training centre licence Saudi Arabia",
    },
    answer:
      "Foreign investors can open schools and training centres in Saudi Arabia. Schools are licensed by the Ministry of Education, under a new law that starts in January 2027. Training centres are licensed by the Technical and Vocational Training Corporation (TVTC).",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Minimum capital", value: "None listed in MISA’s guide" },
      { label: "Schools", value: "Ministry of Education" },
      { label: "Training centres", value: "TVTC" },
    ],
    covers: ["Private and international schools", "Kindergartens and nurseries", "Training centres and institutes"],
    ownership: [
      "MISA’s current investor guide lists no Saudi partner and no minimum capital for education. A law firm that follows the sector reads the rules the same way for companies that operate schools.",
      "TVTC states that foreign investors may hold a private training licence.",
    ],
    approvals: [
      {
        who: "Ministry of Education",
        what: "The school licence. Under the new rules a qualification document comes first, and it does not yet allow enrolment, fees or contracts with parents.",
      },
      {
        who: "Technical and Vocational Training Corporation (TVTC)",
        what: "The training licence, in two steps: the centre first, then its programmes.",
      },
      {
        who: "Your municipality and Civil Defence",
        what: "The building licence and safety certificate, to the standard for schools or training.",
        logo: "balady",
      },
    ],
    prepare: [
      "A building that meets the requirements for a school or training centre",
      "An engineer’s report on the building and the number of students it can hold",
      "A study plan that includes the national identity subjects, or accredited training programmes",
      "A qualified principal or centre manager, and qualified teachers or trainers",
    ],
    delays: [
      "Advertising a school before its licence is issued, which the new regulation forbids.",
      "Building a business on online-only training. TVTC has no licence for it.",
      "A commercial registration whose activity does not match TVTC’s codes.",
      "A municipal licence issued under a different commercial registration from the application.",
    ],
    faqs: [
      {
        q: "Can a foreigner open a school in Saudi Arabia?",
        a: "Yes. The school needs a licence from the Ministry of Education. A new General Education Law and a regulation for private schools start on 20 January 2027, so check which rules your application falls under.",
      },
      {
        q: "How do I get a training centre licence in Saudi Arabia?",
        a: "From the Technical and Vocational Training Corporation. It licenses the centre first and then activates each programme, which needs a prepared building, municipal and Civil Defence papers, accredited programmes and staff.",
      },
      {
        q: "Can I run online training only?",
        a: "TVTC has no licence for online-only training. A licensed centre needs premises.",
      },
    ],
    guides: ["company-setup-saudi-arabia", "foreign-ownership-saudi-arabia", "saudi-government-portals"],
    related: ["services", "healthcare", "technology"],
    sources: [
      misaGuide,
      src(
        "Ministry of Education",
        "Licences for private schools (Tarakhees)",
        "https://moe.gov.sa/en/services/unified-services-guide/tarakhees",
      ),
      src(
        GAZETTE,
        "Regulation for private educational institutions (Arabic, 2026)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4002248",
      ),
      src(
        GAZETTE,
        "General Education Law, Royal Decree M/36 (Arabic, 2026)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4001463",
      ),
      tvtcFaq,
      src(
        "Al Tamimi & Company",
        "Opening a school in Saudi Arabia: the new education law",
        "https://www.tamimi.com/news/opening-a-school-in-saudi-arabia-what-the-new-education-law-means-for-international-educators/",
      ),
    ],
    reviewed,
  },
  {
    slug: "energy",
    kind: "industry",
    name: "Energy and mining",
    what: "an energy or mining company",
    line: "Power, solar, fuels, mining and suppliers",
    title: "Energy and mining company setup in Saudi Arabia",
    seo: {
      title: "Energy & Mining Company Setup, Saudi Arabia",
      description:
        "Setting up an energy, solar, fuel or mining company in Saudi Arabia: which regulator licenses what, what exploration needs and how suppliers register.",
      primaryKeyword: "mining licence Saudi Arabia",
    },
    answer:
      "Energy and mining companies need a sector licence on top of their registration: from the electricity regulator for power, the Ministry of Energy for fuels, or the Ministry of Industry and Mineral Resources for mining. MISA’s current guide lists no Saudi partner for these sectors.",
    glance: [
      { label: "Saudi partner", value: "None listed in MISA’s guide" },
      { label: "Exploration, quarries", value: "Capital of at least SAR 100,000" },
      { label: "Power and solar", value: "Saudi Electricity Regulatory Authority" },
      { label: "Fuels", value: "Ministry of Energy" },
    ],
    covers: [
      "Power generation, solar and district cooling",
      "Fuels and petrochemical products",
      "Exploration, mining and quarrying",
      "Suppliers and contractors to large industrial projects",
    ],
    ownership: [
      "MISA’s guide sets no special share or capital for energy or mining. Oil exploration and production was closed to foreign investors under the older rules, and MISA’s current list of excluded activities is not printed in the guide, so we confirm your activity first.",
      "Engineering consulting for these sectors is a [professional activity](/saudi/licences/professional). Plants that make equipment need an [industrial licence](/saudi/licences/industrial).",
    ],
    approvals: [
      {
        who: "Saudi Electricity Regulatory Authority",
        what: "Licences for generation, transmission, distribution, retail and district cooling. Generation needs one before building starts.",
      },
      {
        who: "Ministry of Energy",
        what: "Licences to sell, buy, transport, store or process fuels and petrochemical products.",
      },
      {
        who: "Ministry of Industry and Mineral Resources",
        what: "Exploration, mining and quarry licences under the Mining Investment Law, through its Ta’adeen platform.",
      },
      {
        who: "Ministry of Municipalities and Housing",
        what: "Contractor classification, for public works that require it.",
      },
    ],
    prepare: [
      "For exploration: a Saudi-registered company with capital of at least SAR 100,000, earth-science expertise, proof of funds and a work programme",
      "For a quarry: the same capital, and a Saudi in charge of the site",
      "For solar: the size of the system and whether it feeds the grid",
      "For suppliers: registration, zakat or tax, VAT and social insurance certificates, and often a cybersecurity certificate",
    ],
    delays: [
      "Treating supplier registration with a large company as a contract. It only lets you be invited.",
      "Producing on a first-stage industrial licence.",
      "Starting to build a power plant before the generation licence.",
      "Working from old solar limits. Since November 2026 a site can generate up to 50 MW for its own use, with a study permit and licence above 2 MW.",
    ],
    faqs: [
      {
        q: "Can a foreign company own a mining company in Saudi Arabia?",
        a: "MISA’s current investor guide lists no Saudi partner for mining, and one legal commentary describes the sector as open to full foreign ownership. The company must be registered in Saudi Arabia before it applies for an exploration licence.",
      },
      {
        q: "Do I need a licence for a solar system in Saudi Arabia?",
        a: "Above 2 MW, yes: a study permit and a generation licence from the electricity regulator. Smaller systems connected to the grid need a contractor or consultant qualified by the Ministry of Energy’s committee.",
      },
      {
        q: "How do I become a supplier to a large Saudi energy company?",
        a: "Register the company, get its zakat or tax, VAT and social insurance certificates, then apply on the buyer’s supplier portal. Registration does not guarantee work.",
      },
    ],
    guides: ["foreign-ownership-saudi-arabia", "regional-headquarters-saudi-arabia", "llc-vs-branch-saudi-arabia"],
    related: ["industrial", "contracting", "professional"],
    sources: [
      misaGuide,
      olderList,
      classificationLaw,
      industrialLicence,
      src(
        "Ministry of Industry and Mineral Resources",
        "Mining licences on Ta’adeen",
        "https://mim.gov.sa/en/services/31357",
      ),

      src(GAZETTE, "Regulations of the Electricity Law (Arabic)", "https://www.uqn.gov.sa/details?p=18640"),
      src(
        GAZETTE,
        "Regulation for own-use solar systems (Arabic, November 2026)",
        "https://www.uqn.gov.sa/decisions-and-regulations/4002394",
      ),
      src(GAZETTE, "Regulations of the Mining Investment Law (Arabic)", "https://www.uqn.gov.sa/details?p=17299"),
      src(
        "Bureau of Experts, published by MISA",
        "Petroleum and Petrochemical Products Law",
        "https://misa.gov.sa/app/uploads/2025/07/Law-of-Petroleum-and-Petrochemical-Products.pdf",
      ),
      src(
        "Mondaq",
        "Foreign investment and the Saudi Mining Investment Law",
        "https://www.mondaq.com/saudiarabia/mining/1601684/fdi-and-the-saudi-mining-investment-law",
      ),
      src("Aramco", "Become a supplier", "https://www.aramco.com/en/what-we-do/suppliers/become-a-supplier"),
    ],
    reviewed,
  },
];
