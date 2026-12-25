import {
  ajeerPermits,
  ajeerRules,
  bankruptcy,
  chambersLaw,
  chambersRegs,
  clydeContract,
  companiesLaw,
  companiesLawAr,
  contractCounting,
  contractEnforce,
  contractRate,
  crLaw,
  crRegsPress,
  deloitteTax,
  einvoicingWave25,
  eyDraftTax,
  eyVisaCaps,
  fitnessRules,
  gazetteVisaCaps,
  gosiLeaflet,
  gosiRegs,
  healthCover,
  hrsdContracts,
  hrsdPermits,
  hrsdTransfer,
  hrsdVisaApply,
  hrsdVisas,
  hrsdWages,
  incomeTaxGuide,
  incomeTaxRegs,
  investmentRegs,
  iqamaFirst,
  iqamaLate,
  iqamaQuarterly,
  kpmgActivity,
  kpmgExit,
  kpmgExpired,
  kpmgIncomeRegs,
  kpmgVisaCaps,
  labourAmend,
  labourFines,
  labourLawFull,
  labourRegs,
  mcUbo,
  misaGuide,
  municipalRegs,
  nitaqat2026,
  nitaqat4000,
  nitaqatWages,
  prWorkPermit,
  pwcSocial,
  pwcTaxAdmin,
  quotaAccounting,
  quotaAdmin,
  quotaEngineering,
  quotaFinance,
  quotaProjects,
  quotaSales,
  reentryBan,
  rhqGuideline,
  saipTrademark,
  selfAssessment,
  sixtyDays,
  skillLevels,
  socialInsuranceLaw,
  splBusiness,
  statementsFines,
  tamimiNitaqat,
  tempVisaPause,
  tempVisas,
  topUpTax,
  trainingData,
  vatAmendments,
  vatDigital,
  vatFines,
  vatManual,
  vatRegs,
  vatRegsEn,
  vatRepresentatives,
  vatService,
  verification,
  wafid,
  wages30,
  withholdingGuide,
  zakatGuideline,
  zakatRegs,
  zatcaCalendar,
  zatcaTin,
  zatcaVatCancel,
  zatcaWaiver,
} from "./guide-sources";
import type { Guide } from "./types";

