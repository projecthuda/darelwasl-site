import {
  absher,
  alRajhiMultinational,
  apostilleText,
  chambersLaw,
  companiesLaw,
  crLaw,
  hcchRegister,
  hcchSaudi,
  hcchStatus,
  hrsdContracts,
  hrsdNitaqat,
  hrsdNitaqatProgram,
  hrsdPermits,
  hrsdWages,
  investmentLaw,
  investmentRegs,
  mcCertificate,
  mcConfirmService,
  mcConfirmation,
  mcCrFaq,
  mcInForce,
  mcUbo,
  mcUboFines,
  misaFaq,
  misaGuide,
  misaLaws,
  mofaVerify,
  municipal24h,
  municipalOffices,
  municipalPenalties,
  municipalRegs,
  municipalRenewal,
  municipalService,
  municipalTable,
  samaAccounts,
  samaApostille,
  samaChecks,
  samaCrLaw,
  samaForeignOwned,
  samaNonResident,
  samaOwners,
  samaRemote,
  samaUnified,
  scbcService,
  socialInsuranceLaw,
  splAddress,
  tradeNamesLaw,
  zatcaEinvoicing,
  zatcaIncomeTax,
  zatcaSme,
  zatcaZakatReg,
} from "./guide-sources";
import type { Guide } from "./types";

