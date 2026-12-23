import {
  concealmentRegs,
  deaIndia,
  fbrTreatyText,
  gccTrademarkLaw,
  gccTrademarkRegs,
  gmTitle,
  hcchIndia,
  hcchPakistan,
  hcchPakistanObjections,
  hcchStatus,
  indiaApostille,
  indiaTreatyText,
  labourLaw,
  mcConcealment,
  mcConcealment2025,
  misaFaq,
  misaGuide,
  mofaPakistan,
  mofaPakistanCommercial,
  pakCompaniesAct,
  prAmendment,
  prEntrepreneur,
  prFaq,
  prInvestor,
  prLaw,
  propertyLaw,
  propertyLawDate,
  prProperty,
  prTalent,
  prWorkPermit,
  rbiLrs,
  rbiMaster,
  rbiRegulations,
  rbiRules,
  rhqCms,
  rhqContracting,
  rhqDisclosure,
  rhqGuideline,
  rhqMisaNews,
  rhqSpa,
  rhqTaxRules,
  saipAgents,
  saipGuides,
  saipTrademark,
  saipTrademarkAr,
  saudiNameRules,
  sbpPress,
  trademarkGoods,
  tradeNamesLaw,
  visaPlatform,
  visitingInvestor,
  wipoMadridSaudi,
  wipoParis,
  zatcaIndia,
  zatcaPakistan,
} from "./guide-sources";
import type { Guide } from "./types";

/**
 * The second set of guides: who you are (a founder in India or Pakistan, an investor, a multinational)
 * and what you want (a visa, residency, a protected name). Same rules as guides.ts: one search question
 * each, answered first; official sources; no prices, fees or processing times.
 */

export const india: Guide = {
  slug: "start-business-saudi-arabia-from-india",
  title: "How to start a business in Saudi Arabia from India",
  short: "Starting from India",
  seo: {
    title: "How to Start a Business in Saudi Arabia from India (2026)",
    description:
      "Routes open to Indian founders and companies in Saudi Arabia, the MEA apostille, RBI rules on sending capital abroad, and the tax treaty. With sources.",
    primaryKeyword: "how to start a business in Saudi Arabia from India",
  },
  answer:
    "The usual route is a company in India. It registers with the Saudi Ministry of Investment (MISA), then opens a Saudi company, which it can own 100% in many activities. Its papers need certifying: an apostille from India’s Ministry of External Affairs, once MISA confirms it accepts one. The capital leaves India under the Reserve Bank’s overseas investment rules, through one bank.",
  keyPoints: [
    "MISA registers foreign companies, Premium Residency holders and entrepreneurs with a support letter. A person in India with none of these has no regular route on MISA’s list.",
    "India and Saudi Arabia are both in the Apostille Convention, so the Ministry of External Affairs apostille is the right one for Saudi use.",
    "An Indian company can commit up to 400% of its net worth abroad on the automatic route. Its bank must obtain a Unique Identification Number before any money leaves.",
    "The India and Saudi Arabia tax treaty has been in force since 1 November 2006.",
    "An iqama for a job does not let you trade for your own account.",
  ],
  reviewed: "2026-12-23",
  published: "2026-12-23",
  sections: [
    {
      id: "routes",
      title: "Which route fits an Indian founder",
      blocks: [
        {
          type: "table",
          caption: "Routes open from India",
          head: ["You have", "Your route", "What it rests on"],
          rows: [
            [
              "A company in India",
              "The company registers with MISA and becomes the shareholder. See [the foreign investor route](/saudi/foreign-investors)",
              "The Indian company’s registration and last year’s financial statements",
            ],
            [
              "A technology or innovation startup",
              "Registration as an entrepreneurial company. See [the entrepreneur route](/saudi/entrepreneur)",
              "A support letter from a body MISA accepts, such as a Saudi university or accredited incubator",
            ],
            [
              "Saudi Premium Residency",
              "You register with MISA in your own name. See [Premium Residency](/guides/premium-residency-saudi-arabia)",
              "The residency itself. You do not file a foreign company’s registration or accounts. Other requirements still apply",
            ],
          ],
        },
        {
          type: "p",
          text: "Some websites say any individual can apply. MISA’s own list does not include a foreign individual who lives abroad and holds none of the three. India’s rules do let a resident individual invest in a company overseas, but that settles only the Indian half. On the Saudi side you still need one of the routes above.",
        },
        {
          type: "p",
          text: "A sole proprietorship is a weak base for the same reason. Under India’s rules it is not an “Indian entity”: the investment counts as the owner’s own. If you trade as a proprietor today, a private limited company is usually the cleaner shareholder. An LLP counts as an Indian entity in India; MISA does not name it, so we confirm it with MISA first.",
        },
      ],
    },
    {
      id: "documents",
      title: "The papers your Indian company needs",
      blocks: [
        {
          type: "checklist",
          items: [
            {
              text: "Certificate of incorporation from the Registrar of Companies: your Indian equivalent of a commercial registration",
            },
            { text: "Financial statements for the last financial year" },
            { text: "Memorandum and articles of association, showing who owns the company" },
            { text: "A chart of the owners, up to the person who finally owns or controls the company" },
            {
              text: "Passport copy of each beneficial owner who lives outside Saudi Arabia: 25% or more, or control. MISA can ask about smaller owners",
            },
            { text: "Proof of where that person’s money comes from" },
            { text: "A board resolution approving the Saudi company and naming who signs for it" },
          ],
        },
        {
          type: "p",
          text: "The first two are what MISA lists for a regular registration. The next four belong to its beneficial-owner disclosure, which since the November 2026 Investor Guide applies to every applicant. The board resolution is not on MISA’s list. It is normal practice in India when a company invests abroad.",
        },
        {
          type: "note",
          title: "Check the activity before the papers",
          text: "Some activities ask for a Saudi partner, minimum capital or a presence in other countries. Trading is the best-known case. See [which activities allow 100% foreign ownership](/guides/foreign-ownership-saudi-arabia).",
        },
      ],
    },
    {
      id: "apostille",
      title: "Apostille: India’s Ministry of External Affairs",
      blocks: [
        {
          type: "p",
          text: "The Apostille Convention has been in force for India since 2005 and for Saudi Arabia since 7 December 2022. Neither country has objected to the other, so an Indian document with an apostille needs no further legalisation under the Convention. In India, only the Ministry of External Affairs (MEA) issues apostilles.",
        },
        {
          type: "steps",
          items: [
            {
              title: "A first signature in India",
              detail:
                "MEA does not check what a document says. It checks the signature of a state or union territory authority, or of a chamber of commerce. Your document needs one of these first.",
            },
            {
              title: "Submission through an MEA agency",
              detail:
                "MEA takes no papers directly from the public. They go through its authorised agencies. Send the original or a true copy, because photocopies are refused.",
            },
            {
              title: "The apostille, not “normal attestation”",
              detail:
                "MEA offers both. Normal attestation is for countries outside the Convention. For Saudi Arabia, ask for the apostille.",
            },
          ],
        },
        {
          type: "note",
          title: "One point to confirm",
          text: "MISA’s Investor Guide still asks for papers “certified by the Saudi Embassy” and does not mention apostilles. We confirm with MISA what it wants for your file before you send originals. More in [document attestation](/guides/document-attestation-saudi-arabia).",
        },
      ],
    },
    {
      id: "money",
      title: "Sending the capital from India",
      blocks: [
        {
          type: "p",
          text: "Buying or subscribing to shares in an unlisted Saudi company is Overseas Direct Investment under the Reserve Bank of India’s 2022 rules, whatever the percentage. Most cases need no prior approval, but the order of steps matters. If you have a bad loan account, are a wilful defaulter or are under investigation, you first need a no-objection certificate.",
        },
        {
          type: "table",
          caption: "Company or individual: the Indian side",
          head: ["Point", "Indian company or LLP", "Resident individual"],
          rows: [
            [
              "Limit",
              "Total commitment abroad up to 400% of net worth, on audited accounts no more than 18 months old",
              "USD 250,000 per financial year under the Liberalised Remittance Scheme, for all purposes together",
            ],
            [
              "What counts",
              "Shares, loans and guarantees to all foreign companies",
              "Shares only: an individual may not lend to the company as part of the investment",
            ],
            [
              "Restrictions",
              "Prior approval above USD 1 billion in a financial year",
              "The Saudi company must be operating and outside financial services. If you control it, it may not have a subsidiary. Control can start at 10% of the votes",
            ],
            ["Liberalised Remittance Scheme", "Not available to companies", "Required"],
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "Choose one bank",
              detail: "All Indian investors in the same Saudi company use the same authorised dealer bank.",
            },
            {
              title: "File Form FC and wait for the UIN",
              detail:
                "The bank obtains a Unique Identification Number for the Saudi company from the Reserve Bank. No investment money may leave before it exists. It is a record, not an approval of your investment.",
            },
            {
              title: "Remit the capital, then prove the shares",
              detail:
                "Give the bank the share certificate or its Saudi equivalent within six months. If you cannot, the money must come back to India within the same six months.",
            },
            {
              title: "Report every year",
              detail:
                "An Annual Performance Report for the Saudi company is due by 31 December, based on its audited accounts. A company also files the yearly Foreign Liabilities and Assets return. Dividends and sale proceeds must be brought to India within 90 days.",
            },
          ],
        },
        {
          type: "p",
          text: "The investment may not go into a business that buys and sells property, or into gambling. Building and developing property for sale or lease is allowed. Have your chartered accountant or bank confirm the Indian side; we prepare the Saudi documents they ask for.",
        },
      ],
    },
    {
      id: "tax",
      title: "Tax between the two countries",
      blocks: [
        {
          type: "p",
          text: "The India and Saudi Arabia double taxation agreement has been in force since 1 November 2006. It covers Indian income tax, Saudi income tax and zakat. For the beneficial owner, the country where the income arises may tax dividends at no more than 5%, and interest and royalties at no more than 10%. Each country gives credit for tax paid in the other.",
        },
        {
          type: "p",
          text: "One clause surprises contractors. A building or installation site that lasts more than 182 days counts as a taxable presence. So do services through your staff, and their days are added together: more than 182 in any 12 months, for the same or a connected project, is enough. An Indian contractor can owe Saudi tax before it has a Saudi company.",
        },
        {
          type: "p",
          text: "The investment protection treaty of 2006 is a different agreement, and it ended on 1 August 2019. The two governments have negotiated a new one, but we have found no date for it coming into force.",
        },
      ],
    },
    {
      id: "already-in-saudi",
      title: "If you already work in Saudi Arabia",
      blocks: [
        {
          type: "p",
          text: "Under the Labour Law, an employee on a work permit may not work for their own account outside the prescribed rules, and the employer may not allow it. Trading under a Saudi friend’s registration is commercial concealment (tasattur). The penalties include prison, heavy fines and, for expatriates, deportation.",
        },
        {
          type: "p",
          text: "The two official ways to own a business yourself are Premium Residency and the entrepreneur route. For the second, an applicant who lives in the Kingdom adds a no-objection letter from the employer and a copy of the residence permit. Your company in India can also be the shareholder, but that does not let you work for your own business here on a job iqama.",
        },
      ],
    },
    {
      id: "order",
      title: "The order to follow",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Fix the activity",
              detail: "It decides ownership, capital and which authority has to agree.",
            },
            {
              title: "Choose the shareholder",
              detail: "Your Indian company, your startup or you as a Premium Residency holder.",
            },
            {
              title: "Collect and apostille the papers",
              detail: "Start here early: the Saudi steps wait for them.",
            },
            {
              title: "Register with MISA, then form the company",
              detail:
                "[MISA registration](/guides/misa-investment-registration) comes first, then the [commercial registration](/guides/commercial-registration-saudi-arabia).",
            },
            {
              title: "Send the capital and activate",
              detail:
                "Your bank in India needs the UIN before it remits. In Saudi Arabia, [activation](/saudi/activation) opens the tax, labour and address portals.",
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can an Indian own 100% of a company in Saudi Arabia?",
      a: "Yes, in many activities, through an Indian company registered with MISA or as a Premium Residency holder. Some activities need a Saudi partner, minimum capital or MISA’s approval.",
    },
    {
      q: "Does Saudi Arabia accept an MEA apostille?",
      a: "Both countries are in the Apostille Convention and neither objected to the other, so it applies between them since 7 December 2022. MISA’s guide still mentions the Saudi embassy, so confirm before you file.",
    },
    {
      q: "Can my Indian company use the Liberalised Remittance Scheme?",
      a: "No. The scheme is for resident individuals. A company sends its capital as Overseas Direct Investment through an authorised dealer bank.",
    },
    {
      q: "Can I start a business in Saudi Arabia on a work iqama?",
      a: "Not on the work iqama alone. The two official ways to own a business yourself are Premium Residency and the entrepreneur route with your employer’s no-objection letter. We found no official text about only holding shares, so ask before you do.",
    },
  ],
  sources: [
    misaGuide,
    misaFaq,
    hcchStatus,
    hcchIndia,
    indiaApostille,
    rbiRules,
    rbiRegulations,
    rbiMaster,
    rbiLrs,
    zatcaIndia,
    indiaTreatyText,
    deaIndia,
    labourLaw,
    mcConcealment,
  ],
  authorities: ["misa", "zatca"],
  related: [
    "company-setup-saudi-arabia",
    "foreign-ownership-saudi-arabia",
    "document-attestation-saudi-arabia",
    "investor-visa-saudi-arabia",
  ],
};

