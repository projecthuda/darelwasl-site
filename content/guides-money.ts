import type { Guide } from "./types";
import {
  alRajhiMultinational,
  deloitteTax,
  einvoicingWave25,
  eyDraftTax,
  incomeTaxGuide,
  incomeTaxRegs,
  kpmgIncomeRegs,
  pwcTaxAdmin,
  rhqGuideline,
  samaAccounts,
  samaApostille,
  samaChecks,
  samaCrLaw,
  samaForeignOwned,
  samaNonResident,
  samaOwners,
  samaRemote,
  topUpTax,
  vatAmendments,
  vatDigital,
  vatFines,
  vatManual,
  vatRegs,
  vatRegsEn,
  vatRepresentatives,
  vatService,
  withholdingGuide,
  zakatGuideline,
  zakatRegs,
  zatcaWaiver,
} from "./guide-sources";

/** Money: VAT, income tax and zakat, and the bank account. */

export const vat: Guide = {
  slug: "vat-registration-saudi-arabia",
  title: "VAT registration in Saudi Arabia: when, how and what follows",
  short: "VAT registration",
  seo: {
    title: "VAT Registration in Saudi Arabia (2026)",
    description:
      "When a company must register for VAT in Saudi Arabia, when it may, how to apply with ZATCA, and what comes after: returns, e-invoices and leaving VAT.",
    primaryKeyword: "vat registration saudi arabia",
  },
  answer:
    "A company in Saudi Arabia must register for VAT once its taxable supplies pass SAR 375,000 in 12 months. That counts the last 12 months, and also the next 12 if you can already see it coming. From SAR 187,500 you may register by choice. You have 30 days from the end of the month in which you passed the limit. Registration is done online with ZATCA.",
  keyPoints: [
    "Mandatory above SAR 375,000 of taxable supplies in 12 months, looking back or looking ahead.",
    "Optional from SAR 187,500, and here your expenses count too. A new company with costs and no sales can qualify.",
    "Apply within 30 days from the end of the month in which you passed the limit.",
    "The standard rate is 15%. Most companies file every three months.",
    "A company outside Saudi Arabia that owes Saudi VAT has no minimum at all.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "who",
      title: "Do you have to register?",
      blocks: [
        {
          type: "table",
          caption: "VAT registration for a company in Saudi Arabia",
          head: ["Your taxable supplies in 12 months", "What applies"],
          rows: [
            ["Above SAR 375,000", "You must register"],
            ["SAR 187,500 to SAR 375,000", "You may register. Expenses count towards this limit as well"],
            ["Below SAR 187,500, in supplies and in expenses", "You cannot register yet"],
          ],
        },
        {
          type: "p",
          text: "There are two tests, and the law asks you to run both at the end of every month. The first looks back at the last 12 months. The second looks ahead at the next 12. Passing either one is enough. So a company that signs a contract worth more than SAR 375,000 for the coming year has to register now, not after the money arrives.",
        },
        {
          type: "p",
          text: "Some income is not counted: exempt supplies such as residential rent and certain financial services, supplies outside the GCC, and the sale of your own equipment or property. If everything you sell is zero-rated, for example exports, you do not have to register but you may.",
        },
        {
          type: "note",
          title: "Splitting a business in two does not help",
          text: "If related people run similar or connected activities, ZATCA may add their supplies together and use the total for each of them.",
        },
      ],
    },
    {
      id: "voluntary",
      title: "Should you register early?",
      blocks: [
        {
          type: "p",
          text: "Registering by choice lets you claim back the VAT on what you buy: fit-out, equipment, rent, professional services. That matters most in the first year, when costs come before sales.",
        },
        {
          type: "p",
          text: "The other side: you charge 15% on your own invoices, you file returns even in quiet months, and you cannot leave within the first 12 months unless the activity stops. If your customers are private people, the price they pay goes up. If they are VAT-registered companies, they usually claim it back.",
        },
      ],
    },
    {
      id: "how",
      title: "How to register, step by step",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Have the company’s tax file ready",
              detail:
                "The commercial registration creates a tax number. The company completes its zakat and income tax registration with ZATCA first. See [company tax and zakat](/guides/corporate-tax-zakat-saudi-arabia).",
            },
            {
              title: "Add up your figures",
              detail: "Supplies and expenses for the last 12 months, and a fair estimate for the next 12.",
            },
            {
              title: "Fill in the form on ZATCA’s portal",
              detail:
                "It asks for the company’s details, sales and purchases, supporting papers and the person responsible for finance.",
            },
            {
              title: "Answer questions",
              detail:
                "ZATCA’s service page lists no required documents, but it may ask for proof and gives at least 20 days to reply. Keep contracts, invoices or your forecast at hand.",
            },
            {
              title: "Show the certificate",
              detail:
                "It carries your tax number and the date you start. It has to be displayed at your main office, at each branch and in your online shop.",
            },
          ],
        },
        {
          type: "p",
          text: "If a detail changes later, such as the address or the activity, you tell ZATCA within 20 days.",
        },
      ],
    },
    {
      id: "after",
      title: "What you do after registration",
      blocks: [
        {
          type: "table",
          caption: "VAT duties once you are registered",
          head: ["Duty", "How often"],
          rows: [
            ["VAT return and payment, supplies up to SAR 40 million a year", "Every three months"],
            ["VAT return and payment, supplies above SAR 40 million a year", "Every month"],
            ["Due date for both", "The last day of the month after the period"],
            ["Electronic invoices", "Every sale, from the first one"],
          ],
        },
        { type: "h3", text: "Electronic invoices" },
        {
          type: "p",
          text: "Since December 2021 a VAT-registered company may not write invoices by hand or in a text editor or spreadsheet. It needs invoicing software that meets ZATCA’s rules.",
        },
        {
          type: "p",
          text: "The second phase links that software directly to ZATCA’s Fatoora platform, in waves. Wave 25, announced in July 2026, covers companies with more than SAR 187,500 of VAT-able revenue in any year from 2022 to 2025. They have to be linked by 1 February 2027. A company formed in 2026 has no revenue in those years, so we read it as outside this wave, but later waves will follow. Choose software that can already connect.",
        },
        {
          type: "p",
          text: "Late registration, late returns and late payment all bring fines. A waiver for some of them, on conditions, runs until 31 December 2026. It does not cover returns that were due after 30 June 2026, and we have found no extension.",
        },
      ],
    },
    {
      id: "abroad",
      title: "If your company is outside Saudi Arabia",
      blocks: [
        {
          type: "p",
          text: "A business that is not resident here and owes Saudi VAT has no minimum: it applies within 30 days of its first such sale. This mostly concerns sales to private customers. When the Saudi customer is VAT-registered, the customer normally accounts for the VAT itself.",
        },
        {
          type: "p",
          text: "ZATCA asks non-residents for a financial security before registration. Its guidance also says they must appoint a tax representative here, while the regulations say they may. Ask ZATCA which applies to you before you rely on either.",
        },
      ],
    },
    {
      id: "leaving",
      title: "Leaving VAT",
      blocks: [
        {
          type: "list",
          items: [
            "You must apply within 30 days when the company stops trading, closes, or transfers its whole activity. See [closing a company](/guides/closing-company-saudi-arabia).",
            "You must also apply when both your supplies and your expenses are low: at or under SAR 187,500 in the last 12 months and SAR 375,000 in the last 24, and not expected to pass SAR 187,500 in the next 12.",
            "You may apply when supplies are at or under SAR 375,000 in both the last and the next 12 months.",
            "Everything owed has to be settled first, and the records have to be kept.",
          ],
        },
      ],
    },
    {
      id: "wrong",
      title: "What other guides get wrong",
      blocks: [
        {
          type: "list",
          items: [
            "“Register within 20 days.” The regulations give 30 days, counted from the end of the month.",
            "“Wait until you have made SAR 375,000.” The test that looks ahead can apply before your first sale.",
            "“Only companies above SAR 375,000 have to link their invoicing.” That was wave 24. Wave 25 starts at SAR 187,500.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the VAT registration threshold in Saudi Arabia?",
      a: "Registration is mandatory above SAR 375,000 of taxable supplies in 12 months, looking back or ahead. It is optional from SAR 187,500 of supplies or expenses.",
    },
    {
      q: "Can a new company with no sales register for VAT?",
      a: "Yes, if its expenses, or its expected supplies or expenses, reach SAR 187,500 over 12 months. It can then claim back VAT on its setup costs, and it has to file returns.",
    },
    {
      q: "What documents do I need for VAT registration?",
      a: "ZATCA’s service page lists none. The form asks for your details and your sales and purchase figures, and ZATCA can ask for proof, so keep contracts, invoices or a forecast ready.",
    },
    {
      q: "How often do I file VAT returns?",
      a: "Every three months, or every month if taxable supplies are above SAR 40 million a year. The return and the payment are due by the last day of the following month.",
    },
    {
      q: "Do foreign companies without a Saudi office need to register?",
      a: "Yes, if they owe Saudi VAT, typically because they sell to customers who are not VAT-registered. No minimum turnover applies to them.",
    },
  ],
  sources: [
    vatRegs,
    vatRegsEn,
    vatAmendments,
    vatDigital,
    vatService,
    vatManual,
    vatRepresentatives,
    einvoicingWave25,
    vatFines,
    zatcaWaiver,
    rhqGuideline,
  ],
  authorities: ["zatca"],
  related: [
    "corporate-tax-zakat-saudi-arabia",
    "business-bank-account-saudi-arabia",
    "company-renewal-calendar-saudi-arabia",
  ],
};

export const tax: Guide = {
  slug: "corporate-tax-zakat-saudi-arabia",
  title: "Company tax and zakat in Saudi Arabia: who pays what",
  short: "Company tax and zakat",
  seo: {
    title: "Corporate Tax & Zakat in Saudi Arabia (2026)",
    description:
      "Foreign owners pay 20% income tax on their share of the profit; Saudi and GCC owners pay zakat. Rates, returns, tax on payments abroad and what is changing.",
    primaryKeyword: "corporate tax saudi arabia",
  },
  answer:
    "It depends on who owns the company. The share of owners who are neither Saudi nor GCC citizens pays income tax at 20% of the taxable profit. The share of Saudi and GCC owners pays zakat instead. A company with both pays both, each on its part. The return and the payment are due within 120 days of the end of the financial year, and payments to people abroad can carry a separate withholding tax.",
  keyPoints: [
    "Foreign share: 20% income tax. Oil and hydrocarbon activities pay more.",
    "Saudi and GCC share: zakat, at 2.5% of the zakat base. That is not the same as profit.",
    "Register before the end of the first financial year, and file within 120 days after it ends.",
    "Dividends paid to an owner abroad carry 5% withholding tax, unless a tax treaty lowers it.",
    "Salaries are not taxed in Saudi Arabia.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "who-pays",
      title: "Who pays which",
      blocks: [
        {
          type: "table",
          caption: "Income tax or zakat, by owner",
          head: ["Who owns the share", "What it pays", "On what"],
          rows: [
            ["Saudi citizens and companies they own", "Zakat", "The zakat base"],
            ["GCC citizens and companies they own", "Zakat", "The zakat base"],
            ["Everyone else, directly or through another company", "Income tax", "The taxable profit"],
          ],
        },
        {
          type: "p",
          text: "Take a company owned 60% by a Spanish firm and 40% by a Saudi partner. Sixty percent of the taxable profit is taxed at 20%, and the Saudi partner’s 40% goes into the zakat calculation. The company files one mixed return.",
        },
        {
          type: "note",
          title: "A GCC company is not always a GCC owner",
          text: "ZATCA looks through to the owners behind it. If foreign investors hold part of the GCC parent, that part stays under income tax. Groups with several layers need advice before the structure is fixed.",
        },
      ],
    },
    {
      id: "rates",
      title: "The rates",
      blocks: [
        { type: "h3", text: "Income tax" },
        {
          type: "p",
          text: "The rate is 20% of the taxable profit for a resident company, for a branch, and for a non-Saudi resident who runs a business in their own name. Losses can be carried forward without a time limit, but they can cover at most 25% of a year’s profit, Deloitte notes.",
        },
        { type: "h3", text: "Zakat" },
        {
          type: "p",
          text: "Zakat is 2.5% of the zakat base for a Hijri year. A Gregorian year is a few days longer, so the rate comes to about 2.578%. The base is roughly the adjusted profit plus equity and certain debts, less certain long-term assets. A company with a small profit can therefore still owe zakat.",
        },
      ],
    },
    {
      id: "abroad",
      title: "Money that leaves the Kingdom",
      blocks: [
        {
          type: "p",
          text: "When a Saudi company pays someone abroad for something connected to Saudi Arabia, it deducts withholding tax and pays it to ZATCA. The company here is responsible for it, not the person who is paid.",
        },
        {
          type: "table",
          caption: "Withholding tax on payments to non-residents",
          head: ["Kind of payment", "Rate"],
          rows: [
            ["Dividends", "5%"],
            ["Technical and consulting services", "5%"],
            ["Rent, loan charges, insurance, air and sea freight", "5%"],
            ["Royalties, and payments not listed elsewhere", "15%"],
            ["Management fees", "20%"],
          ],
        },
        {
          type: "p",
          text: "A tax treaty between Saudi Arabia and the other country can lower these rates. The deducted tax is reported and paid within the first 10 days of the following month.",
        },
        {
          type: "p",
          text: "For a foreign owner this means two steps: 20% on the company’s profit, then 5% on the dividend when it is sent home. A branch pays the same in effect, Deloitte notes: 20%, then 5% on profits sent to the head office. See [LLC or branch](/guides/llc-vs-branch-saudi-arabia).",
        },
      ],
    },
    {
      id: "deadlines",
      title: "Registration, returns and payment",
      blocks: [
        {
          type: "table",
          caption: "Tax and zakat deadlines",
          head: ["What", "By when"],
          rows: [
            ["Register for income tax or zakat", "Before the end of the first financial year"],
            ["Register before paying someone abroad", "Before the first payment that carries withholding tax"],
            ["Annual return and payment", "Within 120 days of the end of the financial year"],
            ["Withholding tax", "Within the first 10 days of the next month, plus a yearly statement"],
            ["Advance payments, for larger companies", "The last days of months 6, 9 and 12"],
          ],
        },
        {
          type: "p",
          text: "Advance payments are a quarter of last year’s tax each. PwC writes that they are not due when that comes to less than SAR 500,000.",
        },
        {
          type: "checklist",
          items: [
            { text: "Keep the books in Arabic from the first day. The return is filed in Arabic too." },
            {
              text: "Have a licensed accountant certify the income tax return if income before expenses is above SAR 1 million.",
            },
            {
              text: "Record dealings with related companies as if you were strangers. A disclosure form goes in with the return.",
            },
            { text: "Do not skip the return in a year without income. Ask your accountant how to file it." },
          ],
        },
        {
          type: "p",
          text: "We are not tax advisers. We register the company, keep the dates and work with your accountant. If you do not have one, we tell you what to look for.",
        },
      ],
    },
    {
      id: "changing",
      title: "What is changing",
      blocks: [
        {
          type: "list",
          items: [
            "A new Income Tax Law went to public consultation in October 2023. As far as we could find it is still a draft, and ZATCA’s guidelines of May 2026 apply the law of 2004.",
            "New zakat regulations are in force for financial years from 1 January 2024.",
            "ZATCA has announced a minimum tax of 15% from 1 January 2027 for multinational groups with revenue of EUR 750 million or more. We have not found the final law yet. Ordinary companies are not affected.",
            "A licensed [regional headquarters](/guides/regional-headquarters-saudi-arabia) can pay 0% on eligible income for 30 years.",
          ],
        },
      ],
    },
    {
      id: "wrong",
      title: "What other guides get wrong",
      blocks: [
        {
          type: "list",
          items: [
            "“Fees for technical services to your parent company carry 15%.” That ended in 2023. The rate is 5%, related or not.",
            "“Zakat is 2.5% of profit.” It is 2.5% of the zakat base, which includes equity.",
            "“A GCC parent means zakat only.” Not if foreign investors stand behind it.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the corporate tax rate in Saudi Arabia for foreign companies?",
      a: "20% of the taxable profit that belongs to owners who are neither Saudi nor GCC citizens. Oil and hydrocarbon activities have higher rates.",
    },
    {
      q: "Do foreign-owned companies pay zakat?",
      a: "A company owned entirely by non-GCC foreigners pays income tax instead. If it also has Saudi or GCC owners, their share pays zakat.",
    },
    {
      q: "Is there tax on sending profits home?",
      a: "Yes. Dividends paid to an owner abroad carry 5% withholding tax. A tax treaty with the owner’s country may lower it.",
    },
    {
      q: "When is the annual return due?",
      a: "Within 120 days of the end of the financial year, together with the payment.",
    },
    {
      q: "Do foreigners pay personal income tax in Saudi Arabia?",
      a: "Not on salaries. A non-Saudi resident who runs a business in their own name pays 20% on its profit.",
    },
  ],
  sources: [
    incomeTaxGuide,
    incomeTaxRegs,
    zakatRegs,
    zakatGuideline,
    withholdingGuide,
    rhqGuideline,
    topUpTax,
    deloitteTax,
    pwcTaxAdmin,
    eyDraftTax,
    kpmgIncomeRegs,
  ],
  authorities: ["zatca"],
  related: ["vat-registration-saudi-arabia", "llc-vs-branch-saudi-arabia", "company-renewal-calendar-saudi-arabia"],
};

export const bank: Guide = {
  slug: "business-bank-account-saudi-arabia",
  title: "How to open a business bank account in Saudi Arabia",
  short: "Business bank account",
  seo: {
    title: "Business Bank Account in Saudi Arabia: How To",
    description:
      "What Saudi banks ask a foreign-owned company for, whether the manager needs an iqama first, what can be done from abroad, and why applications stall.",
    primaryKeyword: "open business bank account saudi arabia",
  },
  answer:
    "A company registered in Saudi Arabia can open a bank account with its commercial registration, its MISA registration if it has foreign owners, its articles, and the IDs of the manager and signatories. The bank also has to understand who really owns the company. The central bank’s rules let the manager start with a passport and bring the iqama later, but each bank may ask for more.",
  keyPoints: [
    "The rules come from the Saudi Central Bank (SAMA). Each bank can add its own requirements.",
    "The manager’s passport can be enough for the first 90 days. The bank needs the iqama by then.",
    "Write the manager’s name and bank powers into the articles before you sign them.",
    "A bank may not demand a deposit to open the account, but closes it if nothing is paid in within 90 days.",
    "If the commercial registration is suspended, the account is frozen at once.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "documents",
      title: "What the bank asks for",
      blocks: [
        { type: "p", text: "For a company with foreign owners, SAMA’s rules list:" },
        {
          type: "checklist",
          items: [
            { text: "The investment registration from MISA. The rules still call it a licence" },
            { text: "The commercial registration" },
            { text: "The articles of association, with annexes" },
            { text: "The ID of the manager" },
            { text: "The IDs of the people who sign, and proof that they may: in the articles or in a resolution" },
            { text: "The National Address, and the tax number if there is one" },
          ],
        },
        {
          type: "p",
          text: "The bank also asks where the money comes from, how much will move through the account and what the account is for. Answer these in plain figures. Vague answers are a common reason for more questions.",
        },
        {
          type: "p",
          text: "A company owned only by Saudis or GCC citizens follows a separate list, without the MISA registration.",
        },
        {
          type: "note",
          title: "Do you need the parent company’s papers?",
          text: "SAMA dropped that requirement for foreign-invested companies in May 2023. A bank can still ask: Al Rajhi’s own list has them. So have the papers ready. A branch of a foreign company does need them: the parent’s registration and articles, with an apostille or certified by the Saudi embassy. See [document attestation](/guides/document-attestation-saudi-arabia).",
        },
      ],
    },
    {
      id: "owners",
      title: "Who really owns the company",
      blocks: [
        {
          type: "p",
          text: "The bank has to reach a natural person: whoever owns 25% or more, or controls the company in another way. If there is nobody like that, it looks at the senior managers.",
        },
        {
          type: "p",
          text: "It may not simply take your word for it. It checks registers, articles and board minutes, and compares names with sanctions lists. If it cannot finish these checks, it is not allowed to open the account. A one-page chart that shows every owner up to the people at the top, with a document for each layer, answers most of this in advance.",
        },
      ],
    },
    {
      id: "manager",
      title: "The manager, the iqama and who signs",
      blocks: [
        {
          type: "table",
          caption: "What the rules say about people",
          head: ["Person", "What applies"],
          rows: [
            [
              "The manager named in the articles",
              "Can open the account with a passport. The rule asks for the iqama 90 days after opening. Treat that as your deadline",
            ],
            ["The people who run the account", "Saudis, or non-Saudis with a valid iqama"],
            ["The owners", "Identified and checked. We found no rule that they need an iqama"],
            ["An authorised employee", "A Saudi, or a resident who works for the company. Up to five years at a time"],
          ],
        },
        {
          type: "p",
          text: "Put together, this means someone who lives in Saudi Arabia has to be able to sign. If your manager will stay abroad, plan a second signatory from the start.",
        },
      ],
    },
    {
      id: "remote",
      title: "Can you open it from abroad?",
      blocks: [
        {
          type: "p",
          text: "Banks have been allowed to open accounts remotely for foreign-invested companies since 2022. It only works through the general manager, and only when the articles name that person and say that they may open and run bank accounts.",
        },
        {
          type: "p",
          text: "It is a permission, not a duty. Each bank decides whether to offer it, so ask before you travel or cancel a trip. Otherwise you come in person, or you give a power of attorney that expressly covers opening accounts.",
        },
        {
          type: "note",
          title: "Decide this before you sign the articles",
          text: "One sentence in the articles decides whether remote opening is possible at all. Changing the articles later is a new filing. We check it when we draft them.",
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
              title: "Ask two or three banks for their list",
              detail:
                "Tell them your activity, your owners’ nationalities and whether the manager has an iqama. Their answers differ.",
            },
            {
              title: "Prepare one file",
              detail: "Company papers, IDs, the ownership chart, and a short description of what the company will do.",
            },
            {
              title: "Apply",
              detail: "At the branch, or remotely if the bank offers it and the articles allow it.",
            },
            {
              title: "Answer the questions quickly",
              detail:
                "If something is missing, ask for it in writing. The rules oblige the bank to tell you in writing.",
            },
            {
              title: "Pay something in",
              detail: "The account is closed if it stays empty for 90 days.",
            },
            {
              title: "Bring the iqama",
              detail: "If the manager opened the account with a passport, put the 90 days in your calendar.",
            },
          ],
        },
      ],
    },
    {
      id: "stall",
      title: "Why applications stall",
      blocks: [
        {
          type: "p",
          text: "Banks do not publish their reasons. These follow from the rules, and they are what we check first.",
        },
        {
          type: "list",
          items: [
            "The articles do not name the manager, or do not give them power over bank accounts.",
            "Nobody who can sign lives in the Kingdom.",
            "Several layers of foreign ownership, without papers that lead to a person.",
            "Foreign papers or powers of attorney without an apostille or embassy certification.",
            "No National Address, or a commercial registration that was not [confirmed on time](/guides/commercial-registration-saudi-arabia).",
          ],
        },
      ],
    },
    {
      id: "without",
      title: "Without a Saudi company",
      blocks: [
        {
          type: "p",
          text: "A company from outside the GCC with no contract or project here cannot open an account. With a contract it can, for as long as the project runs, with extra certified papers. Accounts for visitors and for foreign property buyers exist, but they are personal accounts and not for business.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can a foreigner open a business bank account in Saudi Arabia?",
      a: "Yes, through a company registered in Saudi Arabia with an investment registration and a commercial registration. A foreign company with no Saudi registration, contract or project cannot.",
    },
    {
      q: "Can I open the account without an iqama?",
      a: "The central bank’s rules let the manager of a foreign-invested company start with a passport for the first 90 days. The bank needs the iqama by then. A bank may still ask for it first.",
    },
    {
      q: "Can I open a Saudi company account from abroad?",
      a: "The rules allow it through the general manager named in the articles with power over bank accounts. No bank has to offer it, so ask first.",
    },
    {
      q: "Is there a minimum deposit?",
      a: "A bank may not make a deposit a condition of opening. It has to close the account if nothing is paid in within 90 days.",
    },
    {
      q: "What happens to the account if my CR is suspended?",
      a: "It is frozen at once. That is one more reason not to miss the annual confirmation of the commercial registration.",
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
  related: ["commercial-registration-saudi-arabia", "corporate-tax-zakat-saudi-arabia", "saudi-government-portals"],
};