/** Setting up, step by step: from the first decision to a company with a bank account. */
export const setupGuides: Guide[] = [
  {
    slug: "company-setup-saudi-arabia",
    title: "How to set up a company in Saudi Arabia as a foreigner",
    short: "Company setup in Saudi Arabia",
    seo: {
      title: "Company Setup in Saudi Arabia: A Guide for Foreigners",
      description:
        "Five steps from the first decision to a company that can trade: activity, certified papers, MISA registration, commercial registration, then tax, bank and staff.",
      primaryKeyword: "company setup in Saudi Arabia",
    },
    teaser: "The whole way, in five steps",
    answer:
      "You do it in five steps: decide what the company will do, get your papers certified, register with the Ministry of Investment (MISA), form the company, then open its tax, bank and staff accounts. Who owns the company decides whether you can skip one.",
    remember: { figure: "100%", text: "In most activities your company abroad can own all of the Saudi one." },
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "owner",
        title: "Which owner are you?",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "A company abroad",
                text: "You register with MISA. This is the usual way, and the five steps below describe it. More on [foreign investor setup](/saudi/foreign-investors).",
              },
              {
                name: "A Gulf citizen, or a company only Gulf citizens own",
                text: "You skip step 3 and register with the Ministry of Commerce, as a Saudi would. More on [GCC setup](/saudi/gcc).",
              },
              {
                name: "A founder of a technology or innovative startup",
                text: "You can register with MISA if an approved body, such as a Saudi university or incubator, gives you a support letter. More on [entrepreneur setup](/saudi/entrepreneur).",
              },
              {
                name: "A Premium Residency holder",
                text: "You register with MISA in your own name and need no company abroad.",
              },
            ],
          },
          {
            type: "p",
            text: "If you are none of these, we know of no published route for you. Most people in that position invest through a company they own at home. Write to us before you spend money. We also have pages for founders in [India](/guides/start-business-saudi-arabia-from-india), [Pakistan](/guides/start-business-saudi-arabia-from-pakistan) and [the UAE](/guides/start-business-saudi-arabia-from-uae).",
          },
        ],
      },
      {
        id: "activity",
        title: "Decide what the company will do",
        blocks: [
          {
            type: "p",
            text: "Write down what you will sell, who will buy it, and where the goods and the people come from. Three plain sentences are enough. They decide your activity codes, and the codes decide who may own the company, how much capital it needs and which other authority has to agree.",
          },
          {
            type: "p",
            text: "Trading, engineering, law and communications come with extra conditions. Read [who can own what](/guides/foreign-ownership-saudi-arabia) before you go further. This is also the moment to choose between [an LLC and a branch](/guides/llc-vs-branch-saudi-arabia).",
          },
        ],
        step: 1,
      },
      {
        id: "papers",
        title: "Get your papers certified",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "Your company’s registration, and its parent’s if that is in another country" },
              { text: "Its financial statements for last year" },
              { text: "A chart of the owners, up to real people, with the papers that prove it" },
              {
                text: "Passport copies of owners who live outside Saudi Arabia, and proof of where their money comes from",
              },
              { text: "Whatever your activity needs on top" },
            ],
          },
          { type: "p", text: "MISA wants the first two certified. The rest go in with the application." },
          {
            type: "p",
            text: "A paper from India, the UK or the US takes an apostille. A paper from the UAE or Egypt goes through the Saudi embassy. MISA’s own guide still says “Saudi Embassy” for everybody, so confirm with MISA first. Your country is in [document attestation](/guides/document-attestation-saudi-arabia).",
          },
        ],
        step: 2,
      },
      {
        id: "misa",
        title: "Register with the Ministry of Investment",
        blocks: [
          {
            type: "p",
            text: "You apply on the ministry’s website and sign its declarations. When it approves, it sends a notice with the fee. Pay within 15 working days, or the registration is void.",
          },
          {
            type: "p",
            text: "You receive a certificate in Arabic that lists your activities. People still call it the MISA licence. The details are in [MISA registration](/guides/misa-investment-registration).",
          },
        ],
        step: 3,
      },
      {
        id: "company",
        title: "Form the company",
        blocks: [
          {
            type: "p",
            text: "With the certificate you form the company online, on the government’s business platform. You need a name and the articles of association, the company’s rulebook. Read the part about the manager twice, because the bank will read it too.",
          },
          {
            type: "p",
            text: "The company goes into the commercial register and gets a number that starts with 7. From that moment it exists. The [commercial registration](/guides/commercial-registration-saudi-arabia) has no expiry date, but you confirm it once a year.",
          },
        ],
        step: 4,
      },
      {
        id: "open",
        title: "Open the doors",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Address",
                text: "Register the National Address first. Every other office asks for it.",
                logos: ["spl"],
              },
              {
                name: "Tax",
                text: "Finish the tax or zakat registration before the first financial year ends, or before you first pay somebody abroad if that is sooner. VAT comes on top once sales pass SAR 375,000 in twelve months, counting back or looking ahead.",
                logos: ["zatca"],
              },
              {
                name: "Premises",
                text: "An office, shop or workshop needs a [municipal licence](/guides/balady-licence-saudi-arabia). Licences for your activities are due within 90 days of the commercial registration.",
                logos: ["balady"],
              },
              {
                name: "Bank",
                text: "Ask two or three banks what they want to see. [What they ask](/guides/business-bank-account-saudi-arabia).",
              },
              {
                name: "Staff",
                text: "Contracts and work permits run on Qiwa, social insurance on GOSI.",
                logos: ["qiwa"],
              },
              { name: "Chamber of Commerce", text: "Every company joins its local chamber." },
            ],
          },
          {
            type: "p",
            text: "What each office does, and in which order, is in [the government portals](/guides/saudi-government-portals). We can do this part for you: [activation](/saudi/activation).",
          },
        ],
        step: 5,
      },
      {
        id: "mistakes",
        title: "Four mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Signing a lease before anyone has checked that your business is allowed at that address.",
              "Registering an activity that is wider than what you will do. It can bring conditions you do not need.",
              "Certifying the papers the wrong way for the country they come from.",
              "Starting work before the company is registered. Your company abroad and the people involved are then liable together.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a Saudi partner?",
        a: "Not for most activities. Some need one, such as communications, and for others a partner lowers the conditions. The page on foreign ownership has the list.",
      },
      {
        q: "Do I have to come to Saudi Arabia?",
        a: "Most of it can be prepared from abroad. Some steps may need you here in person, depending on your case.",
      },
      {
        q: "How much does it cost to set up a company in Saudi Arabia?",
        a: "It depends on the activity, the legal form and the government fees for your case, so we do not publish prices. After the first call you get the scope, the timeline and an estimate in writing.",
      },
    ],
    sources: [misaGuide, investmentLaw, misaFaq, scbcService, crLaw, companiesLaw, hcchStatus, zatcaZakatReg],
    related: ["foreign-ownership-saudi-arabia", "misa-investment-registration", "business-bank-account-saudi-arabia"],
  },
  {
    slug: "foreign-ownership-saudi-arabia",
    title: "Can a foreigner own 100% of a company in Saudi Arabia?",
    short: "100% foreign ownership",
    seo: {
      title: "100% Foreign Ownership in Saudi Arabia: What the Rules Say",
      description:
        "Yes, in most activities. Which ones need a Saudi partner, minimum capital or MISA approval under the 2025 Investment Law, and how to check your own.",
      primaryKeyword: "100% foreign ownership in Saudi Arabia",
    },
    teaser: "When you can own all of it, and when you cannot",
    answer:
      "Yes, in most activities. Some need a Saudi partner, a minimum capital or experience in other countries, and some are closed unless the Ministry of Investment (MISA) agrees. The activity you register decides it.",
    remember: {
      figure: "SAR 30 million",
      text: "The capital a trading company needs when foreigners own all of it. MISA’s guide sets a minimum only for the activities it lists.",
    },
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "conditions",
        title: "Where MISA asks for more",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Trading, all of it yours",
                text: "SAR 30 million in capital, a presence in at least three markets, and promises for the first five years.",
              },
              {
                name: "Trading with a Saudi partner",
                text: "The partner holds at least 25%. The capital is SAR 26,666,667.",
              },
              { name: "Communications", text: "A Saudi share of at least 40%, or 30% for supporting activities." },
              {
                name: "Engineering consulting",
                text: "To own all of it you need a presence in four countries and ten years’ experience.",
              },
              {
                name: "Other professions, with a Saudi partner",
                text: "The partner holds at least 25%, and both of you are licensed in the field. A partner who is not a professional can hold 30% at most.",
              },
              {
                name: "Law",
                text: "To own all of it: licences in at least four countries, ten years in practice, and a licensed Saudi professional who has practised for seven.",
              },
              { name: "Recruitment", text: "Detailed conditions, including past experience in the business." },
            ],
          },
          {
            type: "p",
            text: "These come from table 5.1.1 of MISA’s Investor Guide of November 2026. They change between editions, so check the current one before you plan around a number.",
          },
        ],
      },
      {
        id: "trading",
        title: "Is it really trading?",
        blocks: [
          {
            type: "p",
            text: "Take a company that makes water pumps abroad. If its Saudi company imports the pumps and sells them, that is trading. If it builds pumps here, that is industry. If it only repairs them, that is a service. MISA’s guide lists no minimum capital for the last two.",
          },
          {
            type: "p",
            text: "A trading company that is all yours also makes promises for five years. It trains 30% of its Saudi staff every year, meets the Saudization rates and brings Saudis into senior posts. It invests at least SAR 300 million, or SAR 200 million if it also makes 30% of what it sells here in the Kingdom, spends 5% of its sales on research here, or runs one centre for logistics and after-sales service. The SAR 30 million of capital counts towards that.",
          },
        ],
      },
      {
        id: "closed",
        title: "Closed and restricted activities",
        blocks: [
          {
            type: "p",
            text: "The law of 2025 replaced the old “negative list” with a new list of excluded activities. You need MISA’s approval to enter one of them. The list is supposed to appear in MISA’s guide, but no edition has it yet.",
          },
          {
            type: "p",
            text: "The lists you find online, with oil exploration, military equipment and Hajj services, are the old ones. Ask MISA how it treats your activity today before you plan around them.",
          },
        ],
      },
      {
        id: "check",
        title: "How to check your own activity",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Write down what the company will do",
                detail: "What you sell, to whom, and where it comes from. Leave out what you might do one day.",
              },
              {
                title: "Find the codes",
                detail:
                  "Every activity has a number from an international list called ISIC4, and each number has its own conditions.",
              },
              {
                title: "Ask who else has to agree",
                detail:
                  "A hospital or a school, for example, also needs the approval of its own regulator. See [licences by activity](/saudi/licences).",
              },
            ],
          },
          { type: "p", text: "Send us the three sentences and we do the rest of this list with you." },
        ],
      },
    ],
    faqs: [
      {
        q: "Can GCC nationals own 100% of a Saudi company?",
        a: "Yes. They count as local investors and register with the Ministry of Commerce, unless their Gulf company has foreign owners.",
      },
      {
        q: "Can I buy a share in an existing Saudi company?",
        a: "Yes, but bringing a foreign partner into a Saudi company needs MISA’s approval first.",
      },
      {
        q: "Does this also cover owning property?",
        a: "No. Property has its own law. MISA runs a separate registration for foreign companies that want to own property here without doing business.",
      },
    ],
    sources: [misaGuide, investmentLaw, investmentRegs, misaFaq],
    related: ["llc-vs-branch-saudi-arabia", "misa-investment-registration", "company-setup-saudi-arabia"],
  },
  {
    slug: "llc-vs-branch-saudi-arabia",
    title: "LLC or branch: which suits a foreign company in Saudi Arabia?",
    short: "LLC or branch",
    seo: {
      title: "LLC vs Branch in Saudi Arabia: Which Should You Choose?",
      description:
        "A Saudi LLC limits liability to its own capital; a branch makes the parent liable. Owners, capital, accounts and tax compared under the Companies Law.",
      primaryKeyword: "LLC vs branch in Saudi Arabia",
    },
    teaser: "Who pays when something goes wrong",
    answer:
      "An LLC is a Saudi company that your company abroad owns. A branch is your company abroad itself, working here. The biggest difference is who has to pay when something goes wrong.",
    remember: { figure: "1 owner", text: "is enough for a Saudi LLC. Older guides still ask for two partners." },
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "difference",
        title: "Who pays when something goes wrong",
        blocks: [
          {
            type: "bands",
            items: [
              {
                label: "LLC",
                figure: "You risk the capital",
                text: "The Saudi company answers for its own debts. You can lose what you put in, and normally no more.",
              },
              {
                label: "Branch",
                figure: "The company abroad pays",
                text: "If the branch cannot pay, your company at home has to.",
              },
            ],
          },
        ],
      },
      {
        id: "choose",
        title: "Which one fits you",
        blocks: [
          {
            type: "p",
            text: "Choose the LLC if the business here is meant to last, if you want a partner now or later, or if trouble here must not reach the company at home.",
          },
          {
            type: "p",
            text: "Choose the branch if your company has already signed a contract here and will carry it out itself, under its own name and with its own record.",
          },
          {
            type: "p",
            text: "For a single contract with a government body there is a third way, a temporary registration that ends with the contract. Ask us if that is your case.",
          },
        ],
      },
      {
        id: "compare",
        title: "Side by side",
        blocks: [
          {
            type: "table",
            caption: "LLC and branch compared",
            head: ["", "LLC", "Branch"],
            rows: [
              ["Owners", "One or more, with no maximum", "Your company abroad, and nobody else"],
              [
                "Minimum capital",
                "None in the Companies Law. MISA sets one for some activities",
                "MISA sets one for some activities",
              ],
              ["Registration", "MISA, then the commercial register", "The same"],
              ["Accounts", "Filed within six months of the year end", "The same, with an auditor’s report"],
              [
                "Tax on a foreign owner",
                "20% on the profit, then 5% on the dividend",
                "20% on the profit, then 5% on what goes to the head office",
              ],
            ],
          },
          {
            type: "p",
            text: "Saudi and Gulf owners of an LLC pay zakat on their share instead. See [company tax and zakat](/guides/corporate-tax-zakat-saudi-arabia).",
          },
        ],
      },
      {
        id: "old",
        title: "What older guides get wrong",
        blocks: [
          {
            type: "p",
            text: "Older guides say an LLC needs two partners, or can have 50 at most. The Companies Law in force since January 2023 has neither rule. One owner is enough, and that owner can appoint a manager from outside.",
          },
          {
            type: "note",
            title: "Register before you start work",
            text: "If a foreign company starts work here before it is registered, the company and the people involved are liable together. That is article 240 of the Companies Law.",
          },
        ],
      },
      {
        id: "others",
        title: "Other forms you may hear about",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Simplified joint-stock company",
                text: "One shareholder is enough and there is no minimum capital. It suits a company that expects investors.",
              },
              {
                name: "Joint-stock company",
                text: "Tradable shares, a board of at least three people and issued capital of at least SAR 500,000.",
              },
              {
                name: "[Regional headquarters](/guides/regional-headquarters-saudi-arabia)",
                text: "For groups that run several countries from here. It may not make the group’s sales.",
              },
              {
                name: "Scientific and technical office",
                text: "Supports your Saudi agent or distributor. It may not trade or sign contracts.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does the manager of an LLC have to live in Saudi Arabia?",
        a: "That is not clear. Law firms disagree, and we found no official text that settles it. The bank is stricter: somebody who runs the account has to be Saudi or hold an iqama. So decide early who that will be.",
      },
      {
        q: "Does an LLC need minimum capital?",
        a: "The Companies Law sets none. MISA sets one for some activities, such as trading.",
      },
    ],
    sources: [companiesLaw, misaGuide, zatcaIncomeTax, misaFaq],
    related: ["foreign-ownership-saudi-arabia", "corporate-tax-zakat-saudi-arabia", "company-setup-saudi-arabia"],
  },
  {
    slug: "document-attestation-saudi-arabia",
    title: "Document attestation for a Saudi company: apostille or embassy?",
    short: "Document attestation",
    seo: {
      title: "Document Attestation for Saudi Arabia: Apostille or Embassy",
      description:
        "Saudi Arabia has accepted apostilles since December 2022. Which countries still need Saudi embassy legalisation, and the documents MISA asks for.",
      primaryKeyword: "document attestation for Saudi Arabia",
    },
    teaser: "Which stamp your country’s papers need",
    answer:
      "It depends on the country that issued the paper. India, Pakistan, the UK and the US are in the Apostille Convention, so your own government certifies it with one apostille. Papers from the UAE, Egypt or Qatar still go through the Saudi embassy.",
    remember: {
      figure: "December 2022",
      text: "The Apostille Convention has applied to Saudi Arabia since the 7th of that month. Many guides still send everybody to the embassy, and MISA’s own is one of them.",
    },
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "which",
        title: "Which one is yours?",
        blocks: [
          {
            type: "bands",
            items: [
              {
                label: "Apostille",
                figure: "One certificate from your own government",
                text: "India, Pakistan, China, Bahrain, Oman, Türkiye, the UK, the US and Canada, for example.",
              },
              {
                label: "Embassy",
                figure: "Certified at home, then by the Saudi embassy",
                text: "The UAE, Kuwait, Qatar, Egypt, Jordan, Lebanon and Iraq, for example.",
              },
            ],
          },
          {
            type: "p",
            text: "More countries join every year. Bangladesh did in March 2025 and Viet Nam in September 2026. Look yours up in the [official list](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41).",
          },
          {
            type: "note",
            title: "MISA’s guide still says “Saudi Embassy”",
            text: "Its edition of November 2026 asks everybody for embassy certification and does not mention apostilles. Under the Convention an apostille is all that can be asked for, and Saudi banks were told to accept it in 2023. We ask MISA what it wants for your file before you post any originals.",
          },
        ],
      },
      {
        id: "papers",
        title: "What has to be certified",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "The company’s commercial registration, and its parent’s if that is in another country" },
              { text: "Its financial statements for last year" },
              {
                text: "For a later change of owners, the partners’ resolution. For a company here, the Chamber of Commerce certifies it",
              },
            ],
          },
          {
            type: "p",
            text: "That is all MISA lists for a foreign company. The papers that show who owns it, such as passports and articles, go in with the application. People with Premium Residency do not need the company papers at all.",
          },
        ],
      },
      {
        id: "apostille",
        title: "How to get an apostille",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Get a current copy",
                detail:
                  "A recent extract from your company register, or accounts signed the way your country requires.",
              },
              {
                title: "See a notary, if it is a private paper",
                detail:
                  "A board resolution or a power of attorney is private. The notary signs it, and the apostille goes on the notary’s certificate.",
              },
              {
                title: "Go to the authority for apostilles",
                detail:
                  "It has to be in the country that issued the paper. In India and Pakistan it is the foreign ministry, and some papers need another stamp first. See [from India](/guides/start-business-saudi-arabia-from-india) and [from Pakistan](/guides/start-business-saudi-arabia-from-pakistan).",
              },
            ],
          },
        ],
      },
      {
        id: "embassy",
        title: "How it works through the embassy",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Have it certified at home",
                detail: "Usually by a notary and then by the foreign ministry. The steps differ by country.",
              },
              {
                title: "Take it to the Saudi embassy or consulate",
                detail: "The one in the country that issued the paper.",
              },
            ],
          },
        ],
      },
      {
        id: "arabic",
        title: "Do you need a translation?",
        blocks: [
          {
            type: "p",
            text: "MISA says that papers sent to it need none. Other offices may ask for Arabic, and so does MISA itself when you register to own property. Translate when somebody asks for it. We can arrange [attestation and translation](/saudi/attestation-translation) on their own too.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get an apostille on a Saudi document?",
        a: "From the Saudi Ministry of Foreign Affairs, through its website. It also has a desk at the Jeddah Chamber of Commerce. Since May 2026 every Saudi apostille can be checked in the ministry’s online register.",
      },
      {
        q: "Are UAE documents accepted with an apostille?",
        a: "No. The UAE is not in the Convention, so its papers are certified there and then by the Saudi embassy or consulate.",
      },
    ],
    sources: [hcchStatus, hcchSaudi, apostilleText, hcchRegister, mofaVerify, samaApostille, misaGuide],
    related: ["misa-investment-registration", "start-business-saudi-arabia-from-uae", "company-setup-saudi-arabia"],
  },
  {
    slug: "misa-investment-registration",
    title: "MISA investment registration: what replaced the MISA licence",
    short: "MISA investment registration",
    seo: {
      title: "MISA Licence in Saudi Arabia: Investment Registration 2026",
      description:
        "There is no MISA licence any more: since 2025 foreign investors register with MISA. Who registers, the documents, activities and the annual update.",
      primaryKeyword: "MISA licence",
    },
    teaser: "The first registration, once called a licence",
    answer:
      "There is no MISA licence any more. Since 2025 a foreign investor registers with the Ministry of Investment and receives a certificate. You need it before the company can be formed, and you update it every year.",
    remember: {
      figure: "15 working days",
      text: "That is how long you have to pay the fee once MISA has approved you. After that the registration is void.",
    },
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "who",
        title: "Who has to register",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "A foreign company", text: "Yes. This is the usual case." },
              {
                name: "A Premium Residency holder",
                text: "Yes, in your own name and without the papers of a company abroad.",
              },
              {
                name: "A startup founder",
                text: "Yes, with a support letter from an approved body. See [entrepreneur setup](/saudi/entrepreneur).",
              },
              {
                name: "A Gulf citizen, or a company only Gulf citizens own",
                text: "No. You register with the Ministry of Commerce. See [GCC setup](/saudi/gcc).",
              },
              { name: "A Gulf company with a foreign owner", text: "Yes." },
            ],
          },
          {
            type: "p",
            text: "If you live abroad and are none of these, you are not on MISA’s list, and we have found no official route for you. The usual answer is to invest through a company you own.",
          },
        ],
      },
      {
        id: "papers",
        title: "What a foreign company hands in",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "Its commercial registration, and its parent’s if that is in another country, both certified" },
              { text: "Its financial statements for last year, certified" },
              {
                text: "A chart of the owners up to real people, with their company papers, passport copies and proof of where the money comes from",
              },
              { text: "An ID copy of any Gulf shareholder who is not on Absher" },
              { text: "Whatever the activity needs, such as a partner’s licence" },
            ],
          },
          {
            type: "p",
            text: "The chart is new. Since November 2026 everybody who applies has to show who owns the company in the end. For the certification, see [apostille or embassy](/guides/document-attestation-saudi-arabia).",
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
                title: "Choose the activities",
                detail:
                  "One registration can cover several, even in different sectors. Professional work such as engineering or law needs one of its own. See [who can own what](/guides/foreign-ownership-saudi-arabia).",
              },
              {
                title: "Apply on MISA’s website",
                detail: "You upload the papers and sign the declarations. MISA can ask for more.",
              },
              {
                title: "Pay the fee",
                detail:
                  "MISA sets it when it approves you. Watch your inbox: you have 15 working days from the notice.",
              },
              {
                title: "Check the certificate",
                detail:
                  "It comes in Arabic. Have somebody who reads Arabic check the activities, the owner’s name and the shares.",
              },
              {
                title: "Form the company",
                detail:
                  "The certificate opens the next step, the [commercial registration](/guides/commercial-registration-saudi-arabia).",
              },
            ],
          },
        ],
      },
      {
        id: "keep",
        title: "Keeping it valid",
        blocks: [
          {
            type: "list",
            items: [
              "Update it on MISA’s website once a year. Pay the fee within 15 working days of the notice, or the registration is void.",
              "If you miss the update itself, you can reactivate it within three years. After that you start again.",
              "Tell MISA first about a new partner, new shares, more capital or another activity. Then change the commercial registration by the date MISA gives you, or MISA can undo the change.",
              "Tell MISA within ten working days when the company moves, or when another person takes over its MISA account.",
            ],
          },
          {
            type: "p",
            text: "Investing without a registration counts as a serious violation. So does changing who owns a restricted activity without approval. MISA can warn you, fine you or cancel the registration.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "I already have a MISA licence. Do I have to change it?",
        a: "MISA says no. New requirements, such as the chart of owners, reach you at your next yearly update.",
      },
      {
        q: "Is there a minimum capital?",
        a: "Only for the activities MISA lists, such as trading. Some regulators and the joint-stock company have minimums of their own.",
      },
      {
        q: "Do the papers have to be in Arabic?",
        a: "MISA’s own FAQ says documents sent to it need no translation. Other offices may ask for one later.",
      },
    ],
    sources: [misaGuide, investmentLaw, investmentRegs, misaLaws, misaFaq, scbcService],
    related: [
      "foreign-ownership-saudi-arabia",
      "document-attestation-saudi-arabia",
      "commercial-registration-saudi-arabia",
    ],
  },
  {
    slug: "commercial-registration-saudi-arabia",
    title: "Commercial registration (CR) in Saudi Arabia under the 2025 law",
    short: "Commercial registration (CR)",
    seo: {
      title: "Commercial Registration in Saudi Arabia: The 2025 CR Law",
      description:
        "Under the 2025 law a Saudi CR no longer expires. How annual confirmation works, what happens if you miss it, the unified 7 number and trade names.",
      primaryKeyword: "commercial registration in Saudi Arabia",
    },
    teaser: "The entry that makes your company exist",
    answer:
      "The commercial registration, or CR, is the entry that makes your company exist. Since April 2025 it has no expiry date, so there is nothing to renew. You confirm the company’s data once a year. If you forget, the registration is suspended.",
    remember: {
      figure: "90 days",
      text: "If you are that late with the yearly confirmation, a 14-day notice follows. Then the CR is suspended, with every licence under it.",
    },
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "changed",
        title: "What changed in April 2025",
        blocks: [
          {
            type: "table",
            caption: "The commercial register before and after the new law",
            head: ["", "Before", "Now"],
            rows: [
              ["Expiry", "A fixed term, then a renewal", "None. You confirm the data every year"],
              [
                "Branches in other cities",
                "A separate registration for each",
                "One registration for the whole Kingdom",
              ],
              ["Number", "A different one for each registration", "One number, starting with 7"],
              ["Location", "A city on every registration", "Your National Address"],
            ],
          },
          {
            type: "p",
            text: "The certificate is now a single page with a QR code. Banks and government offices accept it.",
          },
        ],
      },
      {
        id: "confirm",
        title: "The yearly confirmation",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "On the anniversary",
                text: "You confirm the data online. With foreign owners you also need a MISA registration that runs for at least 30 more days, so update that one first.",
              },
              {
                name: "90 days late",
                text: "You get 14 days’ notice. Then the CR is suspended, and so are the licences under it. The bank freezes the account.",
              },
              {
                name: "One year suspended",
                text: "Until then you can lift the suspension: file the confirmation, pay the fee and pay the fine. Afterwards you lose that right, and the ministry can have the company dissolved.",
              },
            ],
          },
          {
            type: "p",
            text: "We keep this date for the companies we look after, as part of [PRO and GRO services](/saudi/pro-services).",
          },
        ],
      },
      {
        id: "after",
        title: "Your first duties",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "Open a bank account for the company" },
              { text: "Get the licences for your activities within 90 days, unless the authority gives you longer" },
              {
                text: "Keep a list of the people who own 25% or more, directly or through other companies, and confirm it every year",
              },
              { text: "Report any change to the registered data within 15 days" },
            ],
          },
          {
            type: "p",
            text: "If nobody owns 25%, the list names the people who control the company. The first time you forget it you get a warning and 30 days. After that there is a fine.",
          },
        ],
      },
      {
        id: "name",
        title: "Choosing the name",
        blocks: [
          {
            type: "p",
            text: "Arabic words, foreign words, letters and numbers are all allowed. The name may not resemble one that is already taken, even in another line of business. You can reserve it before you register.",
          },
          {
            type: "p",
            text: "The name in the register does not protect your brand. For that you need a [trademark](/guides/trademark-registration-saudi-arabia).",
          },
        ],
      },
      {
        id: "branches",
        title: "If you still have branch registrations",
        blocks: [
          {
            type: "p",
            text: "The old separate registrations for branches have to be sorted out by April 2030. You can turn one into a main registration, move it into a new company, or cancel it and move its business to the main one. Any that are left then are struck off.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a separate CR for each city?",
        a: "No. One covers all your activities across Saudi Arabia. Each address still needs its own municipal licence.",
      },
      {
        q: "What is the unified number?",
        a: "It is the CR number, which starts with 7. Banks and government offices identify the company by it.",
      },
      {
        q: "Who counts as a beneficial owner?",
        a: "A person with 25% or more of the capital, directly or through other companies. If there is none, whoever controls the company. If nobody does, the manager, a board member or the chairman.",
      },
    ],
    sources: [
      crLaw,
      tradeNamesLaw,
      companiesLaw,
      mcInForce,
      mcConfirmation,
      mcConfirmService,
      mcCrFaq,
      mcCertificate,
      mcUbo,
      mcUboFines,
      samaUnified,
    ],
    related: [
      "misa-investment-registration",
      "business-bank-account-saudi-arabia",
      "company-renewal-calendar-saudi-arabia",
    ],
  },
  {
    slug: "balady-licence-saudi-arabia",
    title: "The Balady licence: the municipal licence for your premises",
    short: "Balady licence",
    seo: {
      title: "Balady Licence in Saudi Arabia: How to Get One",
      description:
        "Who needs a Balady municipal licence, what the premises must have, how to apply, how long it lasts, and what happens when it expires or is missing.",
      primaryKeyword: "balady license saudi arabia",
    },
    teaser: "Check the building before you sign the lease",
    answer:
      "It is the city’s permission to run your business at one address. Every office, shop, workshop or warehouse needs its own. It depends on the building’s papers as much as on yours, so check the building before you sign the lease.",
    remember: {
      figure: "SAR 10,000 to 50,000",
      text: "The fine for opening without one. The place stays shut until you have it.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "lease",
        title: "Before you sign the lease",
        blocks: [
          { type: "p", text: "Ask the landlord:" },
          {
            type: "checklist",
            items: [
              { text: "Can I see the building’s licence or occupancy certificate?" },
              { text: "Will you register the lease on Ejar?" },
              { text: "Is the office at least 18 square metres?" },
            ],
          },
          {
            type: "p",
            text: "Then ask the municipality whether your kind of business is allowed on that street. If one of the answers is no, you would pay rent for a place you cannot open. We can check it with you before you sign.",
          },
        ],
      },
      {
        id: "steps",
        title: "From empty rooms to an open door",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Get the preliminary approval",
                detail:
                  "It lasts up to 90 days and can be extended. You may fit out the place, but not trade. Get it before you spend money on the interior.",
              },
              {
                title: "Fit out, with the safety equipment",
                detail: "Keep the invoice for the equipment. The application may ask for it.",
              },
              {
                title: "Apply on Balady",
                detail: "If the municipality has remarks, you have 15 working days to answer them.",
              },
              {
                title: "Put up the sign and the QR code",
                detail: "The sign has to match the licence, and the code has to be visible.",
              },
            ],
          },
        ],
      },
      {
        id: "papers",
        title: "What the application asks for",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "A commercial registration that covers the activity" },
              { text: "The lease on Ejar, a title deed or an investment contract" },
              { text: "The National Address and the size of the premises" },
              { text: "The building’s licence or occupancy certificate" },
              { text: "Civil Defence approval, which comes through the same application" },
              { text: "The approval of your sector’s regulator, if it has one" },
              { text: "A photo of the outside with your sign" },
            ],
          },
          { type: "p", text: "Unpaid municipal fines stop the application, so clear those first." },
        ],
      },
      {
        id: "small",
        title: "Small offices and working from home",
        blocks: [
          {
            type: "p",
            text: "An ordinary office needs 18 square metres. In a business incubator approved by the small-business authority, a closed office of 7 square metres is enough. If somebody sells you a “virtual office”, ask to see the licence that covers your company at that address.",
          },
          {
            type: "p",
            text: "We found no official rule that frees online shops or home businesses from the licence. An online shop also has to be authenticated on the Saudi Business Center’s platform.",
          },
        ],
      },
      {
        id: "term",
        title: "How long it lasts",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Term",
                text: "One to five years, as you choose. One year for health-related and hazardous activities and for service centres. If another regulator licenses you, the term follows that licence.",
              },
              { name: "Renewal", text: "From 90 days before it runs out." },
              {
                name: "If it runs out",
                text: "A warning first, with 14 days to put it right. After that you risk a fine and closure. After 90 days it is cancelled and you apply again. Fees run until then.",
              },
              { name: "If you move", text: "The conditions are checked again." },
              {
                name: "If you sell",
                text: "The buyer has to meet all the conditions, and cannot change the activity at the same time.",
              },
              { name: "Open after midnight", text: "Trading between midnight and 5 am needs a separate permit." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get a Balady licence without an office?",
        a: "The application asks for a location and a lease, deed or contract. The smallest official option we found is the 7 square metre office in an approved incubator.",
      },
      {
        q: "Can I object to a fine?",
        a: "Yes, to the municipal committee within 60 days. After that you can go to the administrative court.",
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
    related: ["company-setup-jeddah", "commercial-registration-saudi-arabia", "company-renewal-calendar-saudi-arabia"],
  },
  {
    slug: "business-bank-account-saudi-arabia",
    title: "How to open a business bank account in Saudi Arabia",
    short: "Business bank account",
    seo: {
      title: "Business Bank Account in Saudi Arabia: How To",
      description:
        "What Saudi banks ask a foreign-owned company for, whether the manager needs an iqama first, what can be done from abroad, and why applications stall.",
      primaryKeyword: "open business bank account saudi arabia",
    },
    teaser: "What the bank asks, and who has to sign",
    answer:
      "You open it once the company has its commercial registration. The bank wants to know who owns the company in the end and where the money comes from. The manager may start with a passport, but somebody who lives here has to be able to sign.",
    remember: {
      figure: "90 days",
      text: "after the account opens, two things are due: money in it, and the iqama of a manager who started with a passport.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "bank-questions",
        title: "Four questions to prepare for",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Which people own the company in the end?",
                detail:
                  "The bank looks for everyone with 25% or more, or whoever controls it. Bring one page that shows each owner up to real people, with a paper for each line.",
              },
              { title: "Where does the money come from?", detail: "Bring papers that show it." },
              {
                title: "How much will pass through the account?",
                detail: "Give a plain figure for the first year, and say what the account is for.",
              },
              {
                title: "Who signs, and do they live here?",
                detail:
                  "Whoever runs the account has to be Saudi or hold a valid iqama. If your manager stays abroad, name a second person from the start.",
              },
            ],
          },
          {
            type: "p",
            text: "The bank checks your answers against registers and sanctions lists. If it cannot finish that, it is not allowed to open the account.",
          },
        ],
      },
      {
        id: "papers",
        title: "What to put in the file",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "MISA registration, if there are foreign owners" },
              { text: "Commercial registration" },
              { text: "Articles of association, with every annex" },
              { text: "IDs of the manager and of everyone who signs, and the paper that lets them sign" },
              { text: "National Address, and the tax number if you have it" },
            ],
          },
          {
            type: "p",
            text: "The central bank stopped asking for the parent company’s papers in May 2023, but a bank may still want them, so have them ready. A branch always needs them, [certified](/guides/document-attestation-saudi-arabia).",
          },
        ],
      },
      {
        id: "articles",
        title: "One sentence to put in the articles",
        blocks: [
          {
            type: "sample",
            label: "Example of wording",
            text: "The company is managed by ==[full name, as in the passport]==. The manager signs for the company and ==may open and operate its bank accounts==, in person or remotely.",
          },
          {
            type: "p",
            text: "With these words a bank may open the account while the manager is still abroad. No bank has to offer it, so ask yours, and ask if this wording is enough. Without them the manager comes in person, or signs a power of attorney that names bank accounts. Changing the articles later is a new filing.",
          },
        ],
      },
      {
        id: "order",
        title: "How to go about it",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Ask two or three banks for their list",
                detail:
                  "Tell them your activity, the owners’ nationalities and whether the manager has an iqama. All banks follow the central bank, and each adds its own rules.",
              },
              { title: "Apply with one complete file", detail: "At the branch, or online if the bank offers it." },
              {
                title: "If something is missing, ask for it in writing",
                detail: "The rules oblige the bank to put it in writing.",
              },
              { title: "Pay something in", detail: "An account that stays empty for 90 days is closed." },
            ],
          },
        ],
      },
      {
        id: "stall",
        title: "Why it stalls",
        blocks: [
          {
            type: "p",
            text: "Banks do not publish their reasons. These follow from the rules, and we check them first:",
          },
          {
            type: "list",
            items: [
              "Nobody who can sign lives in Saudi Arabia.",
              "The articles do not name the manager, or say nothing about bank accounts.",
              "There are several companies between the Saudi one and its real owners, and a paper is missing.",
              "A foreign paper has no apostille or embassy certification.",
              "There is no National Address yet.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a minimum deposit?",
        a: "A bank may not make a deposit a condition for opening the account. It does have to close the account if nothing comes in within 90 days.",
      },
      {
        q: "Can I open the account without an iqama?",
        a: "The central bank lets the manager of a company with foreign owners start with a passport. The bank needs the iqama within 90 days, and may ask for it first.",
      },
      {
        q: "What happens if the commercial registration is suspended?",
        a: "The account is frozen at once. That is a good reason not to miss the yearly confirmation.",
      },
      {
        q: "Can a foreign company open an account without a Saudi company?",
        a: "Only with a contract or project here. Then it can have an account for as long as the project runs, with extra certified papers.",
      },
    ],
    sources: [
      samaAccounts,
      samaForeignOwned,
      samaRemote,
      samaNonResident,
      samaOwners,
      samaChecks,
      samaApostille,
      samaCrLaw,
      alRajhiMultinational,
    ],
    related: ["commercial-registration-saudi-arabia", "corporate-tax-zakat-saudi-arabia", "company-setup-saudi-arabia"],
  },
  {
    slug: "saudi-government-portals",
    title: "The Saudi government portals a new company uses",
    short: "Saudi government portals",
    seo: {
      title: "Saudi Government Portals for Companies: Qiwa, Muqeem, GOSI",
      description:
        "After the CR, a Saudi company registers on SPL, ZATCA, Qiwa, GOSI, Mudad, Absher Business or Muqeem and its Chamber. What each one does, in order.",
      primaryKeyword: "Saudi government portals",
    },
    teaser: "Nine websites, and when you need each one",
    answer:
      "There are nine that matter, and you do not need them all on the first day. Start with the address and tax. The ones for staff can wait until you hire, or until you or your manager need an iqama.",
    remember: {
      figure: "7",
      text: "Your company’s number starts with it. It is the company’s official number, and banks use it too.",
    },
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "first",
        title: "Straight after registration",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "National Address",
                text: "Your official address, with Saudi Post. The commercial registration shows it, and the other offices ask for it.",
                logos: ["spl"],
              },
              {
                name: "Tax and zakat",
                text: "The commercial registration creates a tax number. You finish the registration yourself. [VAT](/guides/vat-registration-saudi-arabia) follows when sales pass SAR 375,000 in twelve months, counting back or looking ahead.",
                logos: ["zatca"],
              },
              {
                name: "Chamber of Commerce",
                text: "Every company joins its local chamber. The yearly fee starts after three years. The chamber certifies letters that other offices ask for.",
              },
              {
                name: "Premises",
                text: "The [municipal licence](/guides/balady-licence-saudi-arabia) for your office, shop or workshop.",
                logos: ["balady"],
              },
            ],
          },
        ],
      },
      {
        id: "staff",
        title: "When you hire",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Contracts and permits",
                text: "You make every employment contract on [Qiwa](/guides/qiwa-saudi-arabia), and it counts once the employee accepts it. Work permits, transfers and your Saudization band are there too. A company with foreign owners opens its file with the MISA and commercial registrations.",
                logos: ["qiwa"],
              },
              {
                name: "Social insurance: GOSI",
                text: "[Register](/guides/gosi-registration-saudi-arabia) within 10 days of your first hire. It covers foreign staff too, for accidents at work.",
              },
              {
                name: "Wages: Mudad",
                text: "You upload proof that salaries were paid, within 30 days. It needs a bank account for the company and one for each employee.",
              },
              {
                name: "Residence permits",
                text: "Iqamas and exit and re-entry visas run on Absher Business and Muqeem. For those visas MISA sends owners to Absher and senior staff to Muqeem.",
                logos: ["absher-business", "muqeem"],
              },
            ],
          },
        ],
      },
      {
        id: "blocks",
        title: "How one late date stops the others",
        blocks: [
          {
            type: "list",
            items: [
              "One expired work permit stops new visas for the whole company.",
              "Wages that were not reported stop services on Qiwa.",
              "Without a GOSI certificate you cannot bid for a public tender, recruit from abroad or change the commercial registration.",
              "If the commercial registration is suspended, its licences are too, and the bank freezes the account.",
            ],
          },
          {
            type: "p",
            text: "Keep all the dates in [one calendar](/guides/company-renewal-calendar-saudi-arabia), and make sure two people can open each account. If the only person with the password leaves, you are locked out.",
          },
          {
            type: "p",
            text: "We can set the portals up with you, or run them for you: [activation](/saudi/activation) and [PRO and GRO services](/saudi/pro-services).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between Muqeem and Absher Business?",
        a: "Both belong to the Ministry of Interior. Absher Business is for companies and their owners. Muqeem handles residence permits for foreign staff.",
      },
      {
        q: "Do I need Qiwa if I have no staff yet?",
        a: "There is little to do there until you hire or your manager needs a work permit. After that every contract and work permit runs through it.",
      },
      {
        q: "Do I need special software for invoices?",
        a: "Once you are registered for VAT, yes. Invoices have to come from software that meets the tax authority’s rules.",
      },
    ],
    sources: [
      splAddress,
      samaUnified,
      zatcaZakatReg,
      zatcaSme,
      zatcaEinvoicing,
      socialInsuranceLaw,
      hrsdPermits,
      hrsdContracts,
      hrsdNitaqat,
      hrsdNitaqatProgram,
      hrsdWages,
      absher,
      chambersLaw,
      misaGuide,
    ],
    related: ["qiwa-saudi-arabia", "company-renewal-calendar-saudi-arabia", "balady-licence-saudi-arabia"],
  },
];
