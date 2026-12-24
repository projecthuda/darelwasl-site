import type { ServicePage } from "./types";
import {
  apostilleText,
  chambersLaw,
  concealmentRegs,
  crLaw,
  crRegsPress,
  gccTrademarkLaw,
  gccTrademarkRegs,
  hcchRegister,
  hcchStatus,
  hrsdContracts,
  hrsdNitaqat,
  hrsdPermits,
  hrsdWages,
  mcConfirmation,
  misaFaq,
  misaGuide,
  mofaVerify,
  municipalRegs,
  nitaqat2026,
  prFaq,
  prInvestor,
  prProperty,
  saipAgents,
  saipTrademark,
  samaApostille,
  samaForeignOwned,
  saudiNameRules,
  socialInsuranceLaw,
  splAddress,
  tradeNamesLaw,
  visaPlatform,
  visitingInvestor,
  wipoMadridSaudi,
  wipoParis,
  zatcaSme,
  zatcaZakatReg,
} from "./guide-sources";

const attestation: ServicePage = {
  slug: "attestation-translation",
  name: "Attestation and translation",
  detail: "Certified papers, Arabic translation",
  title: "Document attestation and translation in Jeddah",
  lede: "We get your company and personal papers certified so that Saudi authorities accept them, and translated into Arabic where they ask for it. Before you pay for a single stamp, we tell you which papers your case needs and which route they take.",
  seo: {
    title: "Document Attestation & Translation in Jeddah",
    description:
      "Attestation, apostille, Saudi embassy legalisation and Arabic translation for company and personal documents in Jeddah, for company setup, visas and trademarks.",
  },
  kind: "Document attestation and translation",
  ask: "Hello Wasl Arabia, I need documents attested or translated.",
  parts: [
    {
      type: "pair",
      lists: [
        {
          title: "Company papers",
          items: [
            "Commercial registration, certificate of incorporation or registry extract",
            "Financial statements for the last financial year",
            "Articles of association",
            "Board and partners’ resolutions",
            "Powers of attorney",
          ],
        },
        {
          title: "Personal papers",
          items: [
            "Marriage certificate, when your spouse joins you",
            "Children’s birth certificates",
            "Degree and professional certificates, where a post or licence asks for them",
            "Powers of attorney signed outside the Kingdom",
          ],
        },
      ],
    },
    {
      type: "table",
      title: "Apostille or embassy?",
      lede: "It depends on the country that issued the paper, not on your nationality. On the wrong route the papers have to go back and start again.",
      caption: "How papers from these countries are certified for Saudi Arabia",
      head: ["Issued in", "Route", "Who signs it off"],
      rows: [
        ["United Kingdom, United States, Canada", "Apostille", "The apostille authority of that country"],
        ["India, Pakistan, China, Türkiye", "Apostille", "The apostille authority of that country"],
        ["Bahrain, Oman", "Apostille", "The apostille authority of that country"],
        ["United Arab Emirates, Kuwait, Qatar", "Embassy", "The foreign ministry there, then the Saudi mission"],
        ["Egypt, Jordan, Lebanon, Iraq", "Embassy", "The foreign ministry there, then the Saudi mission"],
      ],
      note: "Saudi Arabia joined the Apostille Convention in December 2022, and many guides online still say it has not. The full explanation, with the exceptions, is in [apostille or embassy](/guides/document-attestation-saudi-arabia). MISA’s own guide still says “Saudi Embassy”, so we confirm with MISA before you pay for an apostille.",
    },
    {
      type: "steps",
      title: "How we run it",
      note: "You send scans first. Originals move only once the list is settled.",
      items: [
        {
          title: "We read what you have",
          detail:
            "Send photos or scans on WhatsApp. We check dates, names and stamps, and tell you which papers are needed and which are not.",
        },
        {
          title: "You get the route in writing",
          detail:
            "For each paper: whether it needs a notary first, which authority certifies it, and whether it has to be translated.",
        },
        {
          title: "The papers are certified",
          detail:
            "The first steps happen in the country that issued the paper. We tell you exactly what to ask for there, and check a scan before anything is sent.",
        },
        {
          title: "Translation into Arabic",
          detail:
            "Names have to match your passport and your other papers letter by letter, so we check the Arabic against them.",
        },
        {
          title: "Used, or handed back",
          detail: "The finished set goes into your registration, visa or trademark file, or back to you.",
        },
      ],
    },
    {
      type: "lines",
      title: "When you need Arabic, and when you do not",
      lede: "Not every paper has to be translated. We ask the authority that will receive it before you pay for it.",
      items: [
        {
          title: "Investment registration with MISA",
          detail: "MISA’s own answers say documents submitted to it need no translation.",
        },
        {
          title: "Commercial registration",
          detail:
            "Foreign papers need a certified Arabic translation here, the newspaper Okaz reports from the regulations.",
        },
        {
          title: "Registering property for a foreign company",
          detail: "MISA asks for translated documents here.",
        },
        {
          title: "Trademarks",
          detail:
            "Foreign words in the mark need a certified translation, and so does the power of attorney for an agent. See [trademark registration](/saudi/trademark-registration).",
        },
        {
          title: "Everything else",
          detail: "Ministries, courts, banks and notaries set their own rules. We confirm each one for your case.",
        },
      ],
    },
    {
      type: "text",
      title: "Saudi papers going abroad",
      text: [
        "It works in the other direction too. If a bank, court or registry abroad asks for your Saudi commercial registration, articles or a power of attorney, the paper is certified here first.",
        "The Ministry of Foreign Affairs issues Saudi apostilles and has a desk at the Jeddah Chamber. Every apostille issued by Saudi Arabia can be checked online, so the office that receives your paper can confirm it is genuine.",
      ],
    },
    {
      type: "pair",
      lists: [
        {
          title: "What we need from you",
          open: true,
          items: [
            "A scan or clear photo of each document, front and back",
            "The country and authority that issued it",
            "What it is for: company setup, a visa, a bank, a trademark",
            "Copies of the passports of the people named in it",
          ],
        },
        {
          title: "What usually holds it up",
          items: [
            "A name spelled differently in two documents",
            "A registry extract that is too old to be accepted",
            "A private paper, such as a resolution, sent without a notary’s certificate",
            "UAE papers sent for an apostille, which the UAE does not issue",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can you attest documents while I am abroad?",
      a: "Yes. The first steps take place in the country that issued the document, so you or someone there has to start them. We tell you what to ask for, check the scans, and handle the Saudi side.",
    },
    {
      q: "Do I need a notary before the apostille?",
      a: "For private papers, usually yes. A board resolution or power of attorney is signed by people, not by a public office, so a notary certifies it first and the apostille goes on the notary’s certificate. A certificate issued by a public registry can normally go straight to the apostille.",
    },
    {
      q: "Do you send originals or copies?",
      a: "It depends on the authority. We tell you for each paper whether the original, a certified copy or a scan is enough, before anything leaves your hands.",
    },
    {
      q: "Can I use this service without setting up a company?",
      a: "Yes. We also arrange certification and translation for visas, family, banks and trademarks on their own.",
    },
  ],
  guides: [
    "document-attestation-saudi-arabia",
    "start-business-saudi-arabia-from-india",
    "start-business-saudi-arabia-from-pakistan",
  ],
  cta: {
    heading: "Send us a photo of the document.",
    body: "Tell us what it is for and which country issued it. We reply with the route it takes and whether it needs Arabic.",
  },
  reviewed: "2026-12-24",
  sources: [misaGuide, misaFaq, hcchStatus, apostilleText, hcchRegister, mofaVerify, samaApostille, crRegsPress],
};

const trademarks: ServicePage = {
  slug: "trademark-registration",
  name: "Trademark registration",
  detail: "Search, filing, deadlines, renewal",
  title: "Trademark registration in Jeddah",
  lede: "Your commercial registration records your company’s name. It does not protect your brand. We check your name or logo, choose the right classes with you, and take the application through the Saudi Authority for Intellectual Property (SAIP) to the certificate.",
  seo: {
    title: "Trademark Registration Services in Jeddah",
    description:
      "Register a name or logo in Saudi Arabia with help from our Jeddah team: search, classes, Arabic wording, SAIP filing, objections, deadlines and renewal.",
  },
  kind: "Trademark registration",
  ask: "Hello Wasl Arabia, I want to register a trademark in Saudi Arabia.",
  parts: [
    {
      type: "grid",
      title: "What we handle",
      items: [
        {
          title: "The check before you file",
          detail:
            "We look for the same or a similar mark in your classes, and for words SAIP does not accept. It is better to change a name now than after the signs are printed.",
        },
        {
          title: "Your classes",
          detail:
            "One application covers one class of goods or services, and the class cannot be changed once the fee is paid. We go through what you sell now and what you plan to add.",
        },
        {
          title: "The Arabic side",
          detail:
            "Foreign words need a certified translation and a note on how they are pronounced. We prepare both, and check how your name reads in Arabic.",
        },
        {
          title: "The application",
          detail: "We prepare the image, the list of goods or services and the papers, and follow the file at SAIP.",
        },
        {
          title: "Questions and objections",
          detail:
            "If SAIP asks for a change, refuses the mark, or someone opposes it, a deadline starts. We tell you what it means and what your options are.",
        },
        {
          title: "After the certificate",
          detail:
            "The renewal goes into your calendar, along with any change of owner or address that SAIP has to record.",
        },
      ],
    },
    {
      type: "table",
      title: "The deadlines we watch for you",
      lede: "A missed date can cost you the mark. These are the ones in the law and its regulations.",
      caption: "Trademark deadlines in Saudi Arabia",
      head: ["What happens", "The time limit"],
      rows: [
        ["You already filed abroad and want to keep that earlier date", "Six months from the first filing"],
        ["SAIP asks for changes", "90 days to answer"],
        ["SAIP refuses the mark", "60 days to object"],
        ["The mark is published", "60 days in which others can oppose it"],
        ["Someone opposes it", "60 days to reply, or the application counts as abandoned"],
        ["Nobody opposes it", "30 days to pay the final fee"],
        ["The ten years are ending", "Renew in the last year, or within six months after it ends"],
      ],
    },
    {
      type: "lines",
      title: "Three ways to file",
      items: [
        {
          title: "Your Saudi company files",
          detail:
            "The simplest case. The company owns the mark from the start. If the brand should belong to the parent company abroad, say so before you file, because moving it later is a separate step.",
        },
        {
          title: "You file from abroad",
          detail:
            "You do not need a Saudi company first. Without an address in the Kingdom, the application goes through an agent on SAIP’s register, who needs a power of attorney that is certified and translated.",
        },
        {
          title: "Through the Madrid System",
          detail:
            "Open since 8 October 2026. If you already have a mark in a member country, your home office can ask for protection in Saudi Arabia. SAIP still examines it under Saudi law.",
        },
      ],
    },
    {
      type: "pair",
      lists: [
        {
          title: "Names that run into trouble",
          items: [
            "Words that only describe what you sell",
            "Anything close to a mark already filed for similar goods",
            "“Saudi” in any language, which is kept for government bodies and a few large projects",
            "A city name as the main word. “Jeddah” can be part of a mark, but not its main element",
            "Religious symbols, flags and state emblems",
          ],
        },
        {
          title: "What we need from you",
          open: true,
          items: [
            "The name or logo exactly as you use it, as a clear image",
            "What you sell under it, now and soon",
            "Who should own it: you, the Saudi company or the parent",
            "Your commercial registration or passport",
            "The first filing certificate, if you filed in another country",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "When should I register my trademark?",
      a: "Before you print signs and packaging, and if you can before you fix the company name. The Ministry of Commerce refuses a trade name that resembles a mark registered or famous in the Kingdom, unless you own the mark.",
    },
    {
      q: "Do I register the name, the logo, or both?",
      a: "You can do either. Each application covers one mark, so a name and a logo filed separately are two applications. We go through which one matters more for your business.",
    },
    {
      q: "What if someone has already registered my brand here?",
      a: "Send us what you found. A mark that has gone five years in a row without serious use can be challenged in court, and copies of a well-known mark can be refused. These cases need a lawyer, and we tell you when yours does.",
    },
    {
      q: "Does a Saudi trademark cover the rest of the Gulf?",
      a: "No. The GCC countries share a trademark law, but each office registers marks for its own country. The Madrid System can cover several at once, except Kuwait, which is not a member.",
    },
  ],
  guides: ["trademark-registration-saudi-arabia", "commercial-registration-saudi-arabia"],
  cta: {
    heading: "Send us the name. We check it first.",
    body: "Tell us the name or logo and what you sell under it. We reply with what the search shows and what we need to file.",
  },
  reviewed: "2026-12-24",
  sources: [
    gccTrademarkLaw,
    gccTrademarkRegs,
    saipTrademark,
    saipAgents,
    saudiNameRules,
    wipoMadridSaudi,
    wipoParis,
    tradeNamesLaw,
  ],
};

const residency: ServicePage = {
  slug: "investor-residency",
  name: "Investor and premium residency",
  detail: "Investor iqama, Premium Residency, family",
  title: "Residency for business owners in Jeddah",
  lede: "There are two main ways to live in Saudi Arabia as a business owner: an investor iqama tied to your own company, or Premium Residency with no sponsor at all. We work out which one you can get, then prepare the papers for you and your family.",
  seo: {
    title: "Investor Iqama & Premium Residency in Jeddah",
    description:
      "Help with the investor iqama and Saudi Premium Residency from our Jeddah office: which one fits you, the conditions, the papers, your family and renewals.",
  },
  kind: "Residency services for investors",
  ask: "Hello Wasl Arabia, I’d like to know which residency fits me as a business owner.",
  parts: [
    {
      type: "table",
      title: "Which one fits you?",
      caption: "Investor iqama and Premium Residency compared",
      head: ["Point", "Investor iqama", "Premium Residency"],
      rows: [
        [
          "What it rests on",
          "A MISA registration that names you as owner, and a commercial registration",
          "Meeting the conditions of one of seven types",
        ],
        ["Your sponsor", "Your own company", "None"],
        ["Leaving and returning", "Exit and re-entry visa", "No visa needed"],
        ["Family", "Spouse and children", "Spouses, children under 25 and dependent parents"],
        ["If the company closes", "The iqama rests on it, so plan both together", "Depends on the type you hold"],
        [
          "Suits",
          "Owners who will run the company here",
          "Investors with a share of at least SAR 7 million and ten employees, owners of a home worth at least SAR 4 million, and others who meet a type",
        ],
      ],
      note: "MISA’s list lets a person register in their own name only with Premium Residency or as an entrepreneur with a support letter. If a foreign company owns your Saudi company, you would come as its general manager. All seven types and their conditions are in [Premium Residency](/guides/premium-residency-saudi-arabia). The iqama and the visit visa are in [investor visa and iqama](/guides/investor-visa-saudi-arabia).",
    },
    {
      type: "grid",
      title: "What we handle",
      items: [
        {
          title: "Checking what you qualify for",
          detail:
            "We compare your ownership, your investment and your plans with the published conditions, and tell you plainly if you do not meet them yet.",
        },
        {
          title: "The company behind it",
          detail:
            "An investor iqama needs both company registrations to be valid. We set the company up so that your name is where it has to be.",
        },
        {
          title: "The application file",
          detail:
            "Passport, medical report, insurance, company papers and proof of the investment, checked before they are submitted.",
        },
        {
          title: "Your family",
          detail:
            "Marriage and birth certificates usually need certifying at home first, so we start with those. See [attestation](/saudi/attestation-translation).",
        },
        {
          title: "Renewals and travel",
          detail: "Exit and re-entry visas, and renewals tracked together with your company’s registrations.",
        },
        {
          title: "Changes later",
          detail: "Selling your share, closing the company or moving from an iqama to Premium Residency.",
        },
      ],
    },
    {
      type: "steps",
      title: "How it goes",
      note: "The authorities decide each application. Nobody outside them can promise you the result, and we do not.",
      items: [
        {
          title: "Tell us your situation",
          detail: "Where you live now, who owns the company, and who would come with you.",
        },
        {
          title: "We name the option and its conditions",
          detail: "In writing, with the papers it needs and the ones that take longest to get.",
        },
        {
          title: "Company first, where it is needed",
          detail: "For an investor iqama, MISA registration and the commercial registration come before the visa.",
        },
        {
          title: "The application",
          detail:
            "We prepare the file. Premium Residency is applied for on the Center’s own portal, by you or by a representative you appoint.",
        },
        {
          title: "Living here",
          detail: "Family, renewals and travel, for as long as you want us to look after them.",
        },
      ],
    },
    {
      type: "pair",
      lists: [
        {
          title: "What people get wrong",
          items: [
            "Buying a flat and expecting residency. The home has to meet the Center’s conditions, and off-plan homes have their own",
            "Expecting every shareholder to get an investor iqama. The registration has to name you as owner",
            "Coming on a visit visa and planning to change it here. We found no official statement that you can",
            "Running a business on an ordinary work iqama. Working for your own account is banned, and doing it behind a Saudi’s name is commercial concealment, with prison and deportation among the penalties",
          ],
        },
        {
          title: "What we need from you",
          open: true,
          items: [
            "Your passport, and your iqama if you have one",
            "Who owns the company, or will own it",
            "What you have invested or plan to invest",
            "Your family members and their ages",
            "Any earlier Saudi visa or iqama, and how it ended",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Which is better, an investor iqama or Premium Residency?",
      a: "Premium Residency gives more freedom, but its conditions are higher. The investor iqama fits a registration that names you as owner and a company you plan to run here. Not everyone can register that way, so we check it before the company is formed.",
    },
    {
      q: "A foreign company owns my Saudi company. Can I get an investor iqama?",
      a: "Not automatically. The registration then names the company, not you. Many owners come as general manager instead, with the commercial registration showing their name. We settle this before the company is formed.",
    },
    {
      q: "Can I apply for Premium Residency while I work for someone else?",
      a: "Yes. If you already live in the Kingdom, your residence has to be legal, and matters with your current employer have to be settled before the change.",
    },
    {
      q: "Do Premium Residency holders still register with MISA?",
      a: "Yes, to do business as a foreign investor. MISA asks them for fewer documents, but the registration itself is still needed.",
    },
  ],
  guides: ["investor-visa-saudi-arabia", "premium-residency-saudi-arabia"],
  cta: {
    heading: "Tell us who would live here.",
    body: "Your nationality, your company and your family. We reply with the option that fits and what it asks for.",
  },
  reviewed: "2026-12-24",
  sources: [misaGuide, prFaq, prInvestor, prProperty, visitingInvestor, visaPlatform, concealmentRegs],
};

const activation: ServicePage = {
  slug: "activation",
  name: "Activation",
  detail: "Address, tax, labour file, bank",
  title: "Company activation in Jeddah",
  lede: "The commercial registration says your company exists. Activation is what lets it open a bank account, hire people, send invoices and get paid. We do the steps in the order that works, because many of them wait for another one.",
  seo: {
    title: "Company Activation in Jeddah After Your CR",
    description:
      "What a new company in Jeddah does after the commercial registration: National Address, ZATCA, Qiwa, GOSI, Chamber, bank and municipal licence, in order.",
  },
  kind: "Company activation",
  ask: "Hello Wasl Arabia, my company is registered and I need help with activation.",
  parts: [
    {
      type: "steps",
      title: "The steps, in order",
      note: "A company without staff or premises needs fewer of them. Your checklist lists only yours.",
      items: [
        {
          title: "National Address",
          detail:
            "Registered with Saudi Post (SPL). It is the only location on your commercial registration, and the ministries write to it.",
        },
        {
          title: "Tax file with ZATCA",
          detail:
            "The commercial registration creates a tax number. The company then completes its zakat and income tax registration, and registers for VAT when it has to.",
        },
        {
          title: "Bank account",
          detail:
            "Applied for with the commercial registration, the articles and the owners’ papers. Foreign owners are checked more closely, so we prepare the file before the first visit.",
        },
        {
          title: "Labour file on Qiwa",
          detail:
            "Opened with the commercial registration and, for foreign owners, the MISA registration. Work permits and contracts start here.",
        },
        {
          title: "Social insurance with GOSI",
          detail: "Everyone you employ is registered, whatever their nationality.",
        },
        {
          title: "Passport and visa platforms",
          detail: "Absher Business and Muqeem, for residence permits and travel visas of your staff.",
        },
        {
          title: "Chamber of Commerce",
          detail:
            "Every registered company subscribes to its local chamber, in your case the Jeddah Chamber. It also certifies letters that other offices ask for.",
        },
        {
          title: "Licence for your premises",
          detail:
            "An office, shop, restaurant, workshop or warehouse needs a municipal licence on Balady before it opens. Many activities add a licence of their own.",
        },
        {
          title: "Invoices and wages",
          detail: "Electronic invoicing if you are registered for VAT, and wage files on Mudad once you pay salaries.",
        },
      ],
    },
    {
      type: "table",
      title: "What waits for what",
      lede: "This is why the order matters. Start in the wrong place and the next office sends you back.",
      caption: "What each step needs before it can start",
      head: ["You want to", "First you need"],
      rows: [
        ["Hire someone from abroad", "The Qiwa file, and a place in the right Saudization range"],
        ["Get their residence permit", "A valid work permit and health insurance"],
        ["Pay salaries correctly", "A company bank account, the Qiwa file and GOSI"],
        ["Open a shop or restaurant", "Premises that fit the activity, then the municipal licence"],
        ["Send tax invoices", "VAT registration and an invoicing system that meets ZATCA’s rules"],
        ["Change the commercial registration later", "A certificate from GOSI that nothing is owed"],
      ],
    },
    {
      type: "table",
      title: "Dates that start with your registration",
      lede: "Some run from the day the company is registered, whether or not it is trading.",
      caption: "Deadlines in a new company’s first year",
      head: ["What", "By when"],
      rows: [
        ["Licences for the activities you registered", "Within 90 days, unless the licensing body gives longer"],
        ["Any change to the registered details", "Within 15 days of the change"],
        ["Registration for income tax or zakat", "Before the end of the first financial year"],
        ["GOSI registration", "Within 10 days of your first employee"],
        ["The first work permit for someone you bring in", "Within 90 days of their arrival"],
        ["The first annual confirmation of the commercial registration", "One year after registration"],
        ["MISA’s annual update, for foreign owners", "Every year"],
      ],
      note: "All the yearly dates are in [the renewal calendar](/guides/company-renewal-calendar-saudi-arabia).",
    },
    {
      type: "logos",
      title: "Where these steps are filed",
      ids: ["spl", "zatca", "qiwa", "muqeem", "absher-business", "balady"],
    },
    {
      type: "pair",
      lists: [
        {
          title: "What usually holds it up",
          items: [
            "An activity on the registration that does not match what the bank or landlord was told",
            "Portal access in the name of someone who has left or is abroad",
            "A lease signed before anyone checked whether the premises can be licensed",
            "Names of owners or managers spelled differently in two places",
            "No manager in the Kingdom who can approve requests on the portals",
          ],
        },
        {
          title: "What we need from you",
          open: true,
          items: [
            "Commercial registration and articles of association",
            "MISA registration, for foreign owners",
            "The manager’s ID or iqama, and access to Absher",
            "Your lease, or where you want to be",
            "How many people you plan to hire in the first year",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "My company was set up by someone else. Can you finish the activation?",
      a: "Yes. Send us the commercial registration. We check what has been done, what is missing and what is already late, and continue from there.",
    },
    {
      q: "Do I need all of this if I have no employees?",
      a: "No. Without staff there is little to do on Qiwa and with GOSI. The address, the tax file and the yearly confirmations apply from the start.",
    },
    {
      q: "Can the company open a bank account before activation is finished?",
      a: "Usually the bank account comes in the middle: after the commercial registration and the address, and before salaries. Each bank has its own list, so we ask for it first. See [opening a company bank account](/guides/business-bank-account-saudi-arabia).",
    },
    {
      q: "What happens if I leave the company registered and do nothing?",
      a: "Dates still run. A missed annual confirmation suspends the commercial registration and every licence that hangs on it, and tax returns can be due even without income.",
    },
  ],
  guides: [
    "saudi-government-portals",
    "business-bank-account-saudi-arabia",
    "vat-registration-saudi-arabia",
    "qiwa-saudi-arabia",
    "company-renewal-calendar-saudi-arabia",
  ],
  cta: {
    heading: "Registered, but not trading yet?",
    body: "Tell us what you have: the commercial registration, an address, a bank account, staff. We reply with the steps left, in order.",
  },
  reviewed: "2026-12-24",
  sources: [
    crLaw,
    mcConfirmation,
    splAddress,
    zatcaZakatReg,
    zatcaSme,
    hrsdPermits,
    socialInsuranceLaw,
    hrsdWages,
    chambersLaw,
    misaGuide,
    municipalRegs,
    samaForeignOwned,
  ],
};

const proGro: ServicePage = {
  slug: "pro-services",
  name: "PRO/GRO services",
  detail: "Renewals, visas, government portals",
  title: "PRO and GRO services in Jeddah",
  lede: "A company in Saudi Arabia always has something due: a permit, a renewal, a confirmation, a visa. We take that work over, keep every date in one calendar, and send you the confirmation when each task is done.",
  seo: {
    title: "PRO & GRO Services in Jeddah",
    description:
      "PRO and GRO services in Jeddah: company renewals, work permits, iqamas, GOSI, Qiwa, municipal licences and company changes, tracked in one calendar for you.",
  },
  kind: "Government relations (PRO/GRO)",
  ask: "Hello Wasl Arabia, I’m looking for PRO/GRO support for my company in Jeddah.",
  parts: [
    {
      type: "grid",
      title: "What we take over",
      lede: "All of it, or only the parts you do not want to do yourself.",
      items: [
        {
          title: "The company’s registrations",
          detail:
            "The yearly confirmation of the commercial registration, the owner disclosure, and MISA’s annual update if you have foreign owners.",
        },
        {
          title: "Work permits and contracts",
          detail:
            "On Qiwa: visas for new staff, work permits, transfers from another employer, and contracts that both sides have accepted.",
        },
        {
          title: "Residence permits and travel",
          detail:
            "Issuing and renewing iqamas, exit and re-entry visas, final exit, and visas for families, on Absher Business and Muqeem.",
        },
        {
          title: "Social insurance and wages",
          detail:
            "Registering people who join and leave with GOSI, and following up when a wage file is rejected on Mudad.",
        },
        {
          title: "Licences for your place and activity",
          detail: "The municipal licence, civil defence where it applies, and the licence of your own sector.",
        },
        {
          title: "Chamber of Commerce",
          detail: "Your subscription with the Jeddah Chamber, and letters that need its certification.",
        },
        {
          title: "Changes to the company",
          detail:
            "A new address, manager, activity, partner or capital. Each one has to be reported to several offices in the right order.",
        },
        {
          title: "Letters and visits",
          detail: "Answers to government notices, and going to the office in person when a portal is not enough.",
        },
      ],
    },
    {
      type: "table",
      title: "What it prevents",
      lede: "These are the ones that hurt most, because one missed date blocks the next step.",
      caption: "What happens when a routine task is missed",
      head: ["Missed", "What follows"],
      rows: [
        [
          "The annual confirmation of the commercial registration",
          "Suspension, after a notice, together with every licence issued under it",
        ],
        ["MISA’s annual update", "The investment registration becomes void if the fee is not paid in time"],
        ["A work permit", "The iqama of that employee cannot be renewed"],
        ["Falling behind with GOSI", "No certificate, which other offices ask for before they act"],
        ["Too few Saudi employees", "A company in the Red range cannot issue or renew work permits"],
        ["A change not reported", "Registered details have to be updated within 15 days"],
      ],
      note: "Every yearly date in one place: [the renewal calendar](/guides/company-renewal-calendar-saudi-arabia).",
    },
    {
      type: "steps",
      title: "How it runs",
      note: "The scope depends on your activity, your size and the portals you use. You get it in writing first.",
      items: [
        {
          title: "We look at where you stand",
          detail:
            "We go through your registrations, permits and portals and list what is valid, what is due soon and what is already late.",
        },
        {
          title: "You give us access",
          detail:
            "Most portals let a company name an authorised user. You keep your own login, and you can withdraw the access at any time.",
        },
        {
          title: "Everything goes into one calendar",
          detail: "Company dates and the dates of every employee, with a reminder early enough to prepare the papers.",
        },
        {
          title: "We do the work and show you",
          detail:
            "You approve what costs money before we file it. When it is done you get the confirmation or the new document on WhatsApp.",
        },
      ],
    },
    {
      type: "lines",
      title: "PRO, GRO, mandoob: what the words mean",
      items: [
        {
          title: "PRO",
          detail:
            "Public relations officer. In the Gulf this has nothing to do with the press. It is the person who deals with visas, permits and government offices.",
        },
        {
          title: "GRO",
          detail: "Government relations officer. The same work, and the name used more often in Saudi companies.",
        },
        {
          title: "Mandoob",
          detail:
            "The Arabic word for a representative. Many people use it for the person who takes papers to an office.",
        },
        {
          title: "Your own employee, or us",
          detail:
            "A large company often has its own person, and that job is reserved for Saudis. For a smaller one there is not enough work every day, but the dates still matter. That is the gap we fill.",
        },
      ],
    },
    {
      type: "logos",
      title: "Portals and authorities we deal with for you",
      ids: ["qiwa", "muqeem", "absher-business", "jawazat", "balady", "hrsd"],
    },
    {
      type: "pair",
      lists: [
        {
          title: "When companies call us",
          items: [
            "The person who did this has left, and nobody knows the logins",
            "A permit or licence has expired and something is blocked",
            "The first employees from abroad are about to arrive",
            "The owner is outside the Kingdom and needs someone here",
            "A bank, a client or a tender asks for certificates you cannot find",
          ],
        },
        {
          title: "What we need from you",
          open: true,
          items: [
            "Commercial registration, and MISA registration if you have one",
            "A list of your employees with their iqama numbers",
            "Your lease and municipal licence",
            "Who in the company can approve requests on the portals",
            "Which tasks you want us to take",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can I give you only one task?",
      a: "Yes. A single renewal, one visa or one change to the commercial registration is fine. If you later want us to watch all the dates, we add the calendar.",
    },
    {
      q: "We are already late. Can you still help?",
      a: "Yes. Tell us what has expired and since when. Most of it can be put right, some of it with a fine from the authority. We tell you the order that gets you working again first.",
    },
    {
      q: "Do you need my Absher password?",
      a: "No. The company names an authorised user on the portals that allow it. For requests that only the owner or manager can approve, you approve them yourself on your phone.",
    },
    {
      q: "Do you work for companies you did not set up?",
      a: "Yes. Send us the commercial registration, and we start by checking where the company stands.",
    },
    {
      q: "Do you hire staff or supply workers?",
      a: "No. We handle the government side for the people you hire yourself: visas, permits, contracts on Qiwa and insurance registration.",
    },
  ],
  guides: [
    "company-renewal-calendar-saudi-arabia",
    "work-visa-saudi-arabia",
    "iqama-renewal-employers-saudi-arabia",
    "saudization-nitaqat-saudi-arabia",
    "gosi-registration-saudi-arabia",
  ],
  cta: {
    heading: "Hand us the renewals. Keep running your business.",
    body: "Tell us what the company does, how many people work there and what is due. We reply with a scope and what we need from you.",
  },
  reviewed: "2026-12-24",
  sources: [
    crLaw,
    mcConfirmation,
    misaGuide,
    hrsdPermits,
    hrsdContracts,
    hrsdNitaqat,
    socialInsuranceLaw,
    hrsdWages,
    chambersLaw,
    nitaqat2026,
  ],
};

export const servicePages: ServicePage[] = [activation, proGro, attestation, trademarks, residency];
