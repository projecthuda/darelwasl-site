import {
  bahriZone,
  chambersLaw,
  companiesLaw,
  concealmentRegs,
  crLaw,
  crRegsPress,
  deaIndia,
  dlaPresence,
  dlaRhq,
  ecza,
  eyUaeTreaty,
  fbrTreatyText,
  gccAgreement,
  gccTrademarkLaw,
  gccTrademarkRegs,
  gccVisa,
  gmTitle,
  haramainRail,
  hcchIndia,
  hcchPakistan,
  hcchPakistanObjections,
  hcchStatus,
  indiaApostille,
  indiaTreatyText,
  jeddahChamber,
  jeddahIndustry,
  jeddahLogistics,
  jeddahPort,
  kaecRules,
  labourFines,
  labourLaw,
  makkahEntry,
  mcConcealment,
  mcConcealment2025,
  misaFaq,
  misaGuide,
  mofaPakistan,
  mofaPakistanCommercial,
  mofaVerify,
  municipalRegs,
  nitaqat2026,
  pakCompaniesAct,
  prAmendment,
  prEntrepreneur,
  prFaq,
  prInvestor,
  prLaw,
  prProperty,
  prTalent,
  prWorkPermit,
  propertyGuide,
  propertyLaw,
  propertyLawDate,
  propertyRegs,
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
  samaGcc,
  saudiNameRules,
  saudipediaJeddah,
  sbpPress,
  tradeNamesLaw,
  trademarkGoods,
  uaeTreaty,
  vatRegs,
  visaPlatform,
  visitingInvestor,
  wipoMadridSaudi,
  wipoParis,
  withholdingGuide,
  zakatGuideline,
  zatcaIndia,
  zatcaPakistan,
  zatcaZones,
} from "./guide-sources";
import type { Guide } from "./types";

