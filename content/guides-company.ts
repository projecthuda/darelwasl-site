import type { Guide } from "./types";
import {
  bahriZone,
  bankruptcy,
  chambersLaw,
  chambersRegs,
  companiesLaw,
  companiesLawAr,
  crLaw,
  crRegsPress,
  dlaPresence,
  dlaRhq,
  ecza,
  eyUaeTreaty,
  gccAgreement,
  gccVisa,
  gosiRegs,
  haramainRail,
  hcchStatus,
  healthCover,
  hrsdPermits,
  hrsdVisaApply,
  incomeTaxGuide,
  incomeTaxRegs,
  investmentRegs,
  iqamaLate,
  jeddahChamber,
  jeddahIndustry,
  jeddahLogistics,
  jeddahPort,
  kaecRules,
  labourFines,
  labourLawFull,
  makkahEntry,
  mcInForce,
  mcUbo,
  misaFaq,
  misaGuide,
  mofaVerify,
  municipal24h,
  municipalOffices,
  municipalPenalties,
  municipalRegs,
  municipalRenewal,
  municipalService,
  municipalTable,
  nitaqat2026,
  propertyGuide,
  propertyRegs,
  pwcTaxAdmin,
  rhqContracting,
  rhqGuideline,
  saipTrademark,
  samaGcc,
  saudipediaJeddah,
  selfAssessment,
  socialInsuranceLaw,
  splBusiness,
  statementsFines,
  trainingData,
  uaeTreaty,
  vatAmendments,
  vatRegs,
  vatRegsEn,
  wages30,
  withholdingGuide,
  zakatGuideline,
  zakatRegs,
  zatcaCalendar,
  zatcaTin,
  zatcaVatCancel,
  zatcaZones,
} from "./guide-sources";

/** Running and closing a company, and the two places we are asked about most: Jeddah and the UAE. */