export const rhq: Guide = {
  slug: "regional-headquarters-saudi-arabia",
  title: "Regional headquarters (RHQ) in Saudi Arabia: requirements and benefits",
  short: "Regional headquarters (RHQ)",
  seo: {
    title: "Regional Headquarters (RHQ) in Saudi Arabia: Requirements",
    description:
      "Who qualifies for an RHQ in Saudi Arabia, the activities and 15 staff it needs, the 30-year 0% tax package and the rule on government contracts.",
    primaryKeyword: "regional headquarters Saudi Arabia",
  },
  answer:
    "A regional headquarters (RHQ) is the office from which a multinational directs its Middle East and North Africa business. To qualify, the group needs companies or branches in at least two countries besides Saudi Arabia and its home country. The RHQ registers with MISA, and employs at least 15 people within a year. It can pay 0% income tax on eligible income for 30 years, if it meets ZATCA’s conditions.",
  keyPoints: [
    "The group needs a presence in at least two countries besides Saudi Arabia and its home country.",
    "All mandatory activities start within six months, and at least three optional ones within a year.",
    "At least 15 full-time staff within a year, including three at executive director or vice-president level.",
    "An RHQ may earn only from its licensed RHQ activities. It cannot make the group’s sales.",
    "0% income tax on eligible income for 30 years, renewable, if ZATCA’s eight substance requirements are met.",
  ],
  reviewed: "2026-12-23",
  published: "2026-12-23",
  sections: [
    {
      id: "who-qualifies",
      title: "Who qualifies",
      blocks: [
        {
          type: "p",
          text: "An RHQ supports, manages and gives strategic direction to a group’s branches and subsidiaries in the Middle East and North Africa. It is not a sales office and not a first step into the market for a company with no other presence.",
        },
        {
          type: "checklist",
          items: [
            {
              text: "Companies or branches in at least two countries other than Saudi Arabia and the group’s home country",
            },
            {
              text: "Valid commercial registrations of two group entities from two different countries, certified for use in Saudi Arabia",
            },
            {
              text: "The applicant’s own registration, and its audited financial statements for the last financial year",
            },
            { text: "A Saudi company or a registered branch, independent of the group’s other Saudi entities" },
          ],
        },
        {
          type: "p",
          text: "MISA issues the registration, and the RHQ must update it every year. It cannot be merged with the group’s other investment registrations.",
        },
        {
          type: "note",
          title: "New rules were drafted in 2025",
          text: "Advisers report that MISA consulted on new RHQ rules in autumn 2025. We have found no final version, so this guide uses MISA’s November 2026 Investor Guide and ZATCA’s RHQ guideline. Check for a change before you apply.",
        },
      ],
    },
    {
      id: "activities-and-staff",
      title: "Activities and staff: what has to happen by when",
      blocks: [
        {
          type: "table",
          caption: "Conditions after the registration is issued",
          head: ["Deadline", "Condition", "Detail"],
          rows: [
            [
              "Within six months",
              "All mandatory activities have started",
              "Regional strategy and alignment, business planning, budgeting, coordination, market monitoring, finding new opportunities, a regional marketing plan, bringing products and services into the region, support for mergers and acquisitions, financial review, operational and financial reporting",
            ],
            [
              "Within one year",
              "At least three optional activities have started",
              "Chosen when you apply, from a list of 19: HR management, treasury, accounting, legal, audit, research, logistics, IT, technical support and others",
            ],
            [
              "Within one year",
              "At least 15 full-time staff on RHQ work",
              "Including three at executive director or vice-president level. Staff on mandatory activities need skills and knowledge gained at the group’s headquarters or another of its regional headquarters",
            ],
          ],
        },
      ],
    },
    {
      id: "sales",
      title: "What an RHQ may not do",
      blocks: [
        {
          type: "p",
          text: "An RHQ may not run commercial operations that earn revenue beyond its licensed RHQ activities. ZATCA gives the example of an RHQ that distributes products in the Kingdom for a sister company: that income loses the incentives and is taxed under the normal rules.",
        },
        {
          type: "p",
          text: "It does have to earn something. Revenue from eligible activities, such as management services charged to group companies, is one of the tax conditions.",
        },
        {
          type: "p",
          text: "So a group that also sells in Saudi Arabia usually has a second entity: an operating company with its own [MISA registration](/guides/misa-investment-registration) and [commercial registration](/guides/commercial-registration-saudi-arabia). Law firms say an agent or distributor is also possible. For the operating company, start with [LLC or branch](/guides/llc-vs-branch-saudi-arabia).",
        },
      ],
    },
    {
      id: "government-contracts",
      title: "Government contracts: what the rule says",
      blocks: [
        {
          type: "p",
          text: "Since 1 January 2024, government entities have been restricted in contracting with “companies that have no regional headquarters in the Kingdom”. The rule is narrower than most summaries suggest. It means a foreign company that has a regional headquarters elsewhere in the Middle East and North Africa, has none in Saudi Arabia, and is on a list prepared by MISA. Its agents and distributors are covered too, so a local distributor does not solve the problem.",
        },
        {
          type: "h3",
          text: "When a company on MISA’s list can still win work",
        },
        {
          type: "list",
          items: [
            "The work is estimated at SAR 1 million or less, or is carried out outside the Kingdom.",
            "In a public tender, no more than one offer is technically acceptable.",
            "In a public tender, its offer ranks best technically and is also at least 25% cheaper than the second-best offer.",
            "The goods or work are available only from that company, or there is an emergency.",
            "The government entity has obtained an exemption before the tender. The entity asks for it, not the company.",
          ],
        },
        {
          type: "p",
          text: "These tests come from the text published in the Official Gazette in January 2023. The Cabinet approved the rule again in December 2023. We could not read that text or find MISA’s list, and one law firm says the list is not public. Ask the government entity or MISA before you bid.",
        },
      ],
    },
    {
      id: "tax",
      title: "The 30-year tax package",
      blocks: [
        {
          type: "table",
          caption: "Tax treatment of an RHQ",
          head: ["Item", "Treatment"],
          rows: [
            ["Income from licensed RHQ activities", "0% income tax for 30 years from the licence date, renewable"],
            [
              "Payments to non-residents",
              "0% withholding tax on dividends, on payments to related persons, and on payments to others for services the RHQ needs. Not on payments for other activities",
            ],
            ["Other income", "Taxed at the standard 20% rate, with separate accounts"],
            ["VAT, transfer pricing, real estate tax, zakat", "The normal rules apply"],
          ],
        },
        {
          type: "p",
          text: "The rate depends on real substance. ZATCA sets eight requirements, and all must be met:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "A valid licence, and only licensed activities.",
            "Suitable premises in the Kingdom.",
            "Direction and management in the Kingdom, including the board meetings that take strategic decisions.",
            "Operating spending in the Kingdom in proportion to the activities.",
            "Revenue from eligible activities.",
            "At least one director who is resident in Saudi Arabia.",
            "Enough full-time employees for the work.",
            "Staff with suitable qualifications and skills.",
          ],
        },
        {
          type: "p",
          text: "The RHQ reports on these every year through ZATCA’s online disclosure form, files an income tax return even at 0%, and updates its MISA registration separately. If a requirement is missed, ZATCA gives notice and 90 days to correct it. After that come fines, and in the end the incentives can be suspended.",
        },
        {
          type: "p",
          text: "We have not covered the 15% global minimum tax, which may matter for very large groups. Ask your tax adviser before you count on 0%.",
        },
      ],
    },
    {
      id: "saudization-visas",
      title: "Saudization and visas",
      blocks: [
        {
          type: "p",
          text: "The official announcement speaks of “relaxed Saudization requirements and work permits for the spouses of RHQ executives”. Advisers often quote more: a 10-year Saudization exemption and unlimited work visas. We have not found an official text with those figures, so have them confirmed in writing before they go into a business case.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How many employees does an RHQ need in Saudi Arabia?",
      a: "At least 15 full-time employees on RHQ activities within one year, including at least three at executive director or vice-president level.",
    },
    {
      q: "Can an RHQ sell products or services in Saudi Arabia?",
      a: "Not to the market. It may earn from its licensed RHQ activities, for example services to group companies. The group usually sells through a separate company with its own registration.",
    },
    {
      q: "Is a regional headquarters required for government contracts?",
      a: "Not for every foreign company. The published text covers companies on a MISA list whose regional headquarters is elsewhere in the Middle East and North Africa. There are exceptions.",
    },
    {
      q: "How many companies have an RHQ in Saudi Arabia?",
      a: "MISA reported more than 750 in August 2026.",
    },
  ],
  sources: [misaGuide, rhqGuideline, rhqTaxRules, rhqDisclosure, rhqContracting, rhqSpa, rhqMisaNews, rhqCms],
  authorities: ["misa", "zatca"],
  related: [
    "llc-vs-branch-saudi-arabia",
    "misa-investment-registration",
    "foreign-ownership-saudi-arabia",
    "saudi-government-portals",
  ],
};

export const pakistan: Guide = {
  slug: "start-business-saudi-arabia-from-pakistan",
  title: "How to start a business in Saudi Arabia from Pakistan",
  short: "Starting from Pakistan",
  seo: {
    title: "Start a Business in Saudi Arabia from Pakistan: 2026 Guide",
    description:
      "How a Pakistani founder or company can start a business in Saudi Arabia: the routes, SECP papers, the foreign ministry apostille and the tax treaty.",
    primaryKeyword: "how to start a business in Saudi Arabia from Pakistan",
  },
  answer:
    "A Pakistani can own a business in Saudi Arabia in three ways: through a company registered in Pakistan, through Saudi Premium Residency, or as a startup with a support letter. A company is the usual way. Its SECP papers need certifying, with an apostille once MISA confirms it accepts one. Your bank, and in some cases the State Bank itself, must clear how the capital leaves Pakistan. A work iqama alone is not enough.",
  keyPoints: [
    "MISA registers foreign companies, Premium Residency holders and entrepreneurs with a support letter. A person in Pakistan with none of these has no regular route on MISA’s list.",
    "The Apostille Convention applies between Pakistan and Saudi Arabia. In Pakistan the Ministry of Foreign Affairs issues the apostille.",
    "SECP certified copies, a certified audit report and a board resolution are the papers to order first.",
    "Investing abroad from Pakistan falls under State Bank rules. Ask your bank which category applies before you commit.",
    "The Pakistan and Saudi Arabia tax treaty has been in force since 1 December 2006.",
  ],
  reviewed: "2026-12-23",
  published: "2026-12-23",
  sections: [
    {
      id: "routes",
      title: "The three legal routes",
      blocks: [
        {
          type: "table",
          caption: "Routes open from Pakistan",
          head: ["You have", "Your route", "What it rests on"],
          rows: [
            [
              "A company in Pakistan",
              "The company registers with MISA and owns the Saudi company. See [the foreign investor route](/saudi/foreign-investors)",
              "The company’s registration and last year’s financial statements",
            ],
            [
              "Saudi Premium Residency",
              "You register with MISA in your own name. See [Premium Residency](/guides/premium-residency-saudi-arabia)",
              "The residency itself. You do not file a foreign company’s registration or accounts. Other requirements still apply",
            ],
            [
              "A technology or innovation startup",
              "Registration as an entrepreneurial company. See [the entrepreneur route](/saudi/entrepreneur)",
              "A support letter from a body MISA accepts, such as a Saudi university or accredited incubator",
            ],
          ],
        },
        {
          type: "p",
          text: "The route decides everything. We have found no official one for a person who lives in Pakistan and has no company, no Premium Residency and no support letter. A private limited company with proper accounts is the usual base. MISA asks for last year’s financial statements, which a new company does not have, so ask before you form one only for this.",
        },
      ],
    },
    {
      id: "documents",
      title: "The papers to collect in Pakistan",
      blocks: [
        {
          type: "checklist",
          items: [
            { text: "Certificate of incorporation from SECP, as a certified copy" },
            { text: "Memorandum and articles of association" },
            {
              text: "Your latest SECP returns, which help to prove who owns and runs the company (long known as Form A and Form 29)",
            },
            { text: "Audited accounts for the last financial year" },
            { text: "A board resolution to invest in the Saudi company and to name who signs" },
            {
              text: "For each beneficial owner (25% or more, or control): a passport copy and proof of where their money comes from",
            },
          ],
        },
        {
          type: "p",
          text: "MISA’s own list is shorter: the company’s registration and its last financial statements. The ownership papers belong to MISA’s beneficial-owner disclosure, which applies to every applicant. The board resolution comes from Pakistani law: under the Companies Act 2017, a decision to invest the company’s funds is taken by resolution at a board meeting. A special resolution of the shareholders may also be needed, so ask a lawyer in Pakistan.",
        },
        {
          type: "p",
          text: "Anyone can ask SECP for a certified copy of a certificate of incorporation. Put disputed or incorrect filings right before you order copies.",
        },
      ],
    },
    {
      id: "apostille",
      title: "Apostille from the Ministry of Foreign Affairs",
      blocks: [
        {
          type: "p",
          text: "The Apostille Convention has been in force for Saudi Arabia since 7 December 2022 and for Pakistan since 9 March 2023. Some European countries objected to Pakistan joining. Saudi Arabia did not, and Pakistan’s foreign ministry lists it as an apostille country.",
        },
        {
          type: "p",
          text: "Apostilles are issued by the Ministry of Foreign Affairs in Islamabad and its liaison offices in Karachi, Lahore, Peshawar, Quetta and Gujrat. The ministry now asks for online registration first. Before it signs, some papers need another body’s stamp:",
        },
        {
          type: "table",
          caption: "What the ministry asks for first",
          head: ["Document", "First step"],
          rows: [
            [
              "SECP documents",
              "The original, or a photocopy attested by SECP. The company’s registration and tax-number certificates may be needed with them",
            ],
            [
              "Audit report",
              "Countersigned by the Institute of Chartered Accountants of Pakistan (ICAP), or the auditor’s affidavit",
            ],
            ["Commercial agreement", "Countersigned by the local chamber of commerce and industry"],
            [
              "Power of attorney or authority letter",
              "The owner, managing director or chief executive appears in person",
            ],
            ["University degree", "Attested by the Higher Education Commission (HEC)"],
          ],
        },
        {
          type: "note",
          title: "One point to confirm",
          text: "MISA’s Investor Guide still says papers should be “certified by the Saudi Embassy” and does not mention apostilles. We confirm with MISA what it will accept before you pay for either. More in [document attestation](/guides/document-attestation-saudi-arabia).",
        },
      ],
    },
    {
      id: "money",
      title: "Sending the capital from Pakistan",
      blocks: [
        {
          type: "p",
          text: "Residents of Pakistan need to follow the State Bank’s foreign exchange rules when they buy shares in a company abroad. Press reports of the 2021 and 2024 circulars describe separate categories for exporters, for start-ups raising money abroad, for other companies and for individuals. They say a company that is not an exporter usually needs the State Bank’s own approval, requested through its bank. They describe the category for individuals as listed shares and employee shares. So do not assume you can send personal savings to a private Saudi company.",
        },
        {
          type: "p",
          text: "We do not quote limits here, because we could not check them against the State Bank’s own text. Ask your bank these questions before you apply in Saudi Arabia:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Which category does this investment fall under?",
            "Does it need the State Bank’s approval, or can the bank process it?",
            "What is the limit for our company, and which accounts is it measured on?",
            "Which Saudi documents will you need, before and after the transfer?",
          ],
        },
        {
          type: "p",
          text: "We prepare the Saudi documents your bank asks for. Settle this step early, because the Saudi company needs its capital from a clear source.",
        },
      ],
    },
    {
      id: "iqama",
      title: "If you already live in Saudi Arabia on an iqama",
      blocks: [
        {
          type: "p",
          text: "An employee may not work for their own account outside the prescribed rules, and the employer may not allow it. That is Article 39 of the Labour Law.",
        },
        {
          type: "p",
          text: "Running a shop or company behind a Saudi’s name or registration is commercial concealment (tasattur). Both sides are punished. The Ministry of Commerce lists prison, heavy fines and closure of the business, and a convicted expatriate is deported and barred from returning to work.",
        },
        {
          type: "p",
          text: "The two official ways to own a business yourself are Premium Residency and the entrepreneur route. On the second, an applicant living in the Kingdom adds a no-objection letter from the employer and a copy of the residence permit. A company you own in Pakistan can also be the shareholder, but that does not let you work for your own business here on a job iqama.",
        },
      ],
    },
    {
      id: "tax-visa",
      title: "Tax and travel",
      blocks: [
        {
          type: "p",
          text: "The tax convention between Saudi Arabia and Pakistan has been in force since 1 December 2006. A building project that runs for more than six months can create a taxable presence in Saudi Arabia. So can services through your staff, and their days are added together over any 12 months. The convention caps Saudi tax on dividends at 5% when the owner is a company, and at 10% otherwise.",
        },
        {
          type: "p",
          text: "To visit before you invest, MISA describes a business visit visa for meetings, conferences and signing contracts. It may need an invitation issued through the Saudi chamber of commerce. Without a host, you attach a document about your work. Rules for particular nationalities change, so check the [Saudi visa platform](https://visa.mofa.gov.sa/) before you book. The [investor visa guide](/guides/investor-visa-saudi-arabia) explains the difference between a visit visa and an iqama.",
        },
      ],
    },
    {
      id: "order",
      title: "What to do first",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Fix the activity", detail: "It decides ownership, capital and which authority has to agree." },
            {
              title: "Ask your bank about the State Bank category",
              detail: "This can decide which company should be the shareholder.",
            },
            {
              title: "Order the SECP copies and have the audit report certified",
              detail: "Then register online for the apostille.",
            },
            {
              title: "Register with MISA, then form the company",
              detail:
                "[MISA registration](/guides/misa-investment-registration) comes first, then the [commercial registration](/guides/commercial-registration-saudi-arabia).",
            },
            {
              title: "Activate the company",
              detail: "[Activation](/saudi/activation) opens the address, tax, labour and bank steps.",
            },
          ],
        },
        {
          type: "p",
          text: "You can write to us in Urdu, English or Arabic, whichever is easier for you.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can a Pakistani own 100% of a company in Saudi Arabia?",
      a: "Yes, in many activities, through a Pakistani company registered with MISA or as a Premium Residency holder. Some activities need a Saudi partner, minimum capital or MISA’s approval.",
    },
    {
      q: "Is a Pakistani apostille valid in Saudi Arabia?",
      a: "The Apostille Convention applies between the two countries, and Saudi Arabia did not object to Pakistan joining. MISA’s guide still mentions the Saudi embassy, so confirm before you file.",
    },
    {
      q: "Can I open a business in Saudi Arabia on a work iqama?",
      a: "Not on the iqama alone. The two official ways to own a business yourself are Premium Residency and the entrepreneur route with your employer’s no-objection letter. We found no official text about only holding shares, so ask before you do.",
    },
    {
      q: "Can I use a Saudi friend’s registration to start?",
      a: "No. That is commercial concealment (tasattur). It can mean prison, fines and closure for both sides, and deportation for the expatriate.",
    },
  ],
  sources: [
    misaGuide,
    misaFaq,
    hcchStatus,
    hcchPakistanObjections,
    hcchPakistan,
    mofaPakistan,
    mofaPakistanCommercial,
    pakCompaniesAct,
    zatcaPakistan,
    fbrTreatyText,
    labourLaw,
    mcConcealment2025,
    mcConcealment,
    sbpPress,
  ],
  authorities: ["misa", "zatca"],
  related: [
    "company-setup-saudi-arabia",
    "document-attestation-saudi-arabia",
    "investor-visa-saudi-arabia",
    "premium-residency-saudi-arabia",
  ],
};