/** Running the company: dates, tax, staff, and closing it. */
export const runningGuides: Guide[] = [
  {
    slug: "company-renewal-calendar-saudi-arabia",
    title: "Company renewals in Saudi Arabia: the calendar for the year",
    short: "Renewal calendar",
    seo: {
      title: "Company Renewals in Saudi Arabia: 2027 Calendar",
      description:
        "The main dates for a company in Saudi Arabia: commercial registration, MISA, Balady licence, VAT, tax and zakat, GOSI, wages, permits and accounts.",
      primaryKeyword: "company renewal saudi arabia",
    },
    teaser: "What is due every month and every year",
    answer:
      "The commercial registration no longer has an expiry date, but most companies still have something due every month. These are the dates for a company whose financial year ends in December. Put them in a calendar that two people can open.",
    remember: {
      figure: "30 April",
      text: "The tax and zakat return is due, together with the payment. The accounts follow by 30 June.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "month",
        title: "Every month",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "Day 10", text: "Withholding tax, if you paid somebody abroad the month before." },
              { name: "Day 15", text: "Social insurance (GOSI) for last month. Each month you are late adds 2%." },
              { name: "Last day", text: "New staff, leavers and wage changes, reported to GOSI." },
              {
                name: "Last day",
                text: "VAT return and payment. Every quarter in January, April, July and October, or every month if sales are above SAR 40 million a year.",
              },
              {
                name: "30 days after payday",
                text: "The wage file on Mudad. If it is missing, services on Qiwa stop.",
              },
            ],
          },
        ],
      },
      {
        id: "year",
        title: "Fixed dates in the year",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "31 January",
                text: "Self-assessment on Qiwa. Sources differ on the size from which it is compulsory, so look at your account in January. Companies with 50 or more staff also report their training for 2026.",
              },
              {
                name: "30 April",
                text: "Income tax and zakat return with the payment, and the yearly statement of withholding tax.",
              },
              { name: "30 June", text: "Financial statements on the Qawaem platform." },
              {
                name: "30 June, 30 September, 31 December",
                text: "Advance payments of income tax for larger companies. PwC writes that none are due when a payment comes to less than SAR 500,000.",
              },
            ],
          },
          {
            type: "p",
            text: "Late accounts cost SAR 2,000 or 4,000 for micro and small companies, and SAR 8,000 or 12,000 for larger ones with one manager. The person who should have filed them pays, which is usually the manager. These fines are new since May 2026.",
          },
        ],
      },
      {
        id: "own",
        title: "Dates that are only yours",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Update the MISA registration",
                detail:
                  "Once a year, if there are foreign owners. MISA writes 30 working days ahead, and the fee is due within 15 working days of its notice. Do this first, because the next one needs it.",
              },
              {
                title: "Confirm the commercial registration",
                detail:
                  "On its anniversary. If you are 90 days late, it is suspended after a notice, with every licence under it.",
              },
              {
                title: "Confirm the list of owners",
                detail: "Once a year, and within 15 days when something changes.",
              },
              { title: "Renew the National Address", detail: "Every year. The first year is free for a new company." },
              {
                title: "Pay the Chamber of Commerce",
                detail: "From three years after registration. If you do not, it stops certifying your letters.",
              },
            ],
          },
          {
            type: "p",
            text: "The [Balady licence](/guides/balady-licence-saudi-arabia) runs for one to five years and is cancelled 90 days after it ends. A [trademark](/guides/trademark-registration-saudi-arabia) runs for ten.",
          },
        ],
      },
      {
        id: "people",
        title: "For each foreign employee",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Work permit",
                text: "You can renew it from 180 days before it runs out. One expired permit stops new visas for everybody.",
              },
              { name: "Iqama", text: "At the latest three days before it runs out." },
              { name: "Health insurance", text: "Without a gap, for the employee and the family." },
            ],
          },
          { type: "p", text: "More in [the iqama for employers](/guides/iqama-renewal-employers-saudi-arabia)." },
          {
            type: "p",
            text: "If you would rather not keep this list yourself, we do. You get a WhatsApp message before each date. See [PRO and GRO services](/saudi/pro-services).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to renew my commercial registration every year?",
        a: "There is nothing to renew. You confirm the company’s data once a year.",
      },
      {
        q: "What if the MISA registration has lapsed?",
        a: "You can reactivate it within three years. After that you register again from the start.",
      },
      {
        q: "Our financial year does not end in December. What changes?",
        a: "The tax and zakat return is due 120 days after your year ends, and the accounts six months after it.",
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
    related: [
      "commercial-registration-saudi-arabia",
      "vat-registration-saudi-arabia",
      "iqama-renewal-employers-saudi-arabia",
    ],
  },
  {
    slug: "vat-registration-saudi-arabia",
    title: "VAT registration in Saudi Arabia: when, how and what follows",
    short: "VAT registration",
    seo: {
      title: "VAT Registration in Saudi Arabia (2026)",
      description:
        "When a company must register for VAT in Saudi Arabia, when it may, how to apply with ZATCA, and what comes after: returns, e-invoices and leaving VAT.",
      primaryKeyword: "vat registration saudi arabia",
    },
    teaser: "When you have to register, and when you may",
    answer:
      "You have to register once your sales pass SAR 375,000 in twelve months. You look back twelve months and also ahead, so one large contract can be enough before any money arrives. After that you add 15% to most invoices.",
    remember: { figure: "30 days", text: "to apply, counted from the end of the month in which you passed the limit." },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "limits",
        title: "Do you have to register?",
        blocks: [
          {
            type: "bands",
            items: [
              {
                label: "Above SAR 375,000",
                figure: "You must",
                text: "In taxable sales over the last twelve months, or the next twelve.",
              },
              {
                label: "SAR 187,500 to 375,000",
                figure: "You may",
                text: "Costs count here too. A new company with expenses and no sales yet can register.",
              },
              { label: "Below SAR 187,500", figure: "Not yet", text: "In both sales and costs." },
            ],
          },
          {
            type: "p",
            text: "Check both at the end of every month. If you sign a contract worth SAR 500,000 for the coming year, you register now and not when the client pays.",
          },
          {
            type: "p",
            text: "Some income does not count: rent for homes, certain financial services, sales outside the Gulf, and selling your own equipment. If you only export, you may register but do not have to. Splitting the business into two companies does not help, because the tax authority can add related companies together.",
          },
        ],
      },
      {
        id: "early",
        title: "Should you register before you have to?",
        blocks: [
          {
            type: "p",
            text: "It pays off if you are spending a lot before you sell anything. You claim back the VAT on fit-out, equipment and rent.",
          },
          {
            type: "p",
            text: "It costs you some work. You file returns even in quiet months, and you have to stay in for at least a year. If you sell to private people, your prices go up by 15%. Business customers who are registered usually claim it back.",
          },
        ],
      },
      {
        id: "how",
        title: "How to register",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Finish the company’s tax registration first",
                detail:
                  "The number comes with the commercial registration. See [company tax and zakat](/guides/corporate-tax-zakat-saudi-arabia).",
              },
              {
                title: "Add up your figures",
                detail: "Sales and costs for the last twelve months, and an honest estimate for the next twelve.",
              },
              {
                title: "Fill in the form on the ZATCA website",
                detail: "It asks for the company’s details, the figures and the person responsible for finance.",
              },
              {
                title: "Keep the proof ready",
                detail: "Contracts, invoices or your forecast. ZATCA can ask for them and gives you at least 20 days.",
              },
              {
                title: "Hang up the certificate",
                detail: "At the main office, at each branch and in your online shop.",
              },
            ],
          },
        ],
      },
      {
        id: "after",
        title: "What changes once you are registered",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Returns",
                text: "Every quarter up to SAR 40 million in sales a year, and every month above that. The return and the money are due by the last day of the following month.",
              },
              {
                name: "Invoices",
                text: "Electronic from the first one, made with software that meets ZATCA’s rules. Word, Excel and handwriting are not allowed.",
              },
              { name: "Changes", text: "A new address or activity has to be reported within 20 days." },
            ],
          },
          {
            type: "p",
            text: "The software also has to connect directly to ZATCA, and companies join in waves. The latest wave covers anyone with more than SAR 187,500 of revenue in any year from 2022 to 2025, and has to be connected by 1 February 2027. A company formed in 2026 has no revenue in those years, so we read it as outside this wave. More will follow. Buy software that can already connect.",
          },
        ],
      },
      {
        id: "abroad",
        title: "If your company is outside Saudi Arabia",
        blocks: [
          {
            type: "p",
            text: "There is no minimum for you. You apply within 30 days of your first sale that carries Saudi VAT. Mostly that means sales to private people, because a registered business customer normally accounts for the VAT itself.",
          },
          {
            type: "p",
            text: "ZATCA asks companies abroad for a financial security. Its guidance also says you must appoint a tax representative here, while the regulations say you may. Ask ZATCA before you rely on either.",
          },
        ],
      },
      {
        id: "leave",
        title: "Leaving VAT",
        blocks: [
          {
            type: "p",
            text: "You have to apply within 30 days if the company stops trading. You may also leave if sales are at or under SAR 375,000 in both the last and the next twelve months. If sales and costs have both stayed at or under SAR 187,500, leaving can even be compulsory. Settle everything first, and keep the records.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What documents do I need for VAT registration?",
        a: "ZATCA’s page lists none. It can ask for proof of your figures, so keep contracts, invoices or a forecast ready.",
      },
      {
        q: "Can a company with no sales register?",
        a: "Yes, if its costs or expected sales reach SAR 187,500 over twelve months.",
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
    related: [
      "corporate-tax-zakat-saudi-arabia",
      "company-renewal-calendar-saudi-arabia",
      "business-bank-account-saudi-arabia",
    ],
  },
  {
    slug: "corporate-tax-zakat-saudi-arabia",
    title: "Company tax and zakat in Saudi Arabia: who pays what",
    short: "Company tax and zakat",
    seo: {
      title: "Corporate Tax & Zakat in Saudi Arabia (2026)",
      description:
        "Foreign owners pay 20% income tax on their share of the profit; Saudi and GCC owners pay zakat. Rates, returns, tax on payments abroad and what is changing.",
      primaryKeyword: "corporate tax saudi arabia",
    },
    teaser: "What is left of a million riyals of profit",
    answer:
      "It depends on who owns the company. Foreign owners pay 20% income tax on their share of the profit, and more in oil and gas. Saudi and Gulf owners pay zakat on their share instead. Salaries are not taxed here.",
    remember: {
      figure: "120 days",
      text: "after the financial year ends, the return and the payment are due. For a year that ends in December, that is 30 April.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "million",
        title: "What is left of a million",
        blocks: [
          {
            type: "bands",
            items: [
              {
                label: "Taxable profit",
                figure: "SAR 1,000,000",
                text: "Made by a company that belongs entirely to foreigners.",
              },
              { label: "After income tax", figure: "SAR 800,000", text: "20% goes to the tax authority, ZATCA." },
              {
                label: "Sent home as a dividend",
                figure: "SAR 760,000",
                text: "5% is kept back when the money leaves for the owner abroad.",
              },
            ],
          },
          {
            type: "p",
            text: "A branch ends up in the same place: 20%, then 5% on what goes to the head office, Deloitte notes. If your country has a tax treaty with Saudi Arabia, the 5% can be lower and you may get credit at home.",
          },
        ],
      },
      {
        id: "owners",
        title: "With more than one kind of owner",
        blocks: [
          {
            type: "p",
            text: "Say a Spanish firm owns 60% and a Saudi partner 40%. Sixty percent of the profit is taxed at 20%. The partner’s 40% goes into the zakat calculation. The company files one return for both.",
          },
          {
            type: "p",
            text: "A Gulf company does not always count as a Gulf owner. ZATCA looks at who is behind it, and the part that belongs to other foreigners stays under income tax.",
          },
        ],
      },
      {
        id: "zakat",
        title: "How zakat is worked out",
        blocks: [
          {
            type: "p",
            text: "It is 2.5% of the zakat base for a year of the Islamic calendar, or about 2.578% for an ordinary one. The base is roughly the profit plus equity and some debts, less certain long-term assets. So a company with a small profit can still owe zakat.",
          },
        ],
      },
      {
        id: "abroad",
        title: "When you pay somebody abroad",
        blocks: [
          {
            type: "p",
            text: "If the payment is for something connected to Saudi Arabia, the company keeps back part of it and hands it to ZATCA within the first 10 days of the next month. A tax treaty can lower these rates. If it forgets, the company owes the money, not the person who was paid.",
          },
          {
            type: "rows",
            items: [
              {
                name: "5%",
                text: "Dividends, technical and consulting services, rent, loan charges, insurance, air and sea freight.",
              },
              { name: "15%", text: "Royalties, and anything not listed elsewhere." },
              { name: "20%", text: "Management fees." },
            ],
          },
        ],
      },
      {
        id: "dates",
        title: "What is due when",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "Before the first year ends",
                text: "Register for income tax or zakat. If you pay somebody abroad sooner, register before that payment.",
              },
              { name: "Within 120 days", text: "The yearly return, with the payment." },
              {
                name: "End of months 6, 9 and 12 of your year",
                text: "Advance payments for larger companies, a quarter of last year’s tax each. PwC writes that none are due under SAR 500,000.",
              },
            ],
          },
          {
            type: "checklist",
            items: [
              { text: "Keep the books in Arabic from the first day. The return is in Arabic too." },
              {
                text: "Have a licensed accountant certify the income tax return once income before expenses passes SAR 1 million.",
              },
              { text: "Charge related companies what you would charge a stranger, and keep a record." },
              { text: "File in a year without income too. Ask your accountant how." },
            ],
          },
          {
            type: "p",
            text: "We are not tax advisers. We register the company, watch the dates and work with your accountant.",
          },
        ],
      },
      {
        id: "changing",
        title: "What may change",
        blocks: [
          {
            type: "list",
            items: [
              "A new income tax law went to consultation in 2023. As far as we could find it is still a draft.",
              "From January 2027 a minimum tax of 15% is announced for multinational groups with revenue of EUR 750 million or more. Ordinary companies are not affected.",
              "A licensed [regional headquarters](/guides/regional-headquarters-saudi-arabia) can pay 0% on eligible income for 30 years.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I carry a loss forward?",
        a: "Yes, without a time limit. In any one year it can cover at most 25% of the profit, Deloitte notes.",
      },
      {
        q: "Do foreigners pay personal income tax?",
        a: "Not on a salary. A foreigner who lives here and runs a business in their own name pays 20% on its profit.",
      },
      {
        q: "What do technical fees to the parent company cost?",
        a: "5%. The older rate of 15% for related companies ended in 2023.",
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
    related: ["vat-registration-saudi-arabia", "company-renewal-calendar-saudi-arabia", "llc-vs-branch-saudi-arabia"],
  },
  {
    slug: "closing-company-saudi-arabia",
    title: "Closing a company in Saudi Arabia, in the right order",
    short: "Closing a company",
    seo: {
      title: "Closing a Company in Saudi Arabia: Steps (2026)",
      description:
        "How to close an LLC or a branch in Saudi Arabia: the solvency statement, the liquidator, tax, staff and licences, in the order that keeps owners safe.",
      primaryKeyword: "close company saudi arabia",
    },
    teaser: "The right order, with MISA last",
    answer:
      "First the managers state in writing that the company can pay its debts. Then the owners dissolve it, a liquidator pays everybody, and the files are closed one after another, with MISA last. Leaving the company unused does not close it.",
    remember: { figure: "3 years", text: "The longest a liquidation may take, unless a court extends it." },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "first",
        title: "Can the company pay everybody?",
        blocks: [
          {
            type: "bands",
            items: [
              {
                label: "Yes",
                figure: "You can close it yourselves",
                text: "The owners dissolve it, and a liquidator does the work. One of the owners can be the liquidator.",
              },
              {
                label: "No",
                figure: "It goes to the commercial court",
                text: "The Bankruptcy Law applies, not the steps below.",
              },
            ],
          },
          {
            type: "p",
            text: "Get the accounts right before anybody signs. If the owners go ahead although the money is not there, they and the managers can be liable themselves for what stays unpaid.",
          },
        ],
      },
      {
        id: "steps",
        title: "The order",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Sign the statement and decide",
                detail:
                  "The managers state that the assets cover the debts. The owners see it within 30 days and dissolve the company.",
              },
              {
                title: "Appoint the liquidator",
                detail: "Within 60 days. The appointment is registered and announced.",
              },
              { title: "List what the company owns and owes", detail: "Within 90 days. No new business from here on." },
              {
                title: "End the contracts",
                detail: "Pay staff everything within one week. Foreign staff move to a new employer or go home.",
              },
              {
                title: "Pay the debts",
                detail: "The cost of closing comes first, then the other debts, and the owners last.",
              },
              { title: "Close the tax files", detail: "Final returns, then VAT, then the tax number." },
              {
                title: "Close the commercial registration",
                detail: "GOSI certifies that nothing is owed, and the owners approve the final report.",
              },
              {
                title: "Close the rest",
                detail:
                  "The municipal licence, then the labour file, then MISA. MISA wants to see that the registration is cancelled and the tax number closed.",
              },
            ],
          },
          {
            type: "p",
            text: "MISA also comes in once at the beginning, because it can write support letters to the other offices.",
          },
        ],
      },
      {
        id: "tax",
        title: "Tax dates that are easy to miss",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "At the start", text: "The liquidator tells ZATCA in writing." },
              { name: "Within 30 days of stopping", text: "Apply to leave VAT." },
              { name: "Within 60 days of stopping", text: "Apply to stop zakat. It keeps running until you do." },
              {
                name: "Within 60 days of the end of the liquidation",
                text: "The final income tax return and the payment. Without a liquidation, 60 days from stopping. Until then the yearly returns go on.",
              },
            ],
          },
          {
            type: "p",
            text: "A liquidator who does not settle the tax can be liable for it. If you claimed VAT back on goods you still have, they count as sold.",
          },
        ],
      },
      {
        id: "staff",
        title: "What you owe your staff",
        blocks: [
          {
            type: "list",
            items: [
              "Wages and unused leave, within a week.",
              "An award of half a month’s wage for each of the first five years, and a full month for each year after that.",
              "For foreign staff, the ticket home and any open permit costs.",
            ],
          },
          { type: "p", text: "Report each person who leaves to GOSI by the end of that month." },
        ],
      },
      {
        id: "dormant",
        title: "Why just leaving it costs more",
        blocks: [
          {
            type: "p",
            text: "An unused company still has to confirm its registration, update MISA and file tax returns and accounts. If it misses the confirmation, the registration and its licences are suspended. After a year the company can no longer lift that. Managers can be fined for missing accounts and answer for damage they cause.",
          },
          { type: "p", text: "If you are not sure whether to close or wait, ask before the next yearly date." },
        ],
      },
    ],
    faqs: [
      {
        q: "How do I close a branch?",
        a: "With the same steps for tax, staff and licences. The company abroad stays responsible for the branch’s debts. We found no official list of papers, so we ask the offices for the current one when we start.",
      },
      {
        q: "Does a company end by itself when it has lost half its capital?",
        a: "Not any more. The manager calls the owners within 60 days, and they decide whether to go on.",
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
    related: [
      "company-renewal-calendar-saudi-arabia",
      "corporate-tax-zakat-saudi-arabia",
      "vat-registration-saudi-arabia",
    ],
  },
  {
    slug: "saudization-nitaqat-saudi-arabia",
    title: "Saudization and Nitaqat: what a foreign-owned company has to do",
    short: "Saudization and Nitaqat",
    seo: {
      title: "Saudization & Nitaqat Rules for Companies 2026",
      description:
        "How many Saudis a foreign-owned company needs, how Nitaqat bands work, the wage that counts now and from April 2027, and which jobs are reserved.",
      primaryKeyword: "saudization nitaqat requirements",
    },
    teaser: "How many Saudis a team of ten needs",
    answer:
      "Every company here has to employ a share of Saudis, and foreign ownership is no exception. How many depends on your activity and the size of your team. Plan for at least one from the start, because the count decides whether you can bring in staff from abroad.",
    remember: {
      figure: "SAR 5,000",
      text: "From 25 April 2027 a Saudi employee has to earn this much a month to count as one. Until then it is SAR 4,000.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "first",
        title: "Your first hires",
        blocks: [
          {
            type: "p",
            text: "Say you open with three people and need a receptionist. That person has to be Saudi, even in a team of three. Since October 2026 the same goes for secretaries, HR officers, data entry, translators and government relations clerks.",
          },
          {
            type: "p",
            text: "So plan the first Saudi hire around one of these jobs. You need the person anyway, and they count.",
          },
        ],
      },
      {
        id: "ten",
        title: "A team of ten",
        blocks: [
          {
            type: "p",
            text: "This is how many Saudis a company of ten needs in 2026 to reach Medium Green, the band you want. We worked it out from the Ministry’s formula.",
          },
          {
            type: "rows",
            items: [
              { name: "Business services", text: "5 of 10 (45%)" },
              { name: "IT solutions", text: "4 of 10 (37.9%)" },
              { name: "Wholesale and retail", text: "4 of 10 (33.4%)" },
              { name: "Manufacturing", text: "3 of 10 (26.2%)" },
              { name: "Construction", text: "2 of 10 (15.3%)" },
            ],
          },
          {
            type: "p",
            text: "For many activities the share goes up every year until 2028. The calculator on Qiwa gives your exact figure. Use it before you hire anybody.",
          },
        ],
      },
      {
        id: "bands",
        title: "What each band allows",
        blocks: [
          {
            type: "table",
            caption: "Nitaqat bands and what they allow",
            head: ["Band", "New visas", "Staff from other employers", "Work permits"],
            rows: [
              ["Platinum, High Green, Medium Green", "Yes", "Yes", "Yes"],
              ["Low Green", "No", "The Ministry’s guide does not say", "Yes"],
              ["Red", "No", "No", "No"],
            ],
          },
          { type: "p", text: "For the start-up visas of a very small company, the Ministry also accepts green." },
        ],
      },
      {
        id: "wage",
        title: "The wage that counts",
        blocks: [
          {
            type: "table",
            caption: "Monthly wage of a Saudi employee",
            head: ["Counts as", "Until 24 April 2027", "From 25 April 2027", "From 25 April 2028"],
            rows: [
              ["One", "SAR 4,000", "SAR 5,000", "SAR 6,000"],
              ["Half", "SAR 3,000", "SAR 4,000", "SAR 5,000"],
              ["Nothing", "Less", "Less", "Less"],
            ],
          },
          {
            type: "p",
            text: "If you pay somebody SAR 4,000 today, they count as half in April. Put the raise in your budget now. The person only counts at all if the contract is [documented on Qiwa](/guides/qiwa-saudi-arabia).",
          },
        ],
      },
      {
        id: "jobs",
        title: "Jobs with a quota of their own",
        blocks: [
          { type: "p", text: "These apply on top of your band, so a company in High Green can still break them." },
          {
            type: "rows",
            items: [
              { name: "Marketing", text: "60% Saudis from 3 employees, at SAR 5,500 a month or more." },
              { name: "Sales", text: "60% from 3 employees." },
              { name: "Procurement", text: "70% from 3 employees." },
              {
                name: "Engineering",
                text: "30% from 5 engineers, at SAR 8,000 or more and accredited by the Council of Engineers.",
              },
              {
                name: "Accounting",
                text: "50% from 5 accountants, at SAR 6,000 with a degree or 4,500 with a diploma.",
              },
              { name: "Project management", text: "70% from 14 February 2027, if three or more people do it." },
              { name: "Finance", text: "50% from 23 May 2027, if two or more do." },
            ],
          },
          { type: "p", text: "Health and tourism have quotas too." },
        ],
      },
      {
        id: "fines",
        title: "What a mistake costs",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "SAR 3,000 to 10,000", text: "For each foreigner in a job reserved for Saudis." },
              { name: "SAR 2,000 to 6,000", text: "For each foreigner above a job quota." },
              {
                name: "SAR 5,000 to 15,000",
                text: "For each Saudi on the books who does not really work for you. GOSI can add its own fine.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does a part-time Saudi employee count?",
        a: "As half, for two employers at most, if the minimum wage for it is met.",
      },
      {
        q: "Is there a grace period for new companies?",
        a: "Other websites mention six months. We found no official source for it.",
      },
      {
        q: "What happens if I add another activity?",
        a: "If the new one has a higher target, the whole company moves up to it. Check that before you add it.",
      },
    ],
    sources: [
      nitaqat2026,
      nitaqatWages,
      nitaqat4000,
      contractCounting,
      quotaAdmin,
      quotaSales,
      quotaEngineering,
      quotaAccounting,
      quotaProjects,
      quotaFinance,
      labourFines,
      labourLawFull,
      tamimiNitaqat,
      kpmgActivity,
    ],
    related: ["work-visa-saudi-arabia", "qiwa-saudi-arabia", "gosi-registration-saudi-arabia"],
  },
  {
    slug: "work-visa-saudi-arabia",
    title: "Work visas in Saudi Arabia: how a company brings in staff",
    short: "Work visas",
    seo: {
      title: "Work Visa in Saudi Arabia: Employer’s Guide 2026",
      description:
        "What a company needs before it can request work visas, how many it can get, the checks on the employee, and the steps from request to residence permit.",
      primaryKeyword: "saudi work visa for employer",
    },
    teaser: "How many you can get, and what stops them",
    answer:
      "You request the visa on Qiwa, once your company’s own papers are in order. The employee’s degree and health are checked at home. After arrival you have 90 days to get the work permit and the iqama.",
    remember: { figure: "2 visas", text: "Plan with this many at the start. You get more as you hire Saudis." },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "company",
        title: "What the company needs first",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "A commercial registration that is confirmed and a file on [Qiwa](/guides/qiwa-saudi-arabia)" },
              { text: "No expired work permit, in any branch" },
              { text: "Wages paid on time and reported on Mudad" },
              {
                text: "Enough Saudi staff for [Medium Green](/guides/saudization-nitaqat-saudi-arabia). For the start-up visas of a very small company, the Ministry also accepts green",
              },
              { text: "No open labour violations, KPMG reports" },
              { text: "Money in the company’s Absher account" },
            ],
          },
          {
            type: "p",
            text: "The general manager is a case of their own. MISA has a separate service for the first senior visa. See [investor visa and iqama](/guides/investor-visa-saudi-arabia).",
          },
        ],
      },
      {
        id: "number",
        title: "How many you can get",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "In the establishment programme", text: "2 to start with." },
              { name: "Less than two years old", text: "Up to 5 instant visas." },
              { name: "Older", text: "Up to 50 a week." },
            ],
          },
          {
            type: "p",
            text: "Qiwa published these limits in June 2026, and KPMG and EY report the same numbers. Ask first whether your company is in the establishment programme. You also cannot get visas that would push you below your share of Saudis.",
          },
          {
            type: "p",
            text: "Get the job title and the nationality right the first time. KPMG reports that a visa cannot be changed once it is issued. You can cancel one you have not used, but a new one is a new request.",
          },
        ],
      },
      {
        id: "steps",
        title: "From the request to the iqama",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Check your band on Qiwa", detail: "Do it before you promise anybody a job." },
              {
                title: "Request the visa",
                detail: "With the job title, the nationality and the city where the person will apply.",
              },
              {
                title: "Sign the contract on Qiwa",
                detail: "In the Ministry’s standard form. The employee accepts it there.",
              },
              {
                title: "Have the degree and the health checked",
                detail:
                  "Managers, professionals and technicians prove their degree and experience before they travel. Skilled trades take a test. In 29 countries the medical has to be at a centre approved by the Gulf Health Council (Wafid).",
              },
              {
                title: "Collect the visa at the Saudi mission",
                detail:
                  "Each mission has its own list of papers, so ask for the current one. Some papers need [attestation](/guides/document-attestation-saudi-arabia).",
              },
              {
                title: "After arrival, get the work permit and the iqama",
                detail:
                  "Both within 90 days. Insure the person from the first day and register them with [GOSI](/guides/gosi-registration-saudi-arabia) by the end of the month.",
              },
            ],
          },
        ],
      },
      {
        id: "employee",
        title: "Who can get one",
        blocks: [
          {
            type: "p",
            text: "The employee has to be between 18 and 60. Experts, doctors and people the Minister names may be older. The job may not be one that is reserved for Saudis, and giving it another title does not help.",
          },
        ],
      },
      {
        id: "sister",
        title: "Borrowing somebody from a sister company",
        blocks: [
          {
            type: "p",
            text: "That needs a permit on Ajeer, even between a parent and its subsidiary. It can run for up to three years. Without it the fine is SAR 10,000 to 20,000 for each case.",
          },
          {
            type: "p",
            text: "A visit visa is for meetings and contracts, not for work. The rules also know a temporary work visa for 90 days, but it was suspended in 2025 and we found no notice that it is back.",
          },
        ],
      },
      {
        id: "refused",
        title: "Why a request is refused",
        blocks: [
          {
            type: "list",
            items: [
              "A permit or iqama of somebody you already employ has run out.",
              "Wages were late for several people.",
              "You are below your share of Saudis.",
              "Somebody of yours was found working for another employer.",
              "Something in the request was not true. That can block visas for up to five years.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Who pays for the visa?",
        a: "The company, by law. That includes the permit, the iqama, renewals, late fines and the ticket home. Charging the employee for any of it is a violation.",
      },
      {
        q: "Can a new company get visas straight away?",
        a: "Yes, once its registration, its Qiwa file, its Absher account and its Saudi staff are in order.",
      },
    ],
    sources: [
      hrsdVisaApply,
      hrsdVisas,
      labourRegs,
      labourAmend,
      kpmgVisaCaps,
      skillLevels,
      verification,
      wafid,
      fitnessRules,
      ajeerRules,
      tempVisas,
      tempVisaPause,
      labourFines,
      misaGuide,
      eyVisaCaps,
      gazetteVisaCaps,
      prWorkPermit,
    ],
    related: ["iqama-renewal-employers-saudi-arabia", "saudization-nitaqat-saudi-arabia", "qiwa-saudi-arabia"],
  },
  {
    slug: "iqama-renewal-employers-saudi-arabia",
    title: "Iqama for employers: first issue, renewal, transfer and exit",
    short: "Iqama for employees",
    seo: {
      title: "Iqama Renewal & Issue: Guide for Employers 2026",
      description:
        "How a company gets and renews the iqama for its staff, what it depends on, what happens when it expires, and the rules for changing employer and leaving.",
      primaryKeyword: "iqama renewal for employers",
    },
    teaser: "First issue, renewal and changing employer",
    answer:
      "The iqama is a foreign employee’s residence permit. You get the work permit first and then the iqama, both within 90 days of arrival. After that you renew both on time and keep the health insurance running. The company pays for all of it.",
    remember: { figure: "3 days", text: "Renew the iqama at least this long before it runs out." },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "first",
        title: "The first iqama",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Insure the employee from the first day",
                detail: "And the family: spouse, sons up to 25 and unmarried daughters who do not work.",
              },
              {
                title: "Get the work permit on Qiwa",
                detail: "Within 90 days of arrival. Without it there is no iqama.",
              },
              {
                title: "Get the iqama",
                detail:
                  "Within the same 90 days. After that there is a fine of SAR 500, according to press reports that quote the passport office.",
              },
            ],
          },
          {
            type: "p",
            text: "Until the work permit is issued, a new employee can move to another employer without asking you. That is one more reason not to leave it to the last week.",
          },
        ],
      },
      {
        id: "renew",
        title: "Renewing it",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "Work permit", text: "From 180 days before it runs out." },
              { name: "Iqama", text: "At the latest three days before." },
              { name: "For how long", text: "From 3 to 12 months at a time." },
              { name: "Health insurance", text: "No gap, or the renewal stops." },
            ],
          },
          {
            type: "p",
            text: "You cannot renew a work permit while the company is in the Red band of [Nitaqat](/guides/saudization-nitaqat-saudi-arabia), while its Qiwa file is inactive, or while a transfer or exit is open.",
          },
          {
            type: "p",
            text: "Each person has their own dates. We keep one list for the companies we look after and start well before each date.",
          },
        ],
      },
      {
        id: "late",
        title: "If you are late",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "Iqama, first time", text: "SAR 500." },
              { name: "Iqama, second time", text: "SAR 1,000." },
              { name: "Iqama, third time", text: "The employee can be deported." },
              { name: "Any work permit", text: "No new visas for the whole company." },
              {
                name: "Work permit, over three months",
                text: "Since July 2026 Qiwa may take the employee off your file. KPMG reports that you still owe the wages until that day.",
              },
            ],
          },
          {
            type: "p",
            text: "The iqama fines come from the passport office through the press. Absher shows the current amount.",
          },
        ],
      },
      {
        id: "move",
        title: "When an employee wants to leave you",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "You agree", text: "They can move at any time." },
              { name: "You do not agree", text: "They can move after 12 months in the Kingdom, with 90 days’ notice." },
              { name: "The permit, the iqama or the contract has run out", text: "They can move at once." },
              { name: "Wages are three months late", text: "The Ministry can approve the move." },
            ],
          },
          {
            type: "p",
            text: "The new employer sends an offer on Qiwa and the employee accepts it. If the contract simply ends, the person has 60 days to find a new employer or leave, the Saudi Gazette reports.",
          },
        ],
      },
      {
        id: "exit",
        title: "Going home for good",
        blocks: [
          {
            type: "p",
            text: "A final exit visa is normally valid for 60 days, KPMG reports, and staying longer costs SAR 1,000. Check the date printed on it.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Can I keep an employee’s passport?", a: "No. Keeping a passport or an iqama is a violation." },
      {
        q: "Can the employee pay for the iqama?",
        a: "No. The company pays for the iqama, the renewals and the late fines, by law.",
      },
      {
        q: "Can an employee’s wife or husband work here?",
        a: "Not on the family iqama alone. They transfer to an employer, or use an Ajeer permit in education or health.",
      },
    ],
    sources: [
      hrsdPermits,
      labourRegs,
      labourAmend,
      labourFines,
      hrsdTransfer,
      ajeerPermits,
      healthCover,
      iqamaFirst,
      iqamaLate,
      iqamaQuarterly,
      kpmgExpired,
      kpmgExit,
      reentryBan,
      sixtyDays,
      misaGuide,
    ],
    related: ["work-visa-saudi-arabia", "qiwa-saudi-arabia", "company-renewal-calendar-saudi-arabia"],
  },
  {
    slug: "qiwa-saudi-arabia",
    title: "Qiwa for a new company: account, contracts and permits",
    short: "Qiwa",
    seo: {
      title: "Qiwa for Companies: Account, Contracts, Permits",
      description:
        "How a new company gets onto Qiwa, how employment contracts are documented there, what it takes to issue permits and visas, and what blocks the account.",
      primaryKeyword: "qiwa for companies",
    },
    teaser: "Contracts, permits and blocked accounts",
    answer:
      "Qiwa is the Ministry of Human Resources’ website for everything to do with staff. You make every contract there, and the employee accepts it. Work permits, visas and transfers run through it too, and one expired permit can stop new visas and transfers.",
    remember: {
      figure: "90%",
      text: "Every contract has to be documented on Qiwa. If fewer than this share are, the Ministry can limit what your account can do.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "account",
        title: "Getting onto Qiwa",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Get the commercial registration",
                detail:
                  "Qiwa says a new company appears by itself under its number. If yours does not, it can be added by hand.",
              },
              {
                title: "Activate the labour file",
                detail:
                  "With foreign owners you need the MISA registration, the commercial registration and the number of your request to open the file.",
              },
              {
                title: "Give two people access",
                detail: "Each user needs a yearly subscription. Remove people when they leave.",
              },
            ],
          },
          {
            type: "p",
            text: "Can a foreigner run the account? We found no official text that settles it. For some services MISA asks for a registered Saudi representative, so plan to have one.",
          },
        ],
      },
      {
        id: "contracts",
        title: "Contracts",
        blocks: [
          {
            type: "p",
            text: "You write the contract on Qiwa in the Ministry’s standard form. The employee accepts it, refuses it or asks for a change from their own account. You may add clauses that do not conflict with the law. Contracts with foreign staff always have an end date.",
          },
          {
            type: "note",
            title: "Write down only what you will pay",
            text: "A documented contract now works like a court order for the wage. If a full wage is 30 days late, or part of one 90 days late, the employee can enforce it on Najiz without a labour case first. You then have five days to pay or object.",
          },
        ],
      },
      {
        id: "wages",
        title: "Wages",
        blocks: [
          {
            type: "p",
            text: "You pay by bank transfer and upload the file to a second website, Mudad, within 30 days. Until March 2025 it was 60 days, and many websites still say so. Mudad compares the payment with the wage you gave [GOSI](/guides/gosi-registration-saudi-arabia), so the two have to match.",
          },
        ],
      },
      {
        id: "check",
        title: "What Qiwa checks",
        blocks: [
          {
            type: "rows",
            items: [
              {
                name: "For a work permit",
                text: "An active company outside the Red band, and a job that is not reserved for Saudis.",
              },
              {
                name: "For a work visa",
                text: "A confirmed commercial registration, no expired permit anywhere in the company, wages reported and enough Saudi staff for Medium Green. Green can be enough for the start-up visas of a very small company.",
              },
              {
                name: "To take on somebody who already works here",
                text: "The same papers in order, and your share of Saudis met. You send an offer and the person accepts it. Their present employer is told, not asked.",
              },
            ],
          },
          {
            type: "p",
            text: "More on [work visas](/guides/work-visa-saudi-arabia), the [iqama](/guides/iqama-renewal-employers-saudi-arabia) and [Saudization](/guides/saudization-nitaqat-saudi-arabia).",
          },
        ],
      },
      {
        id: "blocked",
        title: "If your account is blocked",
        blocks: [
          { type: "p", text: "Look for one of these:" },
          {
            type: "checklist",
            items: [
              { text: "The commercial registration was not confirmed on time" },
              { text: "A work permit has run out, in any branch" },
              { text: "Wages were paid late or not reported" },
              { text: "Too few contracts are documented" },
              { text: "The company is in the Red band, or in Low Green and asking for visas" },
            ],
          },
          { type: "p", text: "We go through this list every month for the companies we look after." },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a contract on Qiwa compulsory?",
        a: "Yes. The Labour Law asks for it, and there is a fine for each employee without one.",
      },
      {
        q: "Does a Saudi employee count without a Qiwa contract?",
        a: "No. Since 15 April 2026 only documented contracts count towards Saudization.",
      },
    ],
    sources: [
      hrsdContracts,
      labourLawFull,
      contractRate,
      contractCounting,
      contractEnforce,
      clydeContract,
      hrsdPermits,
      hrsdVisas,
      hrsdTransfer,
      hrsdWages,
      wages30,
      labourFines,
      misaGuide,
    ],
    related: ["work-visa-saudi-arabia", "gosi-registration-saudi-arabia", "saudization-nitaqat-saudi-arabia"],
  },
  {
    slug: "gosi-registration-saudi-arabia",
    title: "GOSI registration for employers in Saudi Arabia",
    short: "GOSI",
    seo: {
      title: "GOSI Registration for Employers (2026 Rates)",
      description:
        "When a company registers with GOSI, what it pays for Saudi and foreign staff in 2026, the monthly deadlines, and why the GOSI certificate matters.",
      primaryKeyword: "gosi registration saudi arabia",
    },
    teaser: "What each employee costs you",
    answer:
      "GOSI is the social insurance that every employer pays into, even with one employee. You register the company within 10 days of your first hire. For a foreign employee you pay 2% of the wage, and for a Saudi first insured since July 2024, 12.75%.",
    remember: {
      figure: "Day 15",
      text: "of each month, last month’s contributions are due. Every month you are late adds 2%.",
    },
    reviewed: "2026-12-24",
    published: "2026-12-24",
    sections: [
      {
        id: "cost",
        title: "What it costs you",
        blocks: [
          {
            type: "bands",
            items: [
              {
                label: "Foreign employee",
                figure: "2%",
                text: "You pay it, for accidents at work. Nothing comes off the wage.",
              },
              {
                label: "Saudi, first insured since July 2024",
                figure: "12.75%",
                text: "The employee pays another 10.75%. Your share goes up to 13.25% in July 2027 and 13.75% in July 2028.",
              },
              { label: "Saudi, insured before that", figure: "11.75%", text: "The employee pays another 9.75%." },
            ],
          },
          {
            type: "p",
            text: "So ask a Saudi candidate when they were first insured before you make an offer. It changes your cost.",
          },
          {
            type: "p",
            text: "The percentage is taken from the basic wage, with commission, plus the housing allowance, up to SAR 45,000 a month. If you give the employee a home instead, it counts as two months’ basic wage.",
          },
        ],
      },
      {
        id: "register",
        title: "Registering",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Open the company’s file", detail: "Within 10 days of your first hire." },
              {
                title: "Name the person who runs the account",
                detail:
                  "To change that person later, a company with foreign owners needs its MISA registration, its commercial registration and a letter certified by the Chamber of Commerce.",
              },
              {
                title: "Enter each employee and the wage",
                detail:
                  "By the last day of the month they start. For somebody from abroad, that is the month they arrive.",
              },
              {
                title: "Check that the wage is the same everywhere",
                detail: "In GOSI, in the [Qiwa contract](/guides/qiwa-saudi-arabia) and in the bank transfer.",
              },
            ],
          },
          {
            type: "p",
            text: "GOSI may already show the name of somebody who has just arrived. That does not mean you have registered them. You still have to enter the wage.",
          },
        ],
      },
      {
        id: "month",
        title: "Every month",
        blocks: [
          {
            type: "rows",
            items: [
              { name: "Day 15", text: "Pay last month’s contributions, yours and the employee’s." },
              { name: "Last day", text: "Report who started, who left and whose wage changed." },
              { name: "Within 10 days", text: "Report a new activity, legal form or company details." },
            ],
          },
          {
            type: "p",
            text: "Mistakes can cost up to SAR 50,000, counted for each employee. They are also hard to repair, because a missed month can no longer be added later, except for the pension, and then for two years at most.",
          },
        ],
      },
      {
        id: "certificate",
        title: "The certificate",
        blocks: [
          {
            type: "p",
            text: "It shows that you are registered and have paid. You are asked for it when you bid for a public tender or claim money from the state, change or cancel the commercial registration, recruit from abroad, or close the company.",
          },
          { type: "p", text: "A company without staff can get one that says the rules do not apply to it." },
        ],
      },
      {
        id: "buy",
        title: "If you buy a company",
        blocks: [
          {
            type: "p",
            text: "Unpaid GOSI stays with the business, and you answer for it together with the seller. Ask for the certificate before you sign.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How long do I have to register a new employee?",
        a: "Until the last day of the month they start. Other guides say 15 days, but that is the date for the payment.",
      },
      {
        q: "Is the rate for Saudis 21.5%?",
        a: "Only for people insured before July 2024, with both shares added up. For newer ones it is 23.5% today.",
      },
    ],
    sources: [socialInsuranceLaw, gosiRegs, gosiLeaflet, pwcSocial, misaGuide],
    related: ["qiwa-saudi-arabia", "saudization-nitaqat-saudi-arabia", "company-renewal-calendar-saudi-arabia"],
  },
];