export const renewals: Guide = {
  slug: "company-renewal-calendar-saudi-arabia",
  title: "Company renewals in Saudi Arabia: the calendar for the year",
  short: "Renewal calendar",
  seo: {
    title: "Company Renewals in Saudi Arabia: 2027 Calendar",
    description:
      "The main dates for a company in Saudi Arabia: commercial registration, MISA, Balady licence, VAT, tax and zakat, GOSI, wages, permits and accounts.",
    primaryKeyword: "company renewal saudi arabia",
  },
  answer:
    "A company in Saudi Arabia has four kinds of dates: monthly ones for wages, GOSI and withholding tax; monthly or quarterly VAT; yearly ones for the commercial registration, MISA, accounts and tax; and personal ones for each employee’s permits. The commercial registration no longer expires, but it has to be confirmed every year. If you have foreign owners, MISA’s update comes before that.",
  keyPoints: [
    "The commercial registration has no expiry date. You confirm it once a year.",
    "If you have foreign owners, MISA’s yearly update comes first. The commercial registration cannot be confirmed without it.",
    "Tax and zakat: by 30 April if your year ends in December. Accounts: by 30 June.",
    "Wages have to be reported within 30 days, not 60.",
    "Fines for late accounts changed in May 2026, and small companies now pay less.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "monthly",
      title: "Every month",
      blocks: [
        {
          type: "table",
          caption: "Monthly dates",
          head: ["By", "What", "If you are late"],
          rows: [
            ["Day 10", "Withholding tax on payments abroad", "1% of the unpaid tax for every 30 days"],
            ["Day 15", "GOSI contributions", "2% for each month or part of a month"],
            ["Last day", "New staff, leavers and wage changes to GOSI", "A fine per employee"],
            ["Last day", "VAT return and payment, monthly or quarterly", "A share of the tax, plus 5% a month"],
            ["Within 30 days of payday", "Wage file on Mudad", "A fine, and services on Qiwa stop"],
          ],
        },
        {
          type: "p",
          text: "Companies with up to SAR 40 million a year in taxable supplies file VAT every quarter: in April, July, October and January. More in our guides to [VAT](/guides/vat-registration-saudi-arabia) and [GOSI](/guides/gosi-registration-saudi-arabia).",
        },
      ],
    },
    {
      id: "yearly",
      title: "Every year, on a fixed date",
      blocks: [
        {
          type: "table",
          caption: "Yearly dates for a company whose financial year ends on 31 December",
          head: ["By", "What"],
          rows: [
            ["31 January", "Self-assessment on Qiwa, which opens every January"],
            ["31 January", "Training data on Qiwa for 2026, for companies with 50 or more staff"],
            ["30 April", "Income tax and zakat return, with the payment"],
            ["30 April", "Yearly statement of withholding tax"],
            ["30 June", "Financial statements on the Qawaem platform"],
            [
              "30 June, 30 September, 31 December",
              "Advance income tax, for larger companies. PwC writes that it is not due when a payment comes to less than SAR 500,000",
            ],
          ],
        },
        {
          type: "p",
          text: "Sources differ on the size from which the self-assessment is compulsory. Look at your Qiwa account in January. If it asks for one and you miss it, the Ministry’s online services stop.",
        },
        {
          type: "p",
          text: "Late accounts have their own fines since 15 May 2026: SAR 2,000 or 4,000 for micro and small companies, SAR 8,000 or 12,000 for larger ones with one manager. The person who should have filed pays, usually the manager.",
        },
      ],
    },
    {
      id: "anniversary",
      title: "Every year, on your own date",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "MISA: update the investment registration",
              detail:
                "MISA gives notice 30 working days ahead. The fee has to be paid within 15 working days of its notice, or the registration counts as void.",
            },
            {
              title: "Commercial registration: confirm the data",
              detail:
                "On the anniversary. After 90 days without confirmation it is suspended, and every licence issued under it as well. A foreign-owned company needs a MISA registration that is valid for at least 30 more days.",
            },
            {
              title: "Beneficial owners: confirm the register",
              detail: "Once a year, and within 15 days when something changes.",
            },
            {
              title: "National Address: renew the subscription",
              detail: "The business subscription runs for a year. The first year is free for a new company.",
            },
            {
              title: "Chamber of Commerce",
              detail:
                "The subscription fee starts three years after registration. If it is not paid, the Chamber stops certifying your letters.",
            },
          ],
        },
        {
          type: "p",
          text: "If the MISA registration lapses, you can reactivate it within three years. After that you start again. See [MISA registration](/guides/misa-investment-registration) and [commercial registration](/guides/commercial-registration-saudi-arabia).",
        },
      ],
    },
    {
      id: "longer",
      title: "Every few years",
      blocks: [
        {
          type: "table",
          caption: "Longer terms",
          head: ["What", "Term"],
          rows: [
            [
              "Municipal licence, known as Balady",
              "One to five years, as you choose. One year for health-related and hazardous activities and for service centres",
            ],
            ["Trademark", "10 years, renewed in the last year or up to six months after"],
          ],
        },
        {
          type: "p",
          text: "An expired [municipal licence](/guides/balady-licence-saudi-arabia) is cancelled by itself after 90 days.",
        },
      ],
    },
    {
      id: "people",
      title: "For each employee",
      blocks: [
        {
          type: "list",
          items: [
            "Work permit: can be renewed from 180 days before it expires. One expired permit blocks new visas for everyone.",
            "Iqama: at the latest three days before it expires, the passport office has told the press.",
            "Health insurance: without a gap, for staff and family.",
          ],
        },
        {
          type: "p",
          text: "Details in our [iqama guide for employers](/guides/iqama-renewal-employers-saudi-arabia).",
        },
      ],
    },
    {
      id: "who",
      title: "Who keeps the list",
      blocks: [
        {
          type: "p",
          text: "Give one person the list, and give a second person access to each account. Most trouble starts when the only person with the password has left. If you would rather hand it over, that is what our [PRO and GRO service](/saudi/pro-services) does: one list, and a WhatsApp message to you before each date.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do I have to renew my commercial registration every year?",
      a: "No, it no longer expires. You confirm the data once a year. If you miss that by 90 days it can be suspended.",
    },
    {
      q: "Does a MISA licence need to be renewed?",
      a: "It is now a registration with a compulsory yearly update. If it lapses you can reactivate it within three years.",
    },
    {
      q: "When are financial statements due in Saudi Arabia?",
      a: "Within six months of the end of the financial year. For a year that ends in December, that is 30 June.",
    },
    {
      q: "When is the tax or zakat return due?",
      a: "Within 120 days of the end of the financial year, with the payment. For a year that ends in December, that is 30 April.",
    },
  ],
  sources: [
    crLaw,
    investmentRegs,
    misaGuide,
    companiesLawAr,
    statementsFines,
    zatcaCalendar,
    incomeTaxGuide,
    vatRegs,
    socialInsuranceLaw,
    gosiRegs,
    wages30,
    labourFines,
    selfAssessment,
    trainingData,
    chambersLaw,
    chambersRegs,
    splBusiness,
    municipalRegs,
    saipTrademark,
    mcUbo,
    iqamaLate,
    healthCover,
    hrsdPermits,
    hrsdVisaApply,
    pwcTaxAdmin,
  ],
  authorities: ["misa", "zatca", "qiwa", "balady"],
  related: [
    "commercial-registration-saudi-arabia",
    "iqama-renewal-employers-saudi-arabia",
    "corporate-tax-zakat-saudi-arabia",
  ],
};