export const trademark: Guide = {
  slug: "trademark-registration-saudi-arabia",
  title: "Trademark registration in Saudi Arabia: how to protect a name or logo",
  short: "Trademark registration",
  seo: {
    title: "Trademark Registration in Saudi Arabia: 2026 Guide",
    description:
      "How to register a trademark in Saudi Arabia with SAIP: who can file, what is refused, the 60-day opposition period, and the Madrid route open since 2026.",
    primaryKeyword: "trademark registration in Saudi Arabia",
  },
  answer:
    "You register a trademark in Saudi Arabia with the Saudi Authority for Intellectual Property (SAIP). Each application covers one mark in one class. SAIP examines it, publishes it, and leaves 60 days for others to oppose. Protection lasts 10 years from the filing date and can be renewed. You do not need a Saudi company first, and since 8 October 2026 you can also file through the Madrid System.",
  keyPoints: [
    "SAIP registers trademarks. A company name or trade name registered with the Ministry of Commerce is not a trademark.",
    "A foreign company can file before it has a Saudi company, through a registered Saudi agent.",
    "Words in another language need a certified Arabic translation and a note on how they are pronounced.",
    "Others have 60 days from publication to oppose the mark.",
    "Saudi Arabia joined the Madrid System on 8 October 2026. Guides that say otherwise are out of date.",
  ],
  reviewed: "2026-12-23",
  published: "2026-12-23",
  sections: [
    {
      id: "trademark-or-trade-name",
      title: "Trademark, trade name, company name: three different things",
      blocks: [
        {
          type: "p",
          text: "Many new owners believe their commercial registration protects their brand. It does not. The company’s name goes into the commercial register; the brand on your product or service needs its own registration.",
        },
        {
          type: "table",
          caption: "What each registration does",
          head: ["Point", "Trademark", "Trade name or company name"],
          rows: [
            [
              "Protects",
              "The sign on your goods or services: a name, a logo, or both",
              "The name of the business itself",
            ],
            ["Registered with", "SAIP", "Ministry of Commerce, in the commercial register"],
            ["Required", "No, but without it others may register your brand", "Yes, for every business"],
            ["Covers", "The class of goods or services you file in", "The name, even for a different activity"],
            ["Lasts", "10 years, renewable", "For as long as the name stays in the commercial register"],
          ],
        },
        {
          type: "p",
          text: "The two registers affect each other. The Ministry of Commerce refuses a trade name that resembles a trademark registered or famous in the Kingdom, unless you own the mark. So check trademarks before you settle on a company name. See [trade names and the CR](/guides/commercial-registration-saudi-arabia).",
        },
      ],
    },
    {
      id: "who-can-file",
      title: "Who can file, and what you need",
      blocks: [
        {
          type: "p",
          text: "Nationals and residents of countries in the Paris Convention, which is most of the world, can register a mark. So a foreign company can file before its Saudi company exists. An applicant with no address in the Kingdom files through an agent on SAIP’s register.",
        },
        {
          type: "checklist",
          items: [
            { text: "A clear image of the mark, exactly as you use it" },
            { text: "The goods or services, and the class they fall in" },
            { text: "A certified Arabic translation of any foreign words, and how they are pronounced" },
            {
              text: "For an agent: the original power of attorney, notarised, then legalised or apostilled, and translated into Arabic",
            },
            { text: "The first filing certificate, if you claim priority from another country" },
            { text: "Consent, if the mark shows a person’s name, picture or another party’s logo" },
          ],
        },
        {
          type: "p",
          text: "If you filed the same mark in another Paris Convention country within the last six months, you can claim that earlier date in Saudi Arabia.",
        },
      ],
    },
    {
      id: "refused",
      title: "What SAIP refuses",
      blocks: [
        {
          type: "list",
          items: [
            "Marks that only describe the goods, or that are the common name for them.",
            "Marks close to one already filed or registered for the same or related goods.",
            "Copies or translations of a well-known mark.",
            "Signs against public order or morals, and symbols of a purely religious character.",
            "State emblems and flags, and the Red Crescent or Red Cross.",
            "Place names that could mislead people about where the goods come from.",
          ],
        },
        {
          type: "note",
          title: "Using “Saudi”, “Riyadh” or another place name",
          text: "Rules published in December 2023 restrict these names. “Saudi” in a mark is kept for government bodies, entities with their own statute and a few large projects, in any language. A city or region name may be part of a mark but not its main element. Many founders want exactly this kind of name, so check it before you design a logo.",
        },
        {
          type: "p",
          text: "Law firms report that alcohol and pork products are not accepted either. We did not find SAIP’s own list.",
        },
      ],
    },
    {
      id: "steps",
      title: "Registration step by step",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Search", detail: "Check SAIP’s database for the same or a similar mark in your class." },
            {
              title: "Choose the class",
              detail:
                "Saudi Arabia uses the international Nice Classification. One application covers one class, so three classes mean three applications. The class cannot be changed once the filing fee is paid.",
            },
            {
              title: "File on SAIP’s platform",
              detail: "The filing date matters: protection counts from it once the mark is registered.",
            },
            {
              title: "Examination",
              detail:
                "SAIP checks the form, then the mark itself. If it asks for changes, you have 90 days to answer. If it refuses, you have 60 days to object.",
            },
            {
              title: "Publication and opposition",
              detail:
                "The mark is published in SAIP’s gazette. Anyone concerned has 60 days to oppose it, and you have 60 days to reply if they do. Without a reply the application counts as abandoned.",
            },
            {
              title: "Certificate",
              detail: "If nobody opposes and the final fee is paid within 30 days, the mark is registered.",
            },
          ],
        },
      ],
    },
    {
      id: "madrid",
      title: "The Madrid System: new since October 2026",
      blocks: [
        {
          type: "p",
          text: "The Madrid Protocol came into force in Saudi Arabia on 8 October 2026. If your company has a trademark or an application in a member country where it is based or has a real business, it can ask for protection in Saudi Arabia through its home office, in a new international application or by adding Saudi Arabia to an existing one.",
        },
        {
          type: "p",
          text: "It works the other way too. A company in Saudi Arabia can use its Saudi mark as the base for other countries. Of the GCC states, all but Kuwait are members.",
        },
        {
          type: "p",
          text: "SAIP still examines each request under Saudi law, so the reasons for refusal above still apply. There is no single GCC registration: one registration covers one country.",
        },
      ],
    },
    {
      id: "keep-it",
      title: "Keeping the mark",
      blocks: [
        {
          type: "list",
          items: [
            "Renew in the last year of the 10, or within six months after it ends. A renewal is not examined again.",
            "Use the mark. After five years in a row without serious use, anyone concerned can ask a court to cancel it.",
            "Record a sale or transfer of the mark with SAIP. Until then it does not bind third parties.",
            "Put a licence in writing. It cannot run longer than the mark’s own protection.",
          ],
        },
        {
          type: "p",
          text: "Copying a registered mark, or selling goods you know carry a copied one, is an offence. The owner can also claim compensation and ask customs to hold suspect imports.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need a Saudi company to register a trademark in Saudi Arabia?",
      a: "No. A foreign company or person can apply. Without an address in the Kingdom, you file through a registered Saudi agent or, if you have a mark in a member country where you live or have a business, through the Madrid System.",
    },
    {
      q: "Does my commercial registration protect my brand name?",
      a: "No. The commercial registration records your company and its trade name. The brand needs its own trademark registration with SAIP.",
    },
    {
      q: "How long does trademark protection last in Saudi Arabia?",
      a: "Ten years from the filing date. You can renew it for further periods of ten years.",
    },
    {
      q: "Is Saudi Arabia in the Madrid System?",
      a: "Yes, since 8 October 2026.",
    },
    {
      q: "Does one registration cover all GCC countries?",
      a: "No. The GCC countries share a trademark law, but each office registers marks for its own country.",
    },
  ],
  sources: [
    gccTrademarkLaw,
    gccTrademarkRegs,
    saipTrademark,
    saipTrademarkAr,
    saipGuides,
    saipAgents,
    saudiNameRules,
    wipoMadridSaudi,
    wipoParis,
    tradeNamesLaw,
    trademarkGoods,
  ],
  authorities: ["saip"],
  related: [
    "commercial-registration-saudi-arabia",
    "company-setup-saudi-arabia",
    "document-attestation-saudi-arabia",
    "saudi-government-portals",
  ],
};

