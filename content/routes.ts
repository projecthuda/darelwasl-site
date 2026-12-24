import {
  companiesLaw,
  crLaw,
  hcchStatus,
  investmentLaw,
  investmentRegs,
  misaFaq,
  misaGuide,
  prEntrepreneur,
  scbcService,
  zakatGuideline,
} from "./guide-sources";
import type { SetupRoute, Station } from "./types";

/**
 * The steps of company setup. Each route lists the steps it takes; the first call,
 * checklist, commercial registration, activation, bank and open steps are on every route.
 * Wording comes from Wasl Arabia's own service copy.
 */
export const stations: Record<string, Station> = {
  "first-call": {
    id: "first-call",
    name: "First call",
    summary: "A 15 to 30 minute consultation",
    detail: "A 15 to 30 minute consultation. We confirm your activities, your ownership and the route that fits.",
  },
  checklist: {
    id: "checklist",
    name: "Requirements\nchecklist",
    summary: "In writing, before you spend anything",
    detail: "A written list of the documents and steps for your case, before you spend time or money.",
  },
  documents: {
    id: "documents",
    name: "Documents\nattested",
    termAr: "تصديق الوثائق",
    summary: "Attested, legalised and translated",
    detail: "Corporate and personal documents attested, legalised and translated into Arabic where required.",
  },
  investment: {
    id: "investment",
    name: "Investment\nregistration",
    termAr: "تسجيل الاستثمار",
    summary: "With the Ministry of Investment (MISA)",
    detail:
      "Registration of the foreign investment with the Ministry of Investment (MISA), with submissions prepared step by step.",
  },
  "startup-docs": {
    id: "startup-docs",
    name: "Supporting\ndocuments",
    summary: "Business model and supporting documents",
    detail: "Your business model and the supporting documentation the entrepreneur option asks for.",
  },
  "entrepreneur-reg": {
    id: "entrepreneur-reg",
    name: "Entrepreneur\nregistration",
    summary: "Under the entrepreneur option",
    detail: "Submission under the entrepreneur option, with the supporting documents in place.",
  },
  cr: {
    id: "cr",
    name: "Commercial\nregistration",
    termAr: "السجل التجاري",
    summary: "Formation, licensing and your CR",
    detail: "Company formation and licensing, ending with your commercial registration (CR).",
  },
  activation: {
    id: "activation",
    name: "Activation",
    summary: "National Address, ZATCA, GOSI, Chamber, portals",
    detail: "National Address, ZATCA, GOSI, Chamber of Commerce and government portals, set up in the right order.",
  },
  bank: {
    id: "bank",
    name: "Bank and\ninvoicing",
    termAr: "الحساب البنكي",
    summary: "Banking and invoicing readiness",
    detail: "Banking and invoicing readiness, so you can trade and get paid.",
  },
  open: {
    id: "open",
    name: "Open for\nbusiness",
    summary: "Ongoing PRO/GRO support if you want it",
    detail: "Your company is operational. Ongoing PRO/GRO support picks up from here if you want it.",
  },
};