export const municipal: Guide = {
  slug: "balady-licence-saudi-arabia",
  title: "The Balady licence: the municipal licence for your premises",
  short: "Balady licence",
  seo: {
    title: "Balady Licence in Saudi Arabia: How to Get One",
    description:
      "Who needs a Balady municipal licence, what the premises must have, how to apply, how long it lasts, and what happens when it expires or is missing.",
    primaryKeyword: "balady license saudi arabia",
  },
  answer:
    "A Balady licence is the municipality’s permission to run your activity at one address. You need it for every office, shop, workshop or warehouse, on top of the commercial registration. You apply on the Balady platform with your registration, a registered lease or title deed, the building’s own licence and Civil Defence approval. It is valid for one to five years.",
  keyPoints: [
    "One licence per address. The commercial registration does not replace it.",
    "Get the preliminary approval before you spend money on fit-out.",
    "An office needs at least 18 square metres. In an approved incubator, 7.",
    "It is cancelled by itself 90 days after it expires.",
    "Working without one means a fine and immediate closure.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "who",
      title: "Who needs one",
      blocks: [
        {
          type: "p",
          text: "Every business with premises. For a foreign investor the order is: MISA registration, commercial registration, municipal licence. Licences for the activities on your commercial registration are due within 90 days.",
        },
        { type: "h3", text: "Online and home businesses" },
        {
          type: "p",
          text: "We found no official text that frees a company from the licence because it sells online or works from home. The application asks for a location and a document that shows you may use it. If you have any office, store or warehouse, expect to need one. An online store also has to be authenticated on the Saudi Business Center’s platform.",
        },
      ],
    },
    {
      id: "conditions",
      title: "What you need",
      blocks: [
        {
          type: "checklist",
          items: [
            { text: "A valid commercial registration that covers the activity" },
            { text: "A lease registered on Ejar, a title deed or an investment contract" },
            { text: "A National Address, and the size of the premises" },
            { text: "The building’s licence or occupancy certificate" },
            { text: "Civil Defence approval. The service issues the safety permit together with the licence" },
            { text: "The approval of the sector’s regulator, if there is one" },
            { text: "A photo of the outside, with your sign" },
            { text: "No unpaid municipal fines" },
          ],
        },
        {
          type: "note",
          title: "Check the building before you sign the lease",
          text: "The licence depends on the building’s own papers and on what is allowed in that street. If either is missing, you pay rent for a place you cannot open. We check it before you sign.",
        },
      ],
    },
    {
      id: "steps",
      title: "Step by step",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Choose the premises",
              detail: "Ask the owner for the building licence, and whether the lease is on Ejar.",
            },
            {
              title: "Ask for preliminary approval",
              detail: "It lasts up to 90 days and can be extended. You may fit out, but not trade.",
            },
            {
              title: "Fit out, with safety equipment",
              detail: "Keep the invoice for the equipment. The application may ask for it.",
            },
            {
              title: "Apply on Balady",
              detail: "If the municipality sends remarks, you have 15 working days to answer.",
            },
            {
              title: "Put up the sign and the code",
              detail: "The sign has to match the licence, and the licence’s QR code has to be visible.",
            },
          ],
        },
      ],
    },
    {
      id: "offices",
      title: "Offices, incubators and virtual offices",
      blocks: [
        {
          type: "p",
          text: "The Ministry’s rules ask for at least 18 square metres for an office in an existing building, in a commercial or mixed-use area. Inside a business incubator approved by the small-business authority, a closed office of 7 square metres is allowed, with a licence of its own.",
        },
        {
          type: "p",
          text: "Compare that with any “virtual office” you are offered. Ask to see the licence that covers your company at that address.",
        },
      ],
    },
    {
      id: "term",
      title: "Term, renewal and changes",
      blocks: [
        {
          type: "table",
          caption: "Terms and dates of a municipal licence",
          head: ["What", "Rule"],
          rows: [
            ["Term", "One to five years, as you choose"],
            ["Health-related and hazardous activities, and service centres", "One year"],
            ["Activities another regulator licenses", "The same term as that regulator’s licence"],
            ["Renewal", "Opens 90 days before it expires"],
            ["After it expires", "Cancelled after 90 days. Fees run until then"],
            ["Moving to other premises", "The conditions are checked again"],
            ["New owner", "Has to meet all the conditions. The activity cannot change at the same time"],
            ["Trading between midnight and 5 am", "Needs a separate 24-hour permit"],
          ],
        },
      ],
    },
    {
      id: "penalties",
      title: "Fines and appeals",
      blocks: [
        {
          type: "p",
          text: "Working without a licence brings a fine, and the premises are closed until there is one. The penalty table of March 2026 puts the fine at SAR 10,000 to 50,000. An expired licence starts with a warning and 14 days to put it right.",
        },
        {
          type: "p",
          text: "You can object to the municipal committee within 60 days, and after that go to the administrative court.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is a Balady licence?",
      a: "The municipal licence that allows an activity at one address, issued through the Balady platform. It comes after the commercial registration and does not replace it.",
    },
    {
      q: "Can I get a Balady licence without an office?",
      a: "The application asks for a location and a lease, deed or investment contract. The smallest official option we found is a closed office of 7 square metres in an approved incubator.",
    },
    {
      q: "Does an online business need a Balady licence?",
      a: "We found no official exemption. Any office, store or warehouse needs one, and the online store itself has to be authenticated on the Saudi Business Center’s platform.",
    },
    {
      q: "How long is it valid?",
      a: "One to five years, as you choose. One year for health-related and hazardous activities and for service centres. If another regulator licenses your activity, the term follows that licence.",
    },
    {
      q: "What happens if it expires?",
      a: "You risk a fine and closure, and fees keep running. After 90 days the licence is cancelled and you apply again.",
    },
  ],
  sources: [
    municipalRegs,
    municipalService,
    municipalRenewal,
    municipalOffices,
    municipalPenalties,
    municipalTable,
    municipal24h,
    mcInForce,
  ],
  authorities: ["balady"],
  related: ["commercial-registration-saudi-arabia", "company-setup-jeddah", "company-renewal-calendar-saudi-arabia"],
};