/** For one situation: the city, the country you come from, your own residence, a brand, a regional headquarters. */
export const situationGuides: Guide[] = [
  {
    slug: "company-setup-jeddah",
    title: "Setting up a company in Jeddah: what is local and what is not",
    short: "Company setup in Jeddah",
    seo: {
      title: "Company Setup in Jeddah: A Guide for 2026",
      description:
        "How to open a company in Jeddah: what follows national rules, what you do here in the city, the port and industrial areas, KAEC, property and Makkah.",
      primaryKeyword: "company setup in jeddah",
    },
    teaser: "What you do in the city itself",
    answer:
      "You register a Jeddah company under the same national rules as anywhere in Saudi Arabia. The local part is the address: a licence for your premises, the Jeddah Chamber and the offices you visit. Once registered, the company can work in every Saudi city.",
    remember: { figure: "47%", text: "of the country’s containers came through Jeddah Islamic Port in 2025." },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "local",
        title: "What you do in the city",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "MISA service centre",
                text: "On Prince Sultan Street. For the investment registration and for fingerprints of investors and managers.",
              },
              {
                name: "Jeddah Chamber",
                text: "Every company joins. It certifies letters and signatures, and it mediates. The yearly fee starts after three years.",
              },
              { name: "Foreign Ministry desk", text: "At the Chamber. It certifies foreign documents." },
              {
                name: "Municipality",
                text: "The licence for your premises and your sign, on Balady. Civil Defence approval comes with it.",
                logos: ["balady"],
              },
            ],
          },
          {
            type: "p",
            text: "Everything else is the same as in Riyadh or Dammam, so start with [the five steps](/guides/company-setup-saudi-arabia). If you already have a company in another city, you do not register again. You add a [municipal licence](/guides/balady-licence-saudi-arabia) for the place in Jeddah.",
          },
        ],
      },
      {
        id: "why",
        title: "What the city is good for",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Trade and logistics",
                text: "Half of the logistics centres at Saudi ports are here, 17 of 34. In the bonded zone at the port you can store goods and send them on without paying customs duty or VAT first.",
              },
              {
                name: "Industry",
                text: "Four industrial cities with more than 3,000 factories, and a food cluster that opened in 2024. See [industrial licences](/saudi/licences/industrial).",
              },
              {
                name: "Visitors",
                text: "Jeddah is 89 kilometres from Makkah and the main airport for the Grand Mosque. The Haramain train goes to Makkah and Madinah.",
              },
            ],
          },
        ],
      },
      {
        id: "kaec",
        title: "The 5% tax you may have read about",
        blocks: [
          {
            type: "p",
            text: "It belongs to a special zone at King Abdullah Economic City (KAEC), on the coast north of Jeddah. A company in the city pays the normal tax.",
          },
          {
            type: "table",
            caption: "Jeddah, or the special zone at KAEC",
            head: ["", "Company in Jeddah", "Company licensed in the zone"],
            rows: [
              ["Income tax", "20% on the foreign share", "5% for 20 years on qualifying work"],
              ["Where it may work", "The whole Kingdom", "Inside the zone"],
              [
                "Minimum investment",
                "Depends on the activity",
                "SAR 1.5 to 2 million over five years, for industry, logistics and construction",
              ],
              ["Saudi staff", "The normal targets", "None for five years, then 15% until year ten"],
            ],
          },
          {
            type: "p",
            text: "The zone suits a factory or a distribution centre. It does not suit a consultancy whose clients are in town. An address at KAEC alone does not bring the 5%, because the company has to be licensed in the zone.",
          },
        ],
      },
      {
        id: "property",
        title: "Renting and buying",
        blocks: [
          {
            type: "p",
            text: "A registered lease is enough for the municipal licence, so you do not have to buy. If you want to, foreigners can own property in approved zones since January 2026, and Jeddah has some. A Saudi company with foreign shareholders can also own its premises or staff housing outside those zones, if MISA agrees.",
          },
        ],
      },
      {
        id: "makkah",
        title: "Working in Makkah and Madinah",
        blocks: [
          {
            type: "p",
            text: "Non-Muslims may not enter Makkah, so plan for Muslim staff for any work there. We found no rule against having customers in Makkah if the owners are not Muslim, but check your case first. A company with foreign shareholders cannot normally own business property in either city. Ask us before you rent there.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I put a regional headquarters in Jeddah?",
        a: "The rules say it has to be “in the Kingdom”, and we found no official text that says Riyadh. The law firm DLA Piper writes that the programme favours Riyadh, so confirm it with MISA first.",
      },
      { q: "Do I need a separate commercial registration for Jeddah?", a: "No. One covers the whole Kingdom." },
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
    related: ["company-setup-saudi-arabia", "balady-licence-saudi-arabia", "business-bank-account-saudi-arabia"],
  },
  {
    slug: "start-business-saudi-arabia-from-uae",
    title: "From the UAE to Saudi Arabia: opening with a UAE company",
    short: "From the UAE to Saudi Arabia",
    seo: {
      title: "UAE Company Expanding to Saudi Arabia (2026)",
      description:
        "When a UAE company counts as a Gulf investor and when it needs MISA, LLC or branch, what to do with UAE documents, tax, staff and free-zone companies.",
      primaryKeyword: "uae company expand to saudi arabia",
    },
    teaser: "It depends on who owns the UAE company",
    answer:
      "It depends on who owns the UAE company. If Gulf citizens own all of it, it is treated like a Saudi company. If anybody else owns even a small part, it is a foreign investor and registers with MISA first. A residence visa or golden visa does not change that.",
    remember: {
      figure: "183 days",
      text: "If your staff work here longer than this in any 12 months, your UAE company can owe Saudi tax.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "owner",
        title: "Which side are you on?",
        blocks: [
          {
            type: "bands",
            items: [
              {
                label: "Only Gulf citizens",
                figure: "Ministry of Commerce",
                text: "You register like a Saudi company would. More on [GCC setup](/saudi/gcc).",
              },
              {
                label: "Any other owner, even a small one",
                figure: "MISA first",
                text: "You are a foreign investor, and the [conditions for your activity](/guides/foreign-ownership-saudi-arabia) apply.",
              },
            ],
          },
          {
            type: "p",
            text: "An Indian or British founder in Dubai is on the second side, just as if they applied from home. So is a free-zone company with owners from outside the Gulf. For a free-zone company that only Gulf citizens own, we found no official text, so we confirm it before you file.",
          },
        ],
      },
      {
        id: "papers",
        title: "Your UAE papers",
        blocks: [
          {
            type: "p",
            text: "An apostille does not work, because the UAE is not in the Apostille Convention. Your papers are certified in the UAE and then by the Saudi embassy or consulate.",
          },
          {
            type: "checklist",
            items: [
              { text: "Trade licence or commercial registration" },
              { text: "Financial statements for last year" },
              { text: "The decision to open in Saudi Arabia, and who may sign" },
              { text: "Passports of the owners and the manager, or IDs for Gulf citizens" },
              { text: "A certified Arabic translation for the commercial registration. MISA itself asks for none" },
            ],
          },
        ],
      },
      {
        id: "form",
        title: "LLC, branch or neither",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "LLC",
                text: "A separate Saudi company. Your UAE company normally risks only its share. It suits a lasting business with local clients or partners.",
              },
              {
                name: "Branch",
                text: "Your UAE company itself. It is liable for everything, and the accounts are audited. It suits a project, or a name and a record you want to use.",
              },
              {
                name: "Temporary registration",
                text: "For one government or semi-government contract. It ends with the contract.",
              },
            ],
          },
          { type: "p", text: "More in [LLC or branch](/guides/llc-vs-branch-saudi-arabia)." },
        ],
      },
      {
        id: "dubai",
        title: "Serving Saudi clients from Dubai",
        blocks: [
          {
            type: "p",
            text: "You can, within limits. Under the tax treaty of 2019 your company becomes taxable here if it has an office here, a building project of more than six months, or staff who work here for more than 183 days in any 12 months. Connected projects are added together. Only days spent in the Kingdom count, DLA Piper reports.",
          },
          {
            type: "p",
            text: "Two taxes can apply even without that. The Saudi client may have to keep back [withholding tax](/guides/corporate-tax-zakat-saudi-arabia). If your customers are not registered for VAT, Saudi [VAT](/guides/vat-registration-saudi-arabia) can be due from the first sale.",
          },
          {
            type: "p",
            text: "Some work needs a Saudi licence whatever the tax position is. Tell us what you sell and to whom, and we check it.",
          },
        ],
      },
      {
        id: "staff",
        title: "Your people",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Gulf citizens",
                text: "They enter with their ID card and have equal rights to live and work here. In Saudization they do not count as foreign staff. We found no official text on whether they need a work document, so ask first.",
              },
              {
                name: "Foreign residents of the UAE",
                text: "For meetings and contracts they need a visit visa. Gulf News reports a one-year visa with several entries that they can request online.",
              },
              {
                name: "Foreign staff who work here",
                text: "They need a [Saudi work visa](/guides/work-visa-saudi-arabia) through a Saudi employer. Without one the fine is SAR 10,000 a person.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can my free-zone company do business in Saudi Arabia?",
        a: "Not on its free-zone licence. It can own a Saudi LLC or open a branch.",
      },
      {
        q: "Can I sell to the Saudi government without a regional headquarters here?",
        a: "Usually yes, if you are a small company. The rule is aimed at large groups on an official list and does not cover contracts up to SAR 1 million. It does reach you if you sell for such a group.",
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
    related: [
      "document-attestation-saudi-arabia",
      "foreign-ownership-saudi-arabia",
      "corporate-tax-zakat-saudi-arabia",
    ],
  },
  {
    slug: "start-business-saudi-arabia-from-india",
    title: "How to start a business in Saudi Arabia from India",
    short: "Starting from India",
    seo: {
      title: "How to Start a Business in Saudi Arabia from India (2026)",
      description:
        "Routes open to Indian founders and companies in Saudi Arabia, the MEA apostille, RBI rules on sending capital abroad, and the tax treaty. With sources.",
      primaryKeyword: "how to start a business in Saudi Arabia from India",
    },
    teaser: "Apostille, bank number and sending the capital",
    answer:
      "The usual way is through a company you own in India. The Indian foreign ministry certifies its papers, the company registers with the Saudi Ministry of Investment (MISA) and then owns the Saudi one, all of it in many activities. Your bank in India has to be ready before any money leaves.",
    remember: {
      figure: "No number, no transfer",
      text: "Your Indian bank may not send the capital until the Reserve Bank has issued a Unique Identification Number (UIN) for the Saudi company.",
    },
    reviewed: "2026-12-23",
    published: "2026-12-23",
    sections: [
      {
        id: "who",
        title: "Who can register",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "Your company in India", text: "The company registers with MISA and becomes the shareholder." },
              {
                name: "Your technology startup",
                text: "You register with a support letter from a body MISA accepts, such as a Saudi university or incubator. See [entrepreneur setup](/saudi/entrepreneur).",
              },
              {
                name: "You, with Premium Residency",
                text: "You register in your own name. See [Premium Residency](/guides/premium-residency-saudi-arabia).",
              },
            ],
          },
          {
            type: "p",
            text: "Some websites say that anybody can apply. MISA’s list does not include a person who lives in India and has none of these three.",
          },
          {
            type: "p",
            text: "If you trade as a sole proprietor, a private limited company is usually the better owner, because India treats a proprietor’s investment as the person’s own. But MISA wants last year’s accounts, which a new company does not have, so ask us before you form one. An LLP counts as a company in India, but MISA does not name it, so we ask MISA before you rely on one.",
          },
        ],
      },
      {
        id: "papers",
        title: "The papers from India",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "Certificate of incorporation" },
              { text: "Financial statements for last year" },
              { text: "Memorandum and articles, showing who owns the company" },
              { text: "A chart of the owners, up to real people" },
              { text: "Passport copies of owners with 25% or more, and proof of where their money comes from" },
              { text: "A board resolution for the Saudi company, naming who signs" },
            ],
          },
          {
            type: "p",
            text: "MISA lists the first two. The next three show who owns the company, which everybody has had to prove since November 2026. The board resolution is normal practice in India when a company invests abroad.",
          },
        ],
      },
      {
        id: "apostille",
        title: "Getting the apostille",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Get a first signature",
                detail:
                  "From a state authority or a chamber of commerce. The Ministry of External Affairs (MEA) checks that signature, not your document.",
              },
              {
                title: "Hand it to one of MEA’s agencies",
                detail:
                  "MEA takes nothing directly from the public. Send the original or a true copy, because photocopies are refused.",
              },
              {
                title: "Ask for the apostille",
                detail: "MEA also offers “normal attestation”, but that is for countries outside the Convention.",
              },
            ],
          },
          {
            type: "p",
            text: "MISA’s own guide still says “Saudi Embassy”. We ask what it wants for your file before you send originals. More in [document attestation](/guides/document-attestation-saudi-arabia).",
          },
        ],
      },
      {
        id: "money",
        title: "Sending the capital",
        blocks: [
          {
            type: "p",
            text: "Shares in an unlisted Saudi company count as Overseas Direct Investment, whatever your percentage. Most cases need no prior approval, but the order matters.",
          },
          {
            type: "steps",
            items: [
              { title: "Choose one bank", detail: "All Indian investors in the same Saudi company use the same one." },
              {
                title: "File Form FC and wait for the UIN",
                detail: "It is a record and not an approval, but no money may leave before it.",
              },
              {
                title: "Send the capital and prove the shares",
                detail:
                  "You have six months to give the bank the share certificate or its Saudi equivalent. If you cannot, the money has to be back in India within the same six months.",
              },
              {
                title: "Report every year",
                detail:
                  "A performance report by 31 December, and for a company also the return on foreign assets. Dividends have to reach India within 90 days.",
              },
            ],
          },
          {
            type: "rows",
            items: [
              {
                name: "Limit for a company",
                text: "400% of its net worth in total, on audited accounts not older than 18 months.",
              },
              {
                name: "Limit for a person",
                text: "USD 250,000 per financial year, for all purposes together. The money has to buy shares and cannot be a loan. If you control the Saudi company, which can start at 10% of the votes, it may not have a subsidiary.",
              },
            ],
          },
          {
            type: "p",
            text: "You need a no-objection certificate first if you have a bad loan account or are under investigation. The money may not go into gambling or into buying and selling property. Your chartered accountant confirms the Indian side, and we prepare the Saudi papers they ask for.",
          },
        ],
      },
      {
        id: "tax",
        title: "Tax between the two countries",
        blocks: [
          {
            type: "p",
            text: "A treaty has been in force since 2006. Saudi Arabia can tax a dividend at 5% at most, and India gives credit for tax you have paid here.",
          },
          {
            type: "p",
            text: "Contractors should watch the calendar. A building site that runs longer than 182 days makes your Indian company taxable here. So do your own staff, if together they work here for more than 182 days in any 12 months.",
          },
        ],
      },
      {
        id: "iqama",
        title: "If you already work in Saudi Arabia",
        blocks: [
          {
            type: "p",
            text: "You may not run your own business on a job iqama. Trading behind a Saudi friend’s name is called tasattur, and the penalties include prison, heavy fines and deportation.",
          },
          {
            type: "p",
            text: "There are two official ways to own a business yourself: Premium Residency, or the entrepreneur route with a letter from your employer that they do not object. Your company in India can also own a Saudi company, but that does not let you work for it on your job iqama.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can an Indian own 100% of a company in Saudi Arabia?",
        a: "Yes, in many activities. Some, such as trading, need a Saudi partner, a minimum capital or MISA’s approval.",
      },
      {
        q: "Can my company send the money under the Liberalised Remittance Scheme?",
        a: "No, that scheme is for individuals. A company uses Overseas Direct Investment through its bank.",
      },
      {
        q: "Is there an investment protection treaty?",
        a: "The one from 2006 ended in August 2019. A new one has been negotiated, but we found no date for it. The tax treaty is separate and still in force.",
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
    related: ["document-attestation-saudi-arabia", "foreign-ownership-saudi-arabia", "investor-visa-saudi-arabia"],
  },
  {
    slug: "start-business-saudi-arabia-from-pakistan",
    title: "How to start a business in Saudi Arabia from Pakistan",
    short: "Starting from Pakistan",
    seo: {
      title: "Start a Business in Saudi Arabia from Pakistan: 2026 Guide",
      description:
        "How a Pakistani founder or company can start a business in Saudi Arabia: the routes, SECP papers, the foreign ministry apostille and the tax treaty.",
      primaryKeyword: "how to start a business in Saudi Arabia from Pakistan",
    },
    teaser: "SECP papers, apostille and the State Bank",
    answer:
      "The usual way is through a company you own in Pakistan. It registers with the Saudi Ministry of Investment (MISA) and then owns the Saudi company. Talk to your bank first, because the State Bank’s rules decide how the capital may leave Pakistan.",
    remember: {
      figure: "Ask your bank first",
      text: "Which State Bank category your investment falls under can decide which company should be the shareholder.",
    },
    reviewed: "2026-12-23",
    published: "2026-12-23",
    sections: [
      {
        id: "who",
        title: "Who can register",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "Your company in Pakistan", text: "The company registers with MISA and owns the Saudi company." },
              {
                name: "You, with Premium Residency",
                text: "You register in your own name. See [Premium Residency](/guides/premium-residency-saudi-arabia).",
              },
              {
                name: "Your technology startup",
                text: "You need a support letter from a body MISA accepts, such as a Saudi university or incubator. See [entrepreneur setup](/saudi/entrepreneur).",
              },
            ],
          },
          {
            type: "p",
            text: "We have found no official route for a person who lives in Pakistan and has none of these. If you are thinking of forming a company only for this, ask us first. MISA wants last year’s accounts, and a new company has none.",
          },
        ],
      },
      {
        id: "papers",
        title: "The papers from Pakistan",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "Certificate of incorporation, as a certified copy from SECP" },
              { text: "Memorandum and articles of association" },
              { text: "Your latest SECP returns, which show who owns and runs the company (Form A and Form 29)" },
              { text: "Audited accounts for last year" },
              { text: "A board resolution for the Saudi company, naming who signs" },
              { text: "Passport copies of owners with 25% or more, and proof of where their money comes from" },
            ],
          },
          {
            type: "p",
            text: "Correct any wrong filing at SECP before you order copies. The board resolution comes from Pakistan’s Companies Act. A special resolution of the shareholders may be needed too, so ask your lawyer there.",
          },
        ],
      },
      {
        id: "apostille",
        title: "Getting the apostille",
        blocks: [
          {
            type: "p",
            text: "The Ministry of Foreign Affairs issues it in Islamabad, Karachi, Lahore, Peshawar, Quetta and Gujrat. You register online first. Some papers need another stamp before the ministry signs:",
          },
          {
            type: "rows",
            items: [
              { name: "SECP documents", text: "The original, or a copy attested by SECP." },
              {
                name: "Audit report",
                text: "Countersigned by the Institute of Chartered Accountants (ICAP), or with the auditor’s affidavit.",
              },
              { name: "Power of attorney", text: "The owner, managing director or chief executive comes in person." },
              { name: "Commercial agreement", text: "Countersigned by the local chamber of commerce." },
              { name: "Degree", text: "Attested by the Higher Education Commission." },
            ],
          },
          {
            type: "p",
            text: "Pakistan has been in the Apostille Convention since March 2023, and Saudi Arabia did not object. MISA’s own guide still says “Saudi Embassy”, so we ask what it wants before you pay for either. More in [document attestation](/guides/document-attestation-saudi-arabia).",
          },
        ],
      },
      {
        id: "money",
        title: "Sending the capital",
        blocks: [
          {
            type: "p",
            text: "The State Bank sorts investments abroad into categories. Press reports describe one for exporters, one for start-ups that raise money abroad, one for other companies and one for individuals. They say a company that does not export usually needs the State Bank’s own approval, and that the category for individuals covers listed shares and employee shares. So do not assume that you can send savings to a private Saudi company.",
          },
          {
            type: "p",
            text: "We could not check the limits in the State Bank’s own text, so we do not quote any. Ask your bank:",
          },
          {
            type: "checklist",
            items: [
              { text: "Which category is this investment?" },
              { text: "Does it need the State Bank’s approval, or can you process it?" },
              { text: "What is our limit, and which accounts is it measured on?" },
              { text: "Which Saudi papers will you need, before and after the transfer?" },
            ],
          },
          { type: "p", text: "We prepare the Saudi papers the bank asks for." },
        ],
      },
      {
        id: "tax",
        title: "Tax between the two countries",
        blocks: [
          {
            type: "p",
            text: "A treaty has been in force since December 2006. Saudi Arabia can tax a dividend at 5% at most if a company owns the shares, and at 10% otherwise. A building project that runs longer than six months can make your company taxable here. So can services by your staff, whose days are added together.",
          },
        ],
      },
      {
        id: "iqama",
        title: "If you already live here on an iqama",
        blocks: [
          {
            type: "p",
            text: "Article 39 of the Labour Law says an employee may not work for their own account. Running a shop behind a Saudi’s name is called tasattur. Both sides are punished, with prison, heavy fines and closure of the business, and a foreigner is deported.",
          },
          {
            type: "p",
            text: "There are two official ways to own a business yourself: Premium Residency, or the entrepreneur route with a letter from your employer that they do not object. Your company in Pakistan can also own a Saudi company, but that does not let you work for it on your job iqama.",
          },
          { type: "p", text: "You can write to us in Urdu, English or Arabic." },
        ],
      },
    ],
    faqs: [
      {
        q: "Can a Pakistani own 100% of a company in Saudi Arabia?",
        a: "Yes, in many activities. Some, such as trading, need a Saudi partner, a minimum capital or MISA’s approval.",
      },
      {
        q: "Can I visit before I decide?",
        a: "Yes. MISA describes a business visit visa for meetings, conferences and contracts. Rules for each nationality change, so check the Saudi visa platform before you book.",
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
    related: ["document-attestation-saudi-arabia", "foreign-ownership-saudi-arabia", "investor-visa-saudi-arabia"],
  },
  {
    slug: "investor-visa-saudi-arabia",
    title: "Saudi investor visa and investor iqama: requirements and steps",
    short: "Investor visa and iqama",
    seo: {
      title: "Saudi Investor Visa and Iqama: Requirements (2026)",
      description:
        "The visit visa and the investor iqama are two different things. What each lets you do, what you need, why the company comes first, and how family joins you.",
      primaryKeyword: "investor visa Saudi Arabia requirements",
    },
    teaser: "To visit, or to live here",
    answer:
      "People mean two different things by “investor visa”. A business visit visa lets you come, meet and sign. An investor iqama lets you live here, and for that your company has to exist first, with you named as its owner.",
    remember: {
      figure: "The company comes first",
      text: "The iqama asks for a valid MISA registration in your name and a valid commercial registration.",
    },
    reviewed: "2026-12-23",
    published: "2026-12-23",
    sections: [
      {
        id: "which",
        title: "Which one do you need?",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "To look around and sign",
                text: "A business visit visa. You need a passport and usually an invitation from a Saudi company.",
              },
              {
                name: "To live here and run your company",
                text: "An investor iqama. Your own company is your sponsor.",
              },
              {
                name: "To live here without a sponsor",
                text: "[Premium Residency](/guides/premium-residency-saudi-arabia). You have to meet the conditions of one of its types.",
              },
              {
                name: "To run a company that belongs to your firm abroad",
                text: "An iqama as general manager, described below.",
              },
            ],
          },
        ],
      },
      {
        id: "visit",
        title: "The business visit visa",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "A passport valid for at least six months, and a photo" },
              {
                text: "An invitation from a Saudi company, sent through the chamber of commerce, and a copy of its registration",
              },
              { text: "If nobody invites you, a document about your work" },
            ],
          },
          {
            type: "p",
            text: "You apply on the [Saudi visa platform](https://visa.mofa.gov.sa/). The invitation says how long you may stay and how often you can enter. You may not live or work here on it. We found no official word that it can be turned into an iqama, so do not plan on that.",
          },
        ],
      },
      {
        id: "iqama",
        title: "The investor iqama",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Register with MISA in your own name",
                detail:
                  "The certificate has to name you as owner. MISA does that for Premium Residency holders and for entrepreneurs with a support letter. See [MISA registration](/guides/misa-investment-registration).",
              },
              {
                title: "Form the company",
                detail: "You get the [commercial registration](/guides/commercial-registration-saudi-arabia).",
              },
              { title: "Open its files", detail: "Labour, passports and tax." },
              {
                title: "Enter on the right visa",
                detail:
                  "The application asks for a passport with the entry visa in it. MISA’s guide does not say which visa an owner needs, so ask before you travel.",
              },
              {
                title: "Have the medical and the insurance done",
                detail: "Both reach the passport office electronically before it issues the iqama.",
              },
            ],
          },
          {
            type: "p",
            text: "If a company abroad owns the Saudi company, the certificate names that company and not you. We found no official page that says who may hold the investor iqama then. Coming as general manager may fit better.",
          },
        ],
      },
      {
        id: "manager",
        title: "Coming as general manager",
        blocks: [
          {
            type: "p",
            text: "Your name has to be in the commercial registration, and the Ministry of Human Resources has to issue a work permit. MISA has a separate visa service for general managers, chief executives and chairmen.",
          },
          {
            type: "p",
            text: "Name the manager correctly when you form the company. Law firms report that since January 2026 Qiwa no longer lets an employee who is already here switch to “General Manager”.",
          },
        ],
      },
      {
        id: "family",
        title: "Bringing your family",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "Your iqama" },
              { text: "The marriage certificate and the children’s birth certificates" },
              { text: "Everybody’s passports" },
              { text: "Letters certified by the chamber of commerce" },
            ],
          },
          {
            type: "p",
            text: "The certificates come from your home country and probably need an [apostille or embassy certification](/guides/document-attestation-saudi-arabia), so order them early. MISA’s service covers your spouse and children. It does not list parents. Premium Residency covers dependent parents.",
          },
        ],
      },
      {
        id: "employed",
        title: "If you already work here",
        blocks: [
          {
            type: "p",
            text: "You may not run your own business on a job iqama. Doing it behind a Saudi’s name is called tasattur, and the penalties include prison, fines and deportation. The two official ways are the [entrepreneur route](/saudi/entrepreneur), with a letter from your employer that they do not object, and Premium Residency.",
          },
        ],
      },
      {
        id: "keep",
        title: "Keeping it, and leaving",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Every year",
                text: "Update MISA and confirm the commercial registration. If either lapses, your iqama can be held up.",
              },
              {
                name: "When you travel",
                text: "You need an exit and re-entry visa. Owners get it on Absher, senior staff on Muqeem.",
              },
              {
                name: "If you stay away too long",
                text: "The company can cancel the iqama 31 days after the visa has run out.",
              },
              {
                name: "If you leave for good and the company goes on",
                text: "Show that you have left the company and name somebody who can sign.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to live in Saudi Arabia to own a company there?",
        a: "We found no rule that an owner has to. For the manager, law firms disagree. Decide early who will sign here, because the bank needs somebody with an iqama or a Saudi ID.",
      },
      {
        q: "Does every shareholder get an investor iqama?",
        a: "No official source says so. Your name has to be on the MISA registration as owner.",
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
    related: ["premium-residency-saudi-arabia", "misa-investment-registration", "business-bank-account-saudi-arabia"],
  },
  {
    slug: "premium-residency-saudi-arabia",
    title: "Saudi Premium Residency: types, requirements and what it allows",
    short: "Premium Residency",
    seo: {
      title: "Saudi Premium Residency: Types and Requirements (2026)",
      description:
        "The seven Premium Residency types and the official conditions for investors, entrepreneurs and property owners. What holders may do, and what still applies.",
      primaryKeyword: "premium residency Saudi Arabia requirements",
    },
    teaser: "Seven types, and what each one asks for",
    answer:
      "Premium Residency lets you live here with your family and without a sponsor, and own a company in your own name. There are seven types. Investors, home owners and founders each have their own test, and the Premium Residency Center decides every application.",
    remember: {
      figure: "SAR 7 million",
      text: "An investor’s own share has to be worth this much. Guides that say 15 million are quoting one of the tracks for entrepreneurs.",
    },
    reviewed: "2026-12-23",
    published: "2026-12-23",
    sections: [
      {
        id: "types",
        title: "The seven types",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Investor",
                text: "Your own share is worth at least SAR 7 million and paid in, and ten employees count towards it. Permanent, if you keep both for the first two years.",
              },
              {
                name: "Entrepreneur",
                text: "An approved investor has put at least SAR 400,000 into your startup, and you hold 20% or more. Five years, renewable once if you still qualify and spent 30 months of them here. With a round of SAR 15 million, 10% and twenty new jobs in two years, it is permanent.",
              },
              {
                name: "Property owner",
                text: "A finished home worth at least SAR 4 million, without a mortgage. It lasts as long as you keep the home.",
              },
              {
                name: "Special talent",
                text: "Senior executives, health professionals, scientists and researchers with a contract at an approved employer and a minimum salary. Five years. Then it can become permanent, if you still qualify and spent 30 months of them here.",
              },
              {
                name: "Gifted",
                text: "Culture, arts and sport, with a listed award or approved criteria and a recommendation from the ministry. Five years, with the same rule as special talent.",
              },
              {
                name: "Limited duration",
                text: "You prove that you can support yourself and pay the Center’s fee. Renewable.",
              },
              { name: "Unlimited duration", text: "The same, and permanent." },
            ],
          },
          {
            type: "p",
            text: "Entrepreneurs also need MISA’s entrepreneur registration and the investor’s letter. The conditions are the Center’s own, as published in December 2026. Read them on [pr.gov.sa](https://pr.gov.sa/) before you act, because they can change.",
          },
        ],
      },
      {
        id: "compare",
        title: "Premium Residency or an investor iqama",
        blocks: [
          {
            type: "table",
            caption: "What each one lets you do",
            head: ["", "Premium Residency", "Investor iqama"],
            rows: [
              ["Sponsor", "None", "Your own company"],
              ["Travel", "No visa to leave and return", "Exit and re-entry visa"],
              ["Family", "Spouses, children under 25 and dependent parents", "Spouse and children"],
              [
                "A job elsewhere",
                "Yes, except jobs reserved for Saudis. Special talent holders have to stay with an approved employer",
                "No",
              ],
              [
                "Property",
                "Homes, offices and factories, but not in Makkah, Madinah or border areas",
                "The general rules for foreigners",
              ],
            ],
          },
          {
            type: "p",
            text: "KPMG and others report that since June 2026 a holder needs a work permit through Qiwa before taking a job. We found no official page on it, and nothing about holders who only run their own company. Ask before you rely on the old exemption.",
          },
        ],
      },
      {
        id: "company",
        title: "Opening a company as a holder",
        blocks: [
          {
            type: "p",
            text: "This is the clearest way for one foreigner to own a Saudi company in their own name. You still register with MISA, but you need no company abroad and none of its papers. The conditions for your activity still apply. After that you go on with the [commercial registration](/guides/commercial-registration-saudi-arabia), like everybody else.",
          },
          {
            type: "p",
            text: "We check which type fits you and prepare the company’s papers alongside it: [investor and premium residency](/saudi/investor-residency).",
          },
        ],
      },
      {
        id: "home",
        title: "Can I get it by buying a home?",
        blocks: [
          {
            type: "p",
            text: "Only if the home meets the Center’s conditions. A law of January 2026 lets foreigners buy in certain zones, but owning a home there does not make you a resident.",
          },
          {
            type: "checklist",
            items: [
              { text: "Worth at least SAR 4 million, by valuers accredited by Taqeem" },
              { text: "A finished home, not land. Off-plan can qualify with an approved developer" },
              { text: "No mortgage, now or later" },
            ],
          },
          {
            type: "p",
            text: "If you sell, you have 90 days to buy another one worth at least SAR 4 million. You also have to be here ten days in the first year and five in every later year.",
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
              { title: "Pick one type", detail: "You cannot hold two at once." },
              {
                title: "Collect the general papers",
                detail:
                  "You have to be 21 or older. You need a valid passport, proof of means, a clean criminal record and a medical report from the last six months.",
              },
              {
                title: "Add the proof for your type",
                detail:
                  "For an investor, that is the capital, the registrations and the social insurance (GOSI) certificate for the ten employees.",
              },
              { title: "Apply on the Center’s website", detail: "Yourself, or through a representative." },
              {
                title: "Pay within 30 days of approval",
                detail: "And show health insurance here, or the application is cancelled.",
              },
            ],
          },
          { type: "p", text: "Nobody outside the Center can promise you the result." },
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
              "Falling below the conditions of your type: the home, the jobs or, for an investor, the capital and the ten employees in the first two years.",
              "A gap in your health insurance.",
              "A deportation order, or a conviction for a crime that carries at least 60 days in prison or a fine of SAR 100,000.",
            ],
          },
          { type: "p", text: "You then have up to 60 days to settle your affairs, and the Center can extend that." },
        ],
      },
    ],
    faqs: [
      { q: "Does Premium Residency lead to citizenship?", a: "No. The Center says it does not." },
      {
        q: "I live here on a job iqama. Can I apply?",
        a: "Yes, if your residence is legal. You settle matters with your old employer and your old iqama first.",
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
    related: ["investor-visa-saudi-arabia", "misa-investment-registration", "foreign-ownership-saudi-arabia"],
  },
  {
    slug: "trademark-registration-saudi-arabia",
    title: "Trademark registration in Saudi Arabia: how to protect a name or logo",
    short: "Trademark registration",
    seo: {
      title: "Trademark Registration in Saudi Arabia: 2026 Guide",
      description:
        "How to register a trademark in Saudi Arabia with SAIP: who can file, what is refused, the 60-day opposition period, and the Madrid route open since 2026.",
      primaryKeyword: "trademark registration in Saudi Arabia",
    },
    teaser: "Your company registration does not protect your brand",
    answer:
      "Your commercial registration does not protect your brand. For that you register a trademark with the Saudi Authority for Intellectual Property (SAIP). You can do it before you have a Saudi company, and it protects you for ten years from the day you file.",
    remember: {
      figure: "60 days",
      text: "After SAIP publishes your mark, others have this long to oppose it. If nobody does and you pay the final fee, it is registered.",
    },
    reviewed: "2026-12-23",
    published: "2026-12-23",
    sections: [
      {
        id: "before",
        title: "Before you design the logo",
        blocks: [
          { type: "p", text: "Three kinds of names cause trouble, and founders like all three:" },
          {
            type: "list",
            items: [
              "“Saudi” in the name. It is kept for government bodies and a few large projects, in any language.",
              "A city or region as the main word, such as Riyadh. It may be part of the mark, but not the main part.",
              "A word that only describes what you sell.",
            ],
          },
          {
            type: "p",
            text: "SAIP also refuses marks that are close to an earlier one for similar goods, copies of famous marks, state emblems and flags, religious symbols, and anything against public order. Search its database before you print anything.",
          },
          {
            type: "p",
            text: "Check the other register too. The Ministry of Commerce refuses a company name that resembles somebody else’s trademark.",
          },
        ],
      },
      {
        id: "difference",
        title: "Company name and trademark",
        blocks: [
          {
            type: "table",
            caption: "What each registration does",
            head: ["", "Company or trade name", "Trademark"],
            rows: [
              ["Protects", "The name of the business", "The name or logo on what you sell"],
              ["Where", "Ministry of Commerce", "SAIP"],
              ["Covers", "The name, in any line of business", "The class of goods or services you choose"],
              ["Lasts", "As long as the name stays in the register", "Ten years, renewable"],
            ],
          },
        ],
      },
      {
        id: "papers",
        title: "What you need",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "A clear picture of the mark, exactly as you use it" },
              { text: "The goods or services, and their class" },
              { text: "For words in another language, a certified Arabic translation and how they are pronounced" },
              {
                text: "If you have no address here, a registered Saudi agent with a power of attorney, certified and in Arabic",
              },
              { text: "Consent, if the mark shows a person or somebody else’s logo" },
            ],
          },
          {
            type: "p",
            text: "Have you filed the same mark in another country in the last six months? Then bring that certificate, and you can keep the earlier date.",
          },
        ],
      },
      {
        id: "steps",
        title: "How it goes",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Choose the class",
                detail:
                  "Each application covers one class, so three classes are three applications. You cannot change it once the fee is paid.",
              },
              {
                title: "File on SAIP’s website",
                detail: "Your protection counts from this day once the mark is registered.",
              },
              {
                title: "Answer SAIP",
                detail: "If it asks for changes you have 90 days. If it refuses you have 60 days to object.",
              },
              {
                title: "Wait for the 60 days",
                detail:
                  "SAIP publishes the mark. If somebody opposes it, you have 60 days to reply. Without a reply your application is treated as abandoned.",
              },
              { title: "Pay the final fee", detail: "Within 30 days. Then the mark is yours." },
            ],
          },
        ],
      },
      {
        id: "madrid",
        title: "If you already have a mark abroad",
        blocks: [
          {
            type: "p",
            text: "Since 8 October 2026 Saudi Arabia is in the Madrid System. If your home country is a member too, you can ask for protection here through its trademark office, without a separate Saudi application. SAIP still checks it under Saudi law.",
          },
          {
            type: "p",
            text: "It works in the other direction too. A Saudi mark can be the base for other countries. In the Gulf every country except Kuwait has joined. There is no single registration for the whole Gulf.",
          },
        ],
      },
      {
        id: "keep",
        title: "Keeping it",
        blocks: [
          {
            type: "list",
            items: [
              "Renew it in the last year of the ten, or up to six months after.",
              "Use it. After five years without real use, somebody can ask a court to cancel it.",
              "If you sell or license it, put that in writing. Record a sale with SAIP.",
            ],
          },
          {
            type: "p",
            text: "Copying a registered mark is an offence. You can claim compensation and ask customs to stop the goods.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a Saudi company to register a trademark?",
        a: "No. Without an address here you use a registered Saudi agent, or the Madrid System if you already have a mark at home.",
      },
      {
        q: "Can somebody else register my brand here first?",
        a: "Yes, unless your mark is already well known. So file before you launch.",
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
    related: [
      "commercial-registration-saudi-arabia",
      "document-attestation-saudi-arabia",
      "company-setup-saudi-arabia",
    ],
  },
  {
    slug: "regional-headquarters-saudi-arabia",
    title: "Regional headquarters (RHQ) in Saudi Arabia: requirements and benefits",
    short: "Regional headquarters (RHQ)",
    seo: {
      title: "Regional Headquarters (RHQ) in Saudi Arabia: Requirements",
      description:
        "Who qualifies for an RHQ in Saudi Arabia, the activities and 15 staff it needs, the 30-year 0% tax package and the rule on government contracts.",
      primaryKeyword: "regional headquarters Saudi Arabia",
    },
    teaser: "For groups that run several countries from here",
    answer:
      "It is the office from which a large group runs its Middle East and North Africa business. The group needs companies in at least two countries besides Saudi Arabia and its home country. It can pay 0% income tax for 30 years, but the office may not make the group’s sales.",
    remember: {
      figure: "15 people",
      text: "Full-time, within a year. Three of them have to be executive directors or vice-presidents.",
    },
    reviewed: "2026-12-23",
    published: "2026-12-23",
    sections: [
      {
        id: "who",
        title: "Is it for you?",
        blocks: [
          {
            type: "p",
            text: "It is for a group that already works in several countries. If Saudi Arabia is your first step abroad, start with [an LLC or a branch](/guides/llc-vs-branch-saudi-arabia).",
          },
          {
            type: "checklist",
            items: [
              { text: "Companies or branches in at least two countries besides Saudi Arabia and your home country" },
              { text: "Registrations of two group companies from two different countries, certified" },
              { text: "The applicant’s own registration and its audited accounts for last year" },
              { text: "A Saudi company or branch that is separate from the group’s other ones here" },
            ],
          },
          { type: "p", text: "You register with MISA and update it every year." },
        ],
      },
      {
        id: "when",
        title: "What has to happen by when",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Within six months",
                text: "All the mandatory work has started. That includes strategy for the region, planning, budgets, coordination, market watching and reporting.",
              },
              {
                name: "Within one year",
                text: "At least three optional activities have started. You choose them from a list of 19 when you apply, such as HR, treasury, legal, IT or logistics.",
              },
              {
                name: "Within one year",
                text: "The 15 people are in place. Those on the mandatory work need experience from the group’s headquarters or another regional one.",
              },
            ],
          },
        ],
      },
      {
        id: "sales",
        title: "What it may not do",
        blocks: [
          {
            type: "p",
            text: "It may not sell to the market. It earns from its own services, such as management charged to the group’s companies, and it has to earn something from them.",
          },
          {
            type: "p",
            text: "So a group that also sells here usually opens a second company with its own [MISA registration](/guides/misa-investment-registration). Income from sales in the headquarters loses the 0% and is taxed as usual.",
          },
        ],
      },
      {
        id: "tax",
        title: "The 30 years at 0%",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "0% income tax",
                text: "On income from the licensed headquarters work, for 30 years, renewable.",
              },
              {
                name: "0% withholding tax",
                text: "On dividends, on payments to related companies, and on services the headquarters needs.",
              },
              { name: "20% as usual", text: "On any other income, with separate accounts." },
            ],
          },
          {
            type: "p",
            text: "VAT, transfer pricing and zakat follow the normal rules. To keep the 0%, the headquarters has to be real, and it reports on this to ZATCA every year:",
          },
          {
            type: "checklist",
            items: [
              { text: "Suitable premises, enough people and enough spending in the Kingdom" },
              { text: "Board meetings and decisions in the Kingdom" },
              { text: "At least one director who lives here" },
              { text: "Income from the licensed work, and no unlicensed work" },
            ],
          },
          {
            type: "p",
            text: "If one is missing, ZATCA gives you 90 days to correct it. After that there are fines, and it can suspend the 0%. We have not covered the 15% global minimum tax, so ask your tax adviser before you count on 0%.",
          },
        ],
      },
      {
        id: "contracts",
        title: "Do you need one for government contracts?",
        blocks: [
          {
            type: "p",
            text: "Only if your group is on a list that MISA keeps: foreign companies with a regional headquarters somewhere else in the region and none here. Their agents and distributors are covered too.",
          },
          {
            type: "p",
            text: "A listed company can still win work up to SAR 1 million, work outside the Kingdom, work only it can do, and emergencies. In a tender it can win if no other offer is acceptable, or if its offer is the best and at least 25% cheaper than the next. The government body can also ask for an exemption.",
          },
          {
            type: "p",
            text: "This comes from the text of January 2023. The Cabinet approved the rule again that December, and we could not read that text. One law firm says the list is not public, so ask MISA or the government body before you bid.",
          },
        ],
      },
      {
        id: "promises",
        title: "What to get in writing",
        blocks: [
          {
            type: "p",
            text: "Advisers often promise ten years without Saudization and unlimited visas. The official announcement only says “relaxed” requirements, and work permits for the spouses of executives. We found no official text with the bigger promises, so get them in writing before you count on them.",
          },
          {
            type: "p",
            text: "MISA also consulted on new rules in autumn 2025. We found no final version. Check before you apply.",
          },
        ],
      },
    ],
    faqs: [
      { q: "How many companies have a regional headquarters here?", a: "MISA reported more than 750 in August 2026." },
      {
        q: "Does it have to be in Riyadh?",
        a: "The rules say “in the Kingdom”, and we found no official text that names Riyadh. DLA Piper writes that the programme favours Riyadh, so confirm another city with MISA first.",
      },
    ],
    sources: [misaGuide, rhqGuideline, rhqTaxRules, rhqDisclosure, rhqContracting, rhqSpa, rhqMisaNews, rhqCms],
    related: ["llc-vs-branch-saudi-arabia", "corporate-tax-zakat-saudi-arabia", "misa-investment-registration"],
  },
];