export const routes: SetupRoute[] = [
  {
    slug: "foreign-investors",
    line: "Foreign investor",
    color: "blue",
    title: "Foreign investor company setup in Jeddah",
    summary:
      "For overseas founders and international companies that want a compliant Saudi company under the MISA (general investment) route, plus a clear plan to become operational.",
    stations: ["first-call", "checklist", "documents", "investment", "cr", "activation", "bank", "open"],
    forWho: [
      "Overseas founders setting up their first Saudi company",
      "Foreign companies expanding into the Kingdom",
      "Investors who want 100% ownership where the activity allows it",
    ],
    needFromYou: [
      "A short description of your activities",
      "Ownership: individual, parent company or shareholders",
      "Nationality and residency of the owners",
      "Preferred structure (company or branch), if you have one",
      "Target start month",
      "The documents you already have",
    ],
    youGet: [
      "The right route confirmed for your activities and ownership",
      "A written requirements checklist you can review",
      "An activation plan for registrations, portals and address",
      "Optional ongoing PRO/GRO support after setup",
    ],
    notes: [
      "100% foreign ownership is possible in many activities, but some activities are restricted or have conditions. We confirm yours before execution.",
      "Most of the process can be prepared remotely. Some steps may need you in person, depending on your case.",
    ],
    registration: "Investment registration with MISA, then commercial registration",
    seo: {
      title: "Foreign Investor Setup in Jeddah (MISA Route)",
      description:
        "Set up a foreign-owned company in Jeddah, Saudi Arabia, under the MISA route: written checklist, attestation, investment registration, CR and activation.",
    },
    whatsappIntro: "Hello Wasl Arabia, I want to set up a company in Jeddah as a foreign investor.",
    guides: [
      "company-setup-saudi-arabia",
      "misa-investment-registration",
      "foreign-ownership-saudi-arabia",
      "llc-vs-branch-saudi-arabia",
      "document-attestation-saudi-arabia",
      "investor-visa-saudi-arabia",
      "company-setup-jeddah",
      "business-bank-account-saudi-arabia",
      "start-business-saudi-arabia-from-india",
      "start-business-saudi-arabia-from-pakistan",
      "start-business-saudi-arabia-from-uae",
      "regional-headquarters-saudi-arabia",
    ],
    parts: [
      {
        type: "table",
        title: "Which kind of investor are you?",
        lede: "MISA registers some investors directly and has no published route for others. Find your line first, because everything after it depends on it.",
        caption: "How each kind of foreign owner registers",
        head: ["You are", "How you register", "What MISA asks for"],
        rows: [
          [
            "A foreign company",
            "Directly with MISA",
            "Its commercial registration and last financial statements, certified for Saudi use, and who owns it",
          ],
          [
            "A person who owns a company abroad",
            "Through that company",
            "The same papers. The Saudi company then belongs to your company, not to you",
          ],
          [
            "A holder of Premium Residency",
            "Directly, in your own name",
            "Proof of the residency, without the company papers",
          ],
          [
            "A startup founder",
            "On the [entrepreneur route](/saudi/entrepreneur)",
            "A support letter from an approved body",
          ],
          [
            "None of these",
            "We found no published route",
            "Usually you form or use a company abroad first. Ask us before you spend anything",
          ],
        ],
      },
      {
        type: "grid",
        title: "Three decisions to make before we file",
        lede: "Changing any of these later means new filings with several authorities.",
        items: [
          {
            title: "The activity",
            detail:
              "You register for specific activities from an official list. Many allow full foreign ownership. Some need a Saudi partner, a minimum capital or MISA’s approval. See [who can own what](/guides/foreign-ownership-saudi-arabia).",
          },
          {
            title: "The legal form",
            detail:
              "A limited liability company is a separate Saudi company. A branch is your foreign company itself, working here. See [LLC or branch](/guides/llc-vs-branch-saudi-arabia).",
          },
          {
            title: "The people named",
            detail:
              "The owner, the manager and whoever signs. The manager’s name goes on the commercial registration, and it decides who can get a visa for that post.",
          },
          {
            title: "Where in Jeddah",
            detail:
              "Your activity decides what kind of address you need. Every place of business needs a municipal licence for that exact address, an office too. A shop, restaurant, workshop or warehouse has more conditions.",
          },
        ],
      },
      {
        type: "pair",
        lists: [
          {
            title: "What usually goes wrong",
            items: [
              "Papers certified for the wrong route: an apostille where the embassy was needed, or the other way round",
              "An activity code that brings conditions the business does not need",
              "The person behind the company not disclosed. MISA now asks every applicant who the final owner is",
              "A lease signed before the activity was checked against the address",
            ],
          },
          {
            title: "What stays with you every year",
            items: [
              "MISA’s annual update of the investment registration",
              "The annual confirmation of the commercial registration",
              "Tax, zakat and social insurance filings",
              "Renewals of licences, permits and residence permits",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a Saudi partner?",
        a: "For most activities MISA’s current guide lists no such rule. Trading, telecoms and some professional services do have one: trading, for example, asks for a 25% Saudi partner, or much higher conditions for full ownership. We check your activity on the first call.",
      },
      {
        q: "Is it still called a MISA licence?",
        a: "People still call it that, but since 2025 it is an investment registration. The step comes at the same point: before the company is formed. [What changed](/guides/misa-investment-registration).",
      },
      {
        q: "Do I have to be in Jeddah to set up?",
        a: "Most of it can be prepared while you are abroad. Some steps may need you in person, depending on your bank, your manager and your activity. We tell you which ones before you book a flight.",
      },
      {
        q: "Can my company trade outside Jeddah?",
        a: "Yes. One commercial registration covers the whole Kingdom. A shop or branch office in another city needs its own municipal licence there.",
      },
    ],
    reviewed: "2026-12-24",
    sources: [misaGuide, investmentLaw, investmentRegs, misaFaq, scbcService, crLaw, companiesLaw],
  },
  {
    slug: "entrepreneur",
    line: "Entrepreneur",
    color: "orange",
    title: "Entrepreneur company setup in Jeddah",
    summary:
      "For founder-led startups using the entrepreneur option, with the right supporting documents prepared and a structured path to activation.",
    stations: ["first-call", "checklist", "startup-docs", "entrepreneur-reg", "cr", "activation", "bank", "open"],
    forWho: [
      "Founders and startups using an entrepreneur option",
      "Teams that want structured activation without surprises",
      "Founders who want every step documented and confirmed",
    ],
    needFromYou: [
      "A short description of your activities",
      "Ownership and shareholders",
      "Your business model or product, at a high level",
      "The documents you already have",
    ],
    youGet: [
      "A written requirements checklist",
      "A clear view of route fit and the supporting documents needed",
      "Calm, documented coordination of every step",
      "Optional ongoing PRO/GRO support after setup",
    ],
    notes: [
      "Eligibility for the entrepreneur option depends on your activity and documents. We confirm fit at the first call.",
    ],
    registration: "Entrepreneur registration, then commercial registration",
    seo: {
      title: "Startup & Entrepreneur Setup in Jeddah",
      description:
        "Set up your startup in Jeddah, Saudi Arabia, under the entrepreneur option: route fit, supporting documents, registration, CR and activation.",
    },
    whatsappIntro: "Hello Wasl Arabia, I want to set up my startup in Jeddah on the entrepreneur route.",
    guides: [
      "company-setup-saudi-arabia",
      "misa-investment-registration",
      "foreign-ownership-saudi-arabia",
      "commercial-registration-saudi-arabia",
      "premium-residency-saudi-arabia",
      "trademark-registration-saudi-arabia",
    ],
    parts: [
      {
        type: "text",
        title: "What this route is",
        text: [
          "MISA has a separate registration for startups, called “Registration for Entrepreneurial Establishments”. It is meant for new companies that build something innovative or work with emerging technology, and that an approved body in Saudi Arabia supports.",
          "The difference is what you have to show. A foreign company shows its registration and its accounts. A founder shows a support letter. So you can register in your own name, without a company abroad.",
        ],
      },
      {
        type: "lines",
        title: "The support letter",
        lede: "Everything on this route rests on it. These are MISA’s conditions.",
        items: [
          {
            title: "Who writes it",
            detail:
              "MISA’s Investor Guide says a Saudi university or an accredited business incubator. Its website also names venture capital funds. Ask the body whether MISA accepts its letter before you join a programme.",
          },
          {
            title: "What it must say",
            detail: "Your activity, with its official code, and who owns the startup with what share.",
          },
          {
            title: "If you already live in Saudi Arabia",
            detail: "Add a no-objection letter from your employer and a copy of your residence permit.",
          },
          {
            title: "What it does not do",
            detail:
              "It does not replace approvals your activity needs from its own regulator, such as for finance, health or transport.",
          },
        ],
      },
      {
        type: "table",
        title: "Entrepreneur or foreign investor?",
        caption: "The two MISA routes compared",
        head: ["Point", "Entrepreneur", "Foreign investor"],
        rows: [
          ["For", "A founder with a new product or technology", "An existing company that expands here"],
          ["What you show", "A support letter", "Company registration and last financial statements, certified"],
          ["In whose name", "Your own", "Your foreign company’s, unless you hold Premium Residency"],
          ["Papers to certify abroad", "Fewer", "The company papers, by apostille or embassy"],
          ["After registration", "An update with MISA every year", "An update with MISA every year"],
        ],
        note: "Not a startup? A shop, a restaurant or a contracting firm belongs on the [foreign investor route](/saudi/foreign-investors).",
      },
      {
        type: "pair",
        lists: [
          {
            title: "This route fits when",
            items: [
              "Your product is new here, or uses emerging technology",
              "A Saudi university or an accredited incubator is ready to support it",
              "You want to own the company in your own name",
              "You can describe what it does in one clear activity",
            ],
          },
          {
            title: "What comes with it",
            items: [
              "You own the company yourself, with the partners you name",
              "After an approved investment round you may qualify for [Premium Residency](/guides/premium-residency-saudi-arabia) as an entrepreneur",
              "The company has the same yearly duties as any other: tax, social insurance and confirmations",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use this route while I am employed in Saudi Arabia?",
        a: "Yes, with a no-objection letter from your employer. Without this route or Premium Residency, running your own business on a work iqama is not allowed.",
      },
      {
        q: "Do you get the support letter for me?",
        a: "The university or incubator decides, on your product and your plan. We tell you what the letter has to contain, help you prepare the papers, and take over once you have it.",
      },
      {
        q: "Do I need capital to register as an entrepreneur?",
        a: "We found no general minimum for this route in MISA’s guide. Your activity can still have one, and a joint-stock company has its own. We check both.",
      },
      {
        q: "What if my startup changes its product?",
        a: "Tell us before you change it. The activity and the ownership are named in the support letter and in MISA’s registration, so a change goes to MISA first and then to the commercial registration.",
      },
    ],
    reviewed: "2026-12-24",
    sources: [misaGuide, misaFaq, investmentLaw, investmentRegs, prEntrepreneur],
  },
  {
    slug: "gcc",
    line: "GCC national",
    color: "green",
    title: "Company setup in Jeddah for GCC nationals",
    summary:
      "For GCC nationals formalising a Saudi entity. The route skips the foreign investment steps and goes straight to formation.",
    stations: ["first-call", "checklist", "cr", "activation", "bank", "open"],
    forWho: [
      "GCC nationals formalising a Saudi entity",
      "Founders who want a shorter route with structured activation",
      "Setups that need PRO/GRO continuity after formation",
    ],
    needFromYou: [
      "A short description of your activities",
      "Ownership and partners",
      "Document readiness: ready or in progress",
      "Contact details and preferred language",
    ],
    youGet: [
      "A written requirements checklist",
      "Formation and licensing prepared step by step",
      "Coordination of portals and registrations",
      "Optional ongoing PRO/GRO support",
    ],
    notes: ["Requirements still depend on the activity. We confirm them at the first call."],
    registration: "Commercial registration directly",
    seo: {
      title: "Company Setup in Jeddah for GCC Nationals",
      description:
        "Company setup in Jeddah, Saudi Arabia, for GCC nationals: requirements checklist, formation and CR, activation and portals. A shorter route, step by step.",
    },
    whatsappIntro: "Hello Wasl Arabia, I am a GCC national and want to set up a company in Jeddah.",
    guides: [
      "start-business-saudi-arabia-from-uae",
      "company-setup-jeddah",
      "commercial-registration-saudi-arabia",
      "corporate-tax-zakat-saudi-arabia",
      "saudi-government-portals",
      "trademark-registration-saudi-arabia",
    ],
    parts: [
      {
        type: "table",
        title: "How it differs from the foreign route",
        lede: "MISA treats a GCC investor as a local one, as long as there is no foreign owner behind the company.",
        caption: "Setting up as a GCC national compared with a foreign investor",
        head: ["Point", "GCC national", "Foreign investor"],
        rows: [
          ["First registration", "Ministry of Commerce", "Ministry of Investment (MISA)"],
          ["Yearly MISA update", "Not needed", "Needed"],
          ["MISA’s conditions for foreign owners", "Do not apply", "Apply to some activities"],
          ["Zakat or income tax on your share", "Zakat, as for Saudis", "Income tax"],
          ["Licences for the activity", "Needed", "Needed"],
        ],
      },
      {
        type: "lines",
        title: "Who can use this route",
        items: [
          {
            title: "A citizen of a GCC country",
            detail:
              "Bahrain, Kuwait, Oman, Qatar or the United Arab Emirates. Living there is not enough: it goes by nationality.",
          },
          {
            title: "A company owned only by GCC citizens",
            detail: "It registers through the Ministry of Commerce as well. We ask for papers that show every owner.",
          },
          {
            title: "A GCC company with a foreign owner",
            detail:
              "MISA treats this as foreign investment, even if the foreign share is small. You take the [foreign investor route](/saudi/foreign-investors).",
          },
          {
            title: "A GCC and a foreign partner together",
            detail: "The foreign partner brings the company under MISA. We plan both owners’ papers side by side.",
          },
        ],
      },
      {
        type: "text",
        title: "Papers from home",
        text: [
          "Papers from Bahrain and Oman need an apostille. The Emirates, Kuwait and Qatar are not in the Apostille Convention, so their papers go through the foreign ministry there and then the Saudi embassy or consulate.",
          "If you come as an individual there is usually less to certify. We tell you which papers your case needs before you send anything. See [attestation](/saudi/attestation-translation).",
        ],
      },
      {
        type: "pair",
        lists: [
          {
            title: "What still applies to you",
            items: [
              "The licence for your activity, such as a municipal licence for a shop or restaurant",
              "National Address, tax and zakat registration, and social insurance for staff",
              "The yearly confirmation of the commercial registration",
              "Work permits and Saudization rules for the people you hire",
            ],
          },
          {
            title: "What usually holds it up",
            items: [
              "A foreign shareholder further up in the company at home",
              "UAE or Qatari papers sent for an apostille",
              "A trade name that is taken, or too close to a registered mark",
              "Premises rented before the activity was checked",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do GCC nationals need a MISA registration?",
        a: "No, as long as no foreign owner stands behind the company. GCC citizens, and companies they fully own, register through the Ministry of Commerce.",
      },
      {
        q: "I live in Dubai but I am not a UAE citizen. Can I use this route?",
        a: "No. The route goes by nationality. A resident of the Emirates sets up as a foreign investor, often through a company they own there.",
      },
      {
        q: "Can I open a branch of my GCC company?",
        a: "We check two things first: that every owner is a GCC citizen, and which form suits the work. Send us the company’s papers and we tell you which registration applies.",
      },
      {
        q: "Do I pay zakat or income tax?",
        a: "Zakat on the share that belongs to Saudi and GCC citizens, and income tax on the share of other owners. The company files both with ZATCA where both apply.",
      },
    ],
    reviewed: "2026-12-24",
    sources: [misaFaq, misaGuide, crLaw, companiesLaw, hcchStatus, zakatGuideline],
  },
];