export const closing: Guide = {
  slug: "closing-company-saudi-arabia",
  title: "Closing a company in Saudi Arabia, in the right order",
  short: "Closing a company",
  seo: {
    title: "Closing a Company in Saudi Arabia: Steps (2026)",
    description:
      "How to close an LLC or a branch in Saudi Arabia: the solvency statement, the liquidator, tax, staff and licences, in the order that keeps owners safe.",
    primaryKeyword: "close company saudi arabia",
  },
  answer:
    "To close a company in Saudi Arabia, the managers first state that it can pay its debts. The partners then dissolve it and appoint a liquidator, who collects what is owed, pays the debts and files a final report. Then the tax file, the commercial registration, the municipal licence and the labour file are closed, and MISA’s registration last. Leaving a company unused does not close it.",
  keyPoints: [
    "If the company cannot pay its debts, the way is through the Bankruptcy Law and the court.",
    "Partners and managers who skip that can be liable with their own money.",
    "A partner can be the liquidator.",
    "The liquidator has to tell ZATCA in writing when the liquidation starts. VAT: apply to leave within 30 days of stopping.",
    "MISA is the last file to close, not the first.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "first",
      title: "First question: can the company pay its debts?",
      blocks: [
        {
          type: "table",
          caption: "Which way applies",
          head: ["The company", "The way"],
          rows: [
            ["Has enough to pay everyone", "The partners dissolve it and a liquidator closes it"],
            ["Does not have enough", "The Bankruptcy Law, through the commercial court"],
          ],
        },
        {
          type: "p",
          text: "The managers put this in writing: a statement that the assets cover the debts. The partners have to see it within 30 days. If they go ahead although the money is not there, partners and managers can be jointly liable for what stays unpaid. So get the accounts right before anyone signs.",
        },
        {
          type: "p",
          text: "A company that has lost half its capital does not end by itself, as it did under the old law. The manager calls the partners within 60 days, and they decide whether to go on.",
        },
      ],
    },
    {
      id: "steps",
      title: "The steps, in order",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Statement and decision",
              detail: "The managers sign the solvency statement. The partners decide to dissolve the company.",
            },
            {
              title: "Appoint the liquidator",
              detail:
                "Within 60 days. It can be a partner or someone from outside. The appointment is registered and announced, and counts towards others only from then.",
            },
            {
              title: "List assets and debts",
              detail: "Within 90 days. No new business from here on.",
            },
            {
              title: "End the employment contracts",
              detail: "Pay everything that is due within one week. Foreign staff move to a new employer or leave.",
            },
            {
              title: "Pay the debts",
              detail: "Costs of the closing first, then the other debts, then the partners.",
            },
            {
              title: "Close the tax files",
              detail: "Final returns, then VAT, then the tax number.",
            },
            {
              title: "Final report and commercial registration",
              detail:
                "GOSI has to certify that nothing is owed. The partners approve the report, and the company is struck off.",
            },
            {
              title: "Municipal licence, labour file, MISA",
              detail:
                "The labour file is closed once the commercial registration and the licences are cancelled. MISA comes last: it asks for the certificate of cancellation and for proof that the tax number is closed.",
            },
          ],
        },
        {
          type: "p",
          text: "MISA does come in once at the beginning: it can issue support letters for the other offices. The law gives the liquidation three years at most, unless a court extends it.",
        },
      ],
    },
    {
      id: "tax",
      title: "Tax and zakat",
      blocks: [
        {
          type: "table",
          caption: "What to file when a company stops",
          head: ["What", "By when"],
          rows: [
            ["Written notice to ZATCA from the liquidator", "When the liquidation starts"],
            ["Income tax returns during the liquidation", "On the normal dates"],
            [
              "Final income tax return and payment",
              "Within 60 days of the end of the liquidation. Without a liquidation, within 60 days of stopping",
            ],
            ["Application to stop zakat", "Within 60 days of stopping"],
            ["Application to leave VAT", "Within 30 days of stopping"],
          ],
        },
        {
          type: "p",
          text: "Zakat keeps running until ZATCA has your application. A pause does not stop it. A liquidator who does not settle the tax can be liable for it. Goods left over when you leave VAT count as sold, if you claimed the VAT back when you bought them. Records have to be kept after the end.",
        },
      ],
    },
    {
      id: "staff",
      title: "What staff are owed",
      blocks: [
        {
          type: "list",
          items: [
            "Wages and unused leave, within one week of the end of the contract.",
            "End-of-service award: half a month’s wage for each of the first five years and a full month for each year after that.",
            "For foreign staff, the ticket home and any permit costs that are open.",
            "Report each leaver to GOSI by the end of the month they leave.",
          ],
        },
      ],
    },
    {
      id: "dormant",
      title: "Why “just leaving it” is the expensive way",
      blocks: [
        {
          type: "p",
          text: "A company that does nothing still has to confirm its commercial registration, update MISA, file returns and file accounts. If the confirmation is missed, the registration is suspended after 90 days and a notice, together with every licence under it. After a year the company loses the right to lift the suspension.",
        },
        {
          type: "p",
          text: "Managers answer for damage they cause by breaking the law, and there are fines for missing accounts. If you are not sure whether to close or to pause, ask before the next yearly date, not after it.",
        },
      ],
    },
    {
      id: "branch",
      title: "Closing a branch of a foreign company",
      blocks: [
        {
          type: "p",
          text: "A branch is part of the parent company, so the parent stays responsible for its debts. The tax, staff and licence steps are the same. We found no official list of papers for closing a branch. We ask the authorities for the current one when we start.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How do I close an LLC in Saudi Arabia?",
      a: "The managers sign a solvency statement, the partners dissolve the company and appoint a liquidator, who pays the debts and files a final report. Then the tax file, the commercial registration, the municipal licence and the labour file are closed, and MISA’s last.",
    },
    {
      q: "Can I close my company without a liquidator?",
      a: "The Companies Law asks for a liquidation, but a partner can act as liquidator. We found no shorter way in the law itself.",
    },
    {
      q: "What if my company has debts?",
      a: "If its assets cover them, the liquidator pays them before the partners get anything. If not, the Bankruptcy Law applies and the case goes to court.",
    },
    {
      q: "What happens if I just stop using the company?",
      a: "The yearly filings, returns and zakat go on. After a missed confirmation the registration is suspended, and the company can later be dissolved by order.",
    },
  ],
  sources: [
    companiesLaw,
    companiesLawAr,
    crLaw,
    crRegsPress,
    misaGuide,
    incomeTaxRegs,
    zakatRegs,
    vatRegsEn,
    vatAmendments,
    zatcaVatCancel,
    zatcaTin,
    socialInsuranceLaw,
    gosiRegs,
    labourLawFull,
    bankruptcy,
  ],
  authorities: ["zatca", "hrsd", "balady", "misa"],
  related: [
    "company-renewal-calendar-saudi-arabia",
    "corporate-tax-zakat-saudi-arabia",
    "vat-registration-saudi-arabia",
  ],
};