export const investorVisa: Guide = {
  slug: "investor-visa-saudi-arabia",
  title: "Saudi investor visa and investor iqama: requirements and steps",
  short: "Investor visa and iqama",
  seo: {
    title: "Saudi Investor Visa and Iqama: Requirements (2026)",
    description:
      "The visit visa and the investor iqama are two different things. What each lets you do, what you need, why the company comes first, and how family joins you.",
    primaryKeyword: "investor visa Saudi Arabia requirements",
  },
  answer:
    "People use “investor visa” for two different things. A business visit visa lets you come, meet and sign contracts. An investor iqama lets an owner live in Saudi Arabia, and it needs a valid MISA registration that names you as owner and a valid commercial registration. So the company comes first and the iqama follows. The iqama is tied to that company.",
  keyPoints: [
    "The business visit visa is for exploring, meetings and signing. The investor iqama is for living here.",
    "The iqama needs two valid registrations: MISA and the commercial registration.",
    "On an investor iqama your occupation is “investor” and your sponsor is your own company.",
    "A general manager is a different case: named in the commercial registration, with a work permit.",
    "Working for yourself on an ordinary work iqama is not allowed.",
  ],
  reviewed: "2026-12-23",
  published: "2026-12-23",
  sections: [
    {
      id: "which",
      title: "Which one do you need?",
      blocks: [
        {
          type: "table",
          caption: "Three ways to be in Saudi Arabia as a business owner",
          head: ["Point", "Business visit visa", "Investor iqama", "Premium Residency"],
          rows: [
            ["What it is for", "Look, meet, sign", "Live here and run your company", "Live here without a sponsor"],
            [
              "What it needs",
              "A passport, and usually an invitation from a Saudi company",
              "A valid MISA registration naming you as owner, and a valid commercial registration",
              "Meeting the conditions of one of the residency products",
            ],
            ["Your sponsor", "Not a sponsor, but often a host company that invites you", "Your own company", "None"],
            [
              "What keeps it valid",
              "The dates on the visa",
              "Renewal, which asks for both company registrations",
              "The conditions of the product you chose",
            ],
          ],
        },
        {
          type: "p",
          text: "Premium Residency has its own page: [types, requirements and rights](/guides/premium-residency-saudi-arabia).",
        },
      ],
    },
    {
      id: "visit",
      title: "The business visit visa",
      blocks: [
        {
          type: "p",
          text: "MISA describes it as a visa for investors who want to explore, attend meetings and conferences, sign contracts or set up partnerships. The digital “Visiting Investor” version was opened to all countries in November 2023.",
        },
        {
          type: "checklist",
          items: [
            { text: "A passport valid for at least six months, and a photo" },
            {
              text: "An invitation from a company in Saudi Arabia, issued electronically through the chamber of commerce",
            },
            { text: "A copy of the host company’s commercial registration" },
            { text: "If you have no host company: a document that describes your work" },
          ],
        },
        {
          type: "p",
          text: "You apply on the [Saudi visa platform](https://visa.mofa.gov.sa/). The invitation sets how long you may stay and whether you can enter more than once. It is a visit visa. MISA lists no right to live or work here on it.",
        },
        {
          type: "note",
          title: "Can a visit visa be turned into an iqama?",
          text: "We have found no official statement that it can. Plan for a separate entry visa for residence, and do not book on the promise of a conversion.",
        },
      ],
    },
    {
      id: "iqama",
      title: "The investor iqama, step by step",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Register with MISA",
              detail:
                "The Premium Residency Center, which compares the two permits, says the investment registration must state the investor’s name as owner. MISA’s list covers companies, Premium Residency holders and entrepreneurs with a support letter. We found no regular route for another foreign individual to register in their own name, so check this first. See [MISA registration](/guides/misa-investment-registration).",
            },
            {
              title: "Form the company",
              detail: "You receive the [commercial registration](/guides/commercial-registration-saudi-arabia).",
            },
            {
              title: "Open the company’s files",
              detail:
                "Labour, passports and tax files are opened in the company’s name. This is [activation](/saudi/activation).",
            },
            {
              title: "Enter on the right visa",
              detail:
                "The iqama application asks for your passport with the entry visa in it. MISA’s guide does not say which entry visa an owner needs, and its visa for senior posts does not name investors. Ask before you travel.",
            },
            {
              title: "Medical report and insurance",
              detail: "Both reach the passports directorate electronically before the iqama is issued.",
            },
          ],
        },
        {
          type: "note",
          title: "When a foreign company owns the Saudi company",
          text: "Then the registration names the foreign company, not you. We have found no official page that says who may hold the “investor” iqama in that case. Settle it before you plan a move. Coming as general manager, described below, may fit better.",
        },
        {
          type: "p",
          text: "Both registrations must be valid when you apply. If the commercial registration is suspended because the [annual confirmation](/guides/commercial-registration-saudi-arabia) was missed, the owner’s iqama can be held up. A lapsed MISA registration can do the same. No single official page sets out this order; it follows from what each step asks for.",
        },
      ],
    },
    {
      id: "manager",
      title: "If you come as general manager instead",
      blocks: [
        {
          type: "p",
          text: "Many foreign companies send a manager rather than an owner. MISA lists two more conditions for a general manager: the commercial registration must show the manager’s name, and the Ministry of Human Resources must issue an electronic work permit. MISA has a separate visa service for senior posts: general manager, chief executive and chairman of the board.",
        },
        {
          type: "p",
          text: "Law firms and advisers report a change from January 2026: Qiwa no longer accepts requests to change an existing employee’s occupation to “General Manager”. A non-Saudi can still hold the post when the commercial registration records it. MISA’s November 2026 guide still lists the change as a service, so check on Qiwa. It is safest to name the manager correctly when the company is formed.",
        },
      ],
    },
    {
      id: "family",
      title: "Bringing your family",
      blocks: [
        {
          type: "p",
          text: "A company can apply to bring the family of an investor or a senior manager. MISA lists spouse and children, and asks for:",
        },
        {
          type: "checklist",
          items: [
            { text: "The sponsor’s iqama" },
            { text: "The marriage certificate" },
            { text: "The children’s birth certificates, and everyone’s passports" },
            { text: "Letters certified by the chamber of commerce" },
          ],
        },
        {
          type: "p",
          text: "MISA’s list does not say how foreign certificates must be certified. Expect to need an apostille or embassy attestation and an Arabic translation, and start early, because they come from your home country. See [document attestation](/guides/document-attestation-saudi-arabia). MISA does not list parents for this service. Premium Residency does include them.",
        },
      ],
    },
    {
      id: "employed",
      title: "If you already work in Saudi Arabia",
      blocks: [
        {
          type: "p",
          text: "An employee may not work for their own account on a work iqama. Running a business behind a Saudi’s name or registration is commercial concealment (tasattur), with prison, fines and deportation among the penalties. The regulations name typical signs: profits paid to the foreigner, papers signed in blank, or the foreigner deciding who manages the firm. A real profit share in a work contract is not automatically concealment.",
        },
        {
          type: "p",
          text: "There are two official ways to own a business yourself: the [entrepreneur route](/saudi/entrepreneur), which asks for your employer’s no-objection letter, and [Premium Residency](/guides/premium-residency-saudi-arabia).",
        },
      ],
    },
    {
      id: "leaving",
      title: "Keeping it valid, and leaving",
      blocks: [
        {
          type: "list",
          items: [
            "Update the MISA registration every year and file the annual confirmation of the commercial registration.",
            "Request an exit and re-entry visa to leave and come back. Owners use Absher for this, and senior staff use Muqeem.",
            "If you stay abroad past the re-entry visa, the company can apply to cancel the iqama 31 days after the visa expires.",
            "To leave for good while the company continues, you show proof that you have left the company, appoint someone who can sign, and clear any domestic workers you sponsor.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can I get a Saudi investor visa without a company?",
      a: "A business visit visa, yes. An investor iqama, no: it needs a valid MISA registration that names you as owner and a valid commercial registration.",
    },
    {
      q: "Does every shareholder get an investor iqama?",
      a: "No official source says so. The Premium Residency Center explains that the investor’s name must be on the investment registration as owner. When a foreign company is the shareholder, check who qualifies before you plan a move.",
    },
    {
      q: "Do I have to live in Saudi Arabia to own a company there?",
      a: "We have found no rule that an owner must live here. Whether the manager must is not clear: law firms disagree, and we found no official text that settles it. Plan early who will sign on the government portals.",
    },
    {
      q: "Can an investor bring their parents?",
      a: "MISA’s family service lists spouse and children only. Premium Residency covers dependent parents as well.",
    },
  ],
  sources: [
    misaGuide,
    prFaq,
    visitingInvestor,
    visaPlatform,
    misaFaq,
    labourLaw,
    concealmentRegs,
    mcConcealment2025,
    mcConcealment,
    gmTitle,
  ],
  authorities: ["misa", "absher-business", "muqeem", "qiwa"],
  related: [
    "premium-residency-saudi-arabia",
    "company-setup-saudi-arabia",
    "misa-investment-registration",
    "saudi-government-portals",
  ],
};

export const premiumResidency: Guide = {
  slug: "premium-residency-saudi-arabia",
  title: "Saudi Premium Residency: types, requirements and what it allows",
  short: "Premium Residency",
  seo: {
    title: "Saudi Premium Residency: Types and Requirements (2026)",
    description:
      "The seven Premium Residency types and the official conditions for investors, entrepreneurs and property owners. What holders may do, and what still applies.",
    primaryKeyword: "premium residency Saudi Arabia requirements",
  },
  answer:
    "Premium Residency lets you live in Saudi Arabia with your family and without a sponsor. There are seven types. Investors need a share of at least SAR 7 million and ten employees, property owners a home worth at least SAR 4 million, and entrepreneurs an approved investment round. Holders can own a business, but still register it with MISA. It does not lead to citizenship.",
  keyPoints: [
    "You have no sponsor. You leave and return without an exit visa, and your family is included.",
    "Five types have their own test: investor, entrepreneur, property owner, special talent and gifted. Two rest on a fee and general conditions.",
    "A holder can register a company in their own name, with fewer documents. MISA registration is still needed.",
    "Buying property does not give residence by itself. The property must meet the Center’s conditions.",
    "Read the conditions on the Premium Residency Center’s site before you act. It says they can change.",
  ],
  reviewed: "2026-12-23",
  published: "2026-12-23",
  sections: [
    {
      id: "types",
      title: "The seven types and what each asks for",
      blocks: [
        {
          type: "table",
          caption: "Conditions published by the Premium Residency Center, December 2026",
          head: ["Type", "Main conditions", "How long it lasts"],
          rows: [
            [
              "Investor",
              "Your own share worth at least SAR 7 million, with proof that the capital was paid in, valid MISA and commercial registrations, and ten employees counted within your share",
              "Permanent, if the investment and the ten employees are kept for the first two years",
            ],
            [
              "Entrepreneur, first track",
              "MISA entrepreneur licence, an investment round of at least SAR 400,000 from an approved investor with its recommendation letter, and at least 20% of the company",
              "Five years, renewable once if you still qualify and spent 30 months of it in the Kingdom",
            ],
            [
              "Entrepreneur, second track",
              "The same licence and letter, a round of at least SAR 15 million, at least 10% of the company, ten new jobs in year one and ten more in year two",
              "Permanent, conditional on the jobs",
            ],
            [
              "Property owner",
              "A finished home worth at least SAR 4 million, without a mortgage. An off-plan home from an approved developer can also qualify",
              "Finished home: as long as you keep it. Off-plan: as long as you keep the contract, and you must own the home within five years",
            ],
            [
              "Special talent",
              "Senior executives, health and science professionals and researchers, with a contract at an approved employer and a minimum salary",
              "Five years. Permanent later if you still qualify and spent 30 months of it in the Kingdom",
            ],
            [
              "Gifted",
              "Culture, arts and sport: a listed award, or approved criteria, with a recommendation from the ministry",
              "Five years. Permanent later if you still qualify and spent 30 months of it in the Kingdom",
            ],
            [
              "Limited or unlimited duration",
              "Proof of means and the general conditions, plus the Center’s fee",
              "Limited: renewable. Unlimited: permanent",
            ],
          ],
        },
        {
          type: "p",
          text: "Entrepreneur residency has two tracks, so the table has a line for each. Some online guides give SAR 15 million as the investor figure. That number belongs to the second entrepreneur track. For investors the Center’s figure is SAR 7 million. If you have partners, ask the Center how it counts the ten employees.",
        },
      ],
    },
    {
      id: "rights",
      title: "What a holder may do",
      blocks: [
        {
          type: "table",
          caption: "Premium Residency next to an investor iqama",
          head: ["Point", "Premium Residency", "Investor iqama"],
          rows: [
            ["Sponsor", "None", "Your own company"],
            ["Leaving and returning", "No visa needed", "Exit and re-entry visa"],
            ["Family", "Spouses, children under 25 and dependent parents", "Spouse and children"],
            [
              "A job with another company",
              "Allowed, except posts reserved for Saudis. Special talent holders must stay with an approved employer",
              "Not possible: no work permit is issued",
            ],
            ["Own business", "Yes, under the Investment Law", "Yes, the company the iqama rests on"],
          ],
        },
        {
          type: "p",
          text: "Holders may also own residential, commercial and industrial property outside Makkah, Madinah and border areas. In the two holy cities the law gives them a right of use for up to 99 years instead.",
        },
        {
          type: "note",
          title: "Changed in 2026: work permits",
          text: "KPMG and other advisers report that, since June 2026, a holder who takes a job needs a work permit through Qiwa before starting. We found no official page on this change, and nothing on holders who only run their own company. Ask before you rely on the old exemption.",
        },
      ],
    },
    {
      id: "business",
      title: "Setting up a company as a holder",
      blocks: [
        {
          type: "p",
          text: "Premium Residency is the clearest way for a foreign individual to own a Saudi company in their own name. The other is the [entrepreneur route](/saudi/entrepreneur), for startups with a support letter. MISA registers “individuals who hold Premium Residency” directly, and does not ask them for a foreign company’s registration or its financial statements.",
        },
        {
          type: "list",
          items: [
            "You still register with MISA. The residency removes papers, not the step.",
            "Some activities are closed to foreign investors or have extra conditions, and those rules still apply.",
            "After that the path is the same: [commercial registration](/guides/commercial-registration-saudi-arabia), address, tax, labour and bank.",
          ],
        },
        {
          type: "p",
          text: "We can check which type fits you and prepare the company papers alongside it. See [investor and premium residency](/saudi/more-services#residency).",
        },
      ],
    },
    {
      id: "property",
      title: "Residency through property",
      blocks: [
        {
          type: "p",
          text: "A new law on property ownership by non-Saudis took effect in January 2026, Deloitte reports. It lets foreigners buy in set zones, but says that ownership gives no rights beyond the property itself. A purchase alone does not make you a resident.",
        },
        {
          type: "p",
          text: "For Property Owner residency the Center checks the home against its own list:",
        },
        {
          type: "checklist",
          items: [
            { text: "Worth at least SAR 4 million, by the opinion of valuers accredited by Taqeem" },
            { text: "Residential, and already built. Land does not count" },
            { text: "No mortgage now or later" },
            {
              text: "Off-plan: one home worth at least SAR 4 million, a developer approved by the Real Estate General Authority, no property loan or mortgage, and a first payment set by the Center",
            },
          ],
        },
        {
          type: "p",
          text: "If you sell, you have 90 days to replace the property with one worth at least SAR 4 million, or the residency is cancelled. You must also be in the Kingdom for ten days in the first year and five in each later year.",
        },
      ],
    },
    {
      id: "apply",
      title: "How to apply",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Pick one type",
              detail: "You cannot hold two at once. You can change later with a new application.",
            },
            {
              title: "Collect the general papers",
              detail:
                "The Center asks for a minimum age of 21, a valid passport, proof of means, a clean criminal record and a medical report no more than six months old. If you already live in the Kingdom, your residence must be legal, and matters with your old employer and residence must be settled first.",
            },
            {
              title: "Add the proof for your type",
              detail:
                "For investors that means proof of the capital, the registrations and the social insurance certificate for the ten employees.",
            },
            {
              title: "Apply on the Center’s portal",
              detail: "Apply yourself at [pr.gov.sa](https://pr.gov.sa/), or appoint a representative.",
            },
            {
              title: "After approval",
              detail:
                "You have 30 days to pay the fee and show medical insurance in Saudi Arabia, or the application is cancelled.",
            },
          ],
        },
        {
          type: "p",
          text: "Meeting the conditions is not a guarantee. The Center decides each application, and nobody outside it can promise you the result.",
        },
      ],
    },
    {
      id: "lose",
      title: "What can end it",
      blocks: [
        {
          type: "list",
          items: [
            "False information in the application.",
            "For investors: falling below the investment or the ten employees in the first two years.",
            "For entrepreneurs on the second track: not creating the jobs in time.",
            "For special talent holders: losing the qualifying job. The contract must stay with an approved employer, at or above the minimum salary.",
            "For property owners: selling and not replacing the home, or missing the ten or five days a year in the Kingdom.",
            "Letting the medical insurance lapse.",
            "A conviction for a crime punishable by at least 60 days in prison or a fine of SAR 100,000, or a deportation order.",
            "A decision of the Center in the public interest.",
          ],
        },
        {
          type: "p",
          text: "After a cancellation the holder has up to 60 days to settle their affairs. The Center can extend this to 180 days in total.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does Premium Residency lead to Saudi citizenship?",
      a: "No. The Premium Residency Center says it does not make the holder eligible for citizenship.",
    },
    {
      q: "Do Premium Residency holders need a MISA registration?",
      a: "Yes, to do business as a foreign investor. Holders are excused from some documents, not from the registration.",
    },
    {
      q: "Can I get Saudi residency by buying a house?",
      a: "Only if the home meets the conditions for Property Owner residency, such as a value of at least SAR 4 million and no mortgage, and the Center approves you.",
    },
    {
      q: "Is my family included in Premium Residency?",
      a: "Yes. It covers spouses, dependent parents and children under 25.",
    },
    {
      q: "Can I work for any employer with Premium Residency?",
      a: "Yes, in the private sector, except in posts reserved for Saudis. Special talent holders must stay with an approved employer. Since June 2026 advisers report that you need a work permit through Qiwa before you start.",
    },
  ],
  sources: [
    prFaq,
    prInvestor,
    prEntrepreneur,
    prProperty,
    prTalent,
    prLaw,
    prAmendment,
    propertyLaw,
    misaGuide,
    misaFaq,
    prWorkPermit,
    propertyLawDate,
  ],
  authorities: ["misa", "qiwa"],
  related: [
    "investor-visa-saudi-arabia",
    "company-setup-saudi-arabia",
    "misa-investment-registration",
    "trademark-registration-saudi-arabia",
  ],
};