export const jeddah: Guide = {
  slug: "company-setup-jeddah",
  title: "Setting up a company in Jeddah: what is local and what is not",
  short: "Company setup in Jeddah",
  seo: {
    title: "Company Setup in Jeddah: A Guide for 2026",
    description:
      "How to open a company in Jeddah: what follows national rules, what you do here in the city, the port and industrial areas, KAEC, property and Makkah.",
    primaryKeyword: "company setup in jeddah",
  },
  answer:
    "A company in Jeddah is set up under the same national rules as anywhere in Saudi Arabia: investment registration with MISA, then the commercial registration. What is local is the address: a municipal licence for your premises, the Jeddah Chamber, and the offices you visit in person. One commercial registration covers the whole Kingdom, so a Jeddah company can also work elsewhere.",
  keyPoints: [
    "There is no separate Jeddah registration. Company law is the same across the Kingdom.",
    "Each address in Jeddah needs its own municipal licence.",
    "MISA has a service centre in Jeddah, and fingerprints for investors can be taken here.",
    "Jeddah’s port handles almost half of the country’s containers.",
    "The 5% tax you read about belongs to a special zone north of Jeddah, not to the city.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "national",
      title: "What is the same everywhere",
      blocks: [
        {
          type: "p",
          text: "Investment registration, company law, tax, social insurance and labour rules are national. The commercial registration no longer names a city, and separate registrations for branches in other cities have ended. If your company is already registered in Riyadh, you can open in Jeddah on the same registration. You add a licence for the premises.",
        },
        {
          type: "p",
          text: "So start with the national steps in our [company setup guide](/guides/company-setup-saudi-arabia), and use this page for the part that happens in the city.",
        },
      ],
    },
    {
      id: "local",
      title: "What you do in Jeddah",
      blocks: [
        {
          type: "table",
          caption: "Offices and services in Jeddah",
          head: ["Where", "What for"],
          rows: [
            [
              "MISA service centre, Prince Sultan Street",
              "Investment registration, and fingerprints of investors and managers",
            ],
            ["Jeddah Chamber", "Membership, certified letters, authorised signatures, mediation"],
            ["Ministry of Foreign Affairs desk at the Chamber", "Certification of foreign documents"],
            ["Municipality, through Balady", "The licence for your premises and your sign"],
            ["Civil Defence, through Balady", "The safety permit"],
          ],
        },
        {
          type: "p",
          text: "Every company joins its local chamber. The subscription fee starts three years after registration. Until then you pay for each service you use.",
        },
        {
          type: "p",
          text: "Before you sign a lease, read our guide to the [Balady licence](/guides/balady-licence-saudi-arabia). The building’s own papers decide whether you can open there.",
        },
      ],
    },
    {
      id: "why",
      title: "What Jeddah is good for",
      blocks: [
        { type: "h3", text: "The port and logistics" },
        {
          type: "p",
          text: "Jeddah Islamic Port handled 47% of the Kingdom’s containers in 2025. Half of the logistics centres at Saudi ports are here, 17 of 34, and new ones were agreed in July 2026 for the port and for the Al-Khumra logistics zone. A bonded zone at the port lets goods be stored and re-exported without paying customs duty or VAT first.",
        },
        { type: "h3", text: "Industry and food" },
        {
          type: "p",
          text: "The city has four industrial cities with more than 3,000 factories, and a food cluster of 11 million square metres that opened in November 2024. Industrial projects need their own licence. See [setup by industry](/saudi/licences/industrial).",
        },
        { type: "h3", text: "Visitors to Makkah and Madinah" },
        {
          type: "p",
          text: "Jeddah is 89 kilometres from Makkah and the main arrival point by air for the Grand Mosque. The Haramain train links two stations in Jeddah with Makkah, King Abdullah Economic City and Madinah.",
        },
      ],
    },
    {
      id: "kaec",
      title: "King Abdullah Economic City and the 5% tax",
      blocks: [
        {
          type: "p",
          text: "King Abdullah Economic City, KAEC for short, lies on the coast at Rabigh, north of Jeddah. Inside it is a special economic zone with its own authority, its own company registration and its own licence.",
        },
        {
          type: "table",
          caption: "Jeddah, or the special zone at KAEC",
          head: ["Point", "Company in Jeddah", "Company licensed in the zone"],
          rows: [
            [
              "Income tax",
              "20% on the foreign share. Saudi and Gulf owners pay zakat",
              "5% for 20 years on qualifying activity, for Saudi and Gulf owners too",
            ],
            ["Where it may work", "The whole Kingdom", "Inside the zone. Outside it, the normal rules apply"],
            [
              "Minimum investment",
              "Depends on the activity",
              "SAR 1.5 to 2 million in five years for industry, logistics and construction",
            ],
            ["Saudization target", "The normal rules", "0% for five years, then 15% until year ten"],
          ],
        },
        {
          type: "p",
          text: "The zone suits a factory or a distribution hub. It does not suit a consultancy whose clients are in the city. An address in the economic city alone does not bring the 5%. The company has to be licensed in the zone.",
        },
      ],
    },
    {
      id: "property",
      title: "Buying premises in Jeddah",
      blocks: [
        {
          type: "p",
          text: "Since 22 January 2026 non-Saudis can own property in approved zones, and Jeddah has such zones. A Saudi company with foreign shareholders can also own premises or staff housing outside them, with MISA’s approval. You do not have to buy: a registered lease is enough for the municipal licence.",
        },
      ],
    },
    {
      id: "makkah",
      title: "Working in Makkah and Madinah",
      blocks: [
        {
          type: "p",
          text: "Non-Muslims may not enter Makkah. If you or your manager are not Muslim, plan for Muslim staff for anything on site there. We found no rule that keeps a company with non-Muslim owners from having customers in Makkah, but check your case first.",
        },
        {
          type: "p",
          text: "A Saudi company with foreign shareholders cannot own business property in either city under the general rule. Ask us before you rent premises there.",
        },
      ],
    },
    {
      id: "rhq",
      title: "Regional headquarters in Jeddah",
      blocks: [
        {
          type: "p",
          text: "The published rules say a [regional headquarters](/guides/regional-headquarters-saudi-arabia) has to be “in the Kingdom”. We found no official text that says Riyadh. The law firm DLA Piper writes that the programme favours Riyadh, so confirm a Jeddah address with MISA before you commit.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can a foreigner open a company in Jeddah?",
      a: "Yes, under the same national rules as everywhere: investment registration with MISA, then a commercial registration. MISA has a service centre on Prince Sultan Street in Jeddah.",
    },
    {
      q: "Do I need a separate commercial registration for Jeddah?",
      a: "No. One registration covers the whole Kingdom. Each address in Jeddah needs a municipal licence.",
    },
    {
      q: "Do I have to join the Jeddah Chamber?",
      a: "Yes, every company joins its local chamber. The fee starts three years after registration.",
    },
    {
      q: "Can foreigners buy property in Jeddah?",
      a: "Yes, since January 2026, inside approved zones. Check the location on the official Saudi Properties portal before you commit.",
    },
    {
      q: "Is KAEC better than Jeddah for my company?",
      a: "It can be for a factory or a logistics hub, because companies licensed in the special zone pay 5% income tax for 20 years. The licence covers work inside the zone and comes with a minimum investment.",
    },
  ],
  sources: [
    misaGuide,
    crLaw,
    chambersLaw,
    jeddahChamber,
    mofaVerify,
    municipalRegs,
    jeddahPort,
    jeddahLogistics,
    bahriZone,
    jeddahIndustry,
    ecza,
    kaecRules,
    propertyRegs,
    propertyGuide,
    saudipediaJeddah,
    haramainRail,
    makkahEntry,
    rhqGuideline,
    zatcaZones,
    dlaRhq,
  ],
  authorities: ["misa", "balady"],
  related: ["company-setup-saudi-arabia", "balady-licence-saudi-arabia", "business-bank-account-saudi-arabia"],
};

export const uae: Guide = {
  slug: "start-business-saudi-arabia-from-uae",
  title: "From the UAE to Saudi Arabia: opening with a UAE company",
  short: "From the UAE to Saudi Arabia",
  seo: {
    title: "UAE Company Expanding to Saudi Arabia (2026)",
    description:
      "When a UAE company counts as a Gulf investor and when it needs MISA, LLC or branch, what to do with UAE documents, tax, staff and free-zone companies.",
    primaryKeyword: "uae company expand to saudi arabia",
  },
  answer:
    "It depends on who owns the UAE company, not on where it is registered. If Gulf citizens own all of it, it is treated like a Saudi company and applies through the Ministry of Commerce. If anyone else owns even a small part, it is a foreign investor and registers with MISA first. That is the same for a free-zone company with owners from outside the Gulf. Both can open an LLC or a branch.",
  keyPoints: [
    "A UAE residence, a golden visa or a trade licence does not make you a Gulf investor.",
    "An apostille does not help: the UAE is not in the Apostille Convention. Papers go through the Saudi mission.",
    "A free-zone licence gives no right to trade in Saudi Arabia.",
    "You can serve Saudi clients from Dubai, within limits. Staff days in the Kingdom count.",
    "A visit visa is for meetings, not for work.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "route",
      title: "Which route applies to you",
      blocks: [
        {
          type: "table",
          caption: "Who owns the UAE company, and where it applies",
          head: ["Owners of the UAE company", "Route in Saudi Arabia"],
          rows: [
            ["Only Emiratis or other Gulf citizens", "Ministry of Commerce, treated like a Saudi company"],
            ["Any owner from outside the Gulf, even a minority", "MISA first, as a foreign investor"],
            ["Free-zone company with owners from outside the Gulf", "MISA first, as a foreign investor"],
            [
              "Free-zone company owned only by Gulf citizens",
              "Probably the Gulf route. We found no official text on free zones, so we confirm it first",
            ],
          ],
        },
        {
          type: "p",
          text: "An Indian or British founder in Dubai is therefore a foreign investor here, like one who applies from home. The conditions are those of the activity. Trading, for example, needs either a Saudi partner with 25% or the conditions for full ownership, both with a high minimum capital. See [foreign ownership](/guides/foreign-ownership-saudi-arabia) and the [route for Gulf investors](/saudi/gcc).",
        },
        {
          type: "p",
          text: "Tax follows the same line. The share of Gulf citizens pays zakat, the share of everyone else pays 20% income tax. ZATCA looks through a Gulf parent to its owners.",
        },
      ],
    },
    {
      id: "papers",
      title: "Your UAE papers",
      blocks: [
        {
          type: "p",
          text: "Saudi Arabia has accepted apostilles since 2022, but only from countries that are in the convention. The UAE was not on the official list when we checked it on 24 December 2026. So UAE papers are certified in the UAE and then by the Saudi embassy or consulate.",
        },
        {
          type: "checklist",
          items: [
            { text: "Trade licence or commercial registration of the UAE company" },
            { text: "Financial statements for the last year" },
            { text: "The decision to open in Saudi Arabia, and who may sign" },
            { text: "Passports of the owners and the manager. For Gulf citizens, a copy of the ID" },
            { text: "A certified Arabic translation for the commercial registration. MISA itself asks for none" },
          ],
        },
        {
          type: "p",
          text: "More in our guide to [document attestation](/guides/document-attestation-saudi-arabia).",
        },
      ],
    },
    {
      id: "form",
      title: "LLC or branch",
      blocks: [
        {
          type: "table",
          caption: "The two forms, seen from the UAE",
          head: ["Point", "LLC", "Branch"],
          rows: [
            ["What it is", "A separate Saudi company", "The UAE company itself, in Saudi Arabia"],
            [
              "Who is liable",
              "The Saudi company. The UAE parent normally risks its share",
              "The UAE company, for everything",
            ],
            [
              "Accounts",
              "Its own, filed within six months of the year end",
              "Its own, audited, filed within six months of the year end",
            ],
            ["Suits", "A lasting business, partners, local clients", "A project, or an existing name and record"],
          ],
        },
        {
          type: "p",
          text: "For a single contract there is a third way: a temporary registration that ends with the project. Compare them in [LLC or branch](/guides/llc-vs-branch-saudi-arabia).",
        },
      ],
    },
    {
      id: "from-dubai",
      title: "Working for Saudi clients from Dubai",
      blocks: [
        {
          type: "p",
          text: "Saudi Arabia and the UAE have had a tax treaty since 2019. Under it, a UAE company becomes taxable in Saudi Arabia when it has one of these:",
        },
        {
          type: "list",
          items: [
            "an office, a branch or another fixed place here",
            "a building or installation project of more than six months",
            "staff who work here for more than 183 days in any 12 months, added up across connected projects",
          ],
        },
        {
          type: "p",
          text: "Since 2023 ZATCA counts only the days people are really in the Kingdom, DLA Piper reports. Work done from Dubai alone should not count.",
        },
        {
          type: "p",
          text: "Two taxes can still apply. The Saudi client may have to keep back withholding tax, and the treaty can lower it. And Saudi VAT can be due if your customers are not VAT-registered, with no minimum. See [company tax](/guides/corporate-tax-zakat-saudi-arabia) and [VAT](/guides/vat-registration-saudi-arabia).",
        },
        {
          type: "note",
          title: "Tax is not the only question",
          text: "Some activities need a Saudi licence whatever the tax position is, and public bodies have their own conditions. Tell us what you sell and to whom, and we check it.",
        },
      ],
    },
    {
      id: "staff",
      title: "Your team between Dubai and Jeddah",
      blocks: [
        {
          type: "list",
          items: [
            "Gulf citizens enter with their ID card and have equal rights to live and work here under the GCC agreement. They are not counted as foreign staff in Saudization. We found no official text on whether they need a work document, so ask first.",
            "Foreign residents of the UAE can apply online for a one-year visit visa with several entries, Gulf News reports. For meetings and contracts MISA describes a business visit visa. Check which one fits before you travel.",
            "To work here, foreign staff need a [Saudi work visa](/guides/work-visa-saudi-arabia) and permit through a Saudi employer. Without one, the fine is SAR 10,000 for each person.",
          ],
        },
      ],
    },
    {
      id: "government",
      title: "Selling to the Saudi government",
      blocks: [
        {
          type: "p",
          text: "Large groups with a regional headquarters in Dubai or elsewhere in the region can win Saudi government contracts only in limited cases. The rule names groups on an official list and does not apply to contracts up to SAR 1 million. A small UAE company without a regional headquarters is not the target, unless it sells as the agent, distributor or supplier of a listed group. See [regional headquarters](/guides/regional-headquarters-saudi-arabia).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can a UAE company open in Saudi Arabia?",
      a: "Yes, as a Saudi LLC or as a branch. The route depends on who owns the UAE company.",
    },
    {
      q: "Do UAE companies need a MISA licence?",
      a: "Not if they are owned entirely by Gulf citizens, who apply through the Ministry of Commerce. With any owner from outside the Gulf, the company registers with MISA first.",
    },
    {
      q: "Can my free-zone company do business in Saudi Arabia?",
      a: "It can own a Saudi LLC or open a branch. The free-zone licence itself gives no right to trade here.",
    },
    {
      q: "Is an apostille enough for UAE documents?",
      a: "No. The UAE is not in the Apostille Convention. The papers are certified in the UAE and then by the Saudi embassy or consulate.",
    },
    {
      q: "Can my Dubai staff work in Saudi Arabia on a visit visa?",
      a: "No. Visit visas cover meetings and contracts. Foreign staff who work here need a Saudi work visa and permit.",
    },
  ],
  sources: [
    misaFaq,
    gccAgreement,
    hcchStatus,
    mofaVerify,
    companiesLaw,
    uaeTreaty,
    eyUaeTreaty,
    dlaPresence,
    withholdingGuide,
    vatRegs,
    rhqContracting,
    rhqGuideline,
    samaGcc,
    gccVisa,
    labourFines,
    misaGuide,
    zakatGuideline,
    nitaqat2026,
    crRegsPress,
  ],
  authorities: ["misa", "zatca"],
  related: ["company-setup-jeddah", "foreign-ownership-saudi-arabia", "corporate-tax-zakat-saudi-arabia"],
};
