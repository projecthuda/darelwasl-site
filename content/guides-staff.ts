import type { Guide } from "./types";
import {
  ajeerPermits,
  ajeerRules,
  clydeContract,
  contractCounting,
  contractEnforce,
  contractRate,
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
  iqamaFirst,
  iqamaLate,
  iqamaQuarterly,
  kpmgActivity,
  kpmgExit,
  kpmgExpired,
  kpmgVisaCaps,
  labourAmend,
  labourFines,
  labourLawFull,
  labourRegs,
  misaGuide,
  nitaqat2026,
  nitaqat4000,
  nitaqatWages,
  prWorkPermit,
  pwcSocial,
  quotaAccounting,
  quotaAdmin,
  quotaEngineering,
  quotaFinance,
  quotaProjects,
  quotaSales,
  reentryBan,
  sixtyDays,
  skillLevels,
  socialInsuranceLaw,
  tamimiNitaqat,
  tempVisaPause,
  tempVisas,
  verification,
  wafid,
  wages30,
} from "./guide-sources";

/** Staff: social insurance, Qiwa, Saudization, work visas and residence permits. */

export const gosi: Guide = {
  slug: "gosi-registration-saudi-arabia",
  title: "GOSI registration for employers in Saudi Arabia",
  short: "GOSI",
  seo: {
    title: "GOSI Registration for Employers (2026 Rates)",
    description:
      "When a company registers with GOSI, what it pays for Saudi and foreign staff in 2026, the monthly deadlines, and why the GOSI certificate matters.",
    primaryKeyword: "gosi registration saudi arabia",
  },
  answer:
    "GOSI is the social insurance every employer in Saudi Arabia pays into. You register the company within 10 days of taking on your first employee, and each new person by the end of the month they start. For foreign staff the company pays 2% of the wage. For a Saudi who was first insured on or after 3 July 2024, the company pays 12.75% and the employee 10.75%.",
  keyPoints: [
    "One employee is enough. There is no minimum size.",
    "Foreign staff are covered too, for accidents at work. Nothing is taken from their wage.",
    "Contributions are due in the first 15 days of the next month.",
    "The rate for new Saudi employees goes up each July until 2028.",
    "Without a GOSI certificate, tenders, recruitment from abroad and changes to the commercial registration stop.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "rates",
      title: "What it costs",
      blocks: [
        {
          type: "table",
          caption: "GOSI contributions in December 2026, as a share of the insured wage",
          head: ["Employee", "Company pays", "Employee pays"],
          rows: [
            ["Foreign employee", "2%", "Nothing"],
            ["Saudi, first insured on or after 3 July 2024", "12.75%", "10.75%"],
            ["Saudi who was insured before that date", "11.75%", "9.75%"],
          ],
        },
        {
          type: "p",
          text: "The insured wage is the basic wage, commission included, plus the housing allowance, up to SAR 45,000 a month. If you provide the housing yourself, it counts as two months’ basic wage.",
        },
        {
          type: "p",
          text: "For Saudis under the new law the company’s share goes to 13.25% from July 2027 and 13.75% from July 2028. So before you make an offer, ask when the person was first insured. It changes your cost.",
        },
      ],
    },
    {
      id: "register",
      title: "Registering the company and each employee",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Open the company’s file",
              detail:
                "Within 10 days of the point where the rules apply to you. An employer is someone with at least one worker, so for a new company we read that as the first employee.",
            },
            {
              title: "Name who manages the account",
              detail:
                "For a company with foreign owners, changing that person takes the investment registration, the commercial registration and a letter certified by the Chamber of Commerce.",
            },
            {
              title: "Enter each employee and their wage",
              detail:
                "At once, and at the latest by the last day of the month they start. For someone recruited from abroad, the start is the day they enter the Kingdom.",
            },
            {
              title: "Check the wage against the contract",
              detail:
                "The wage in GOSI, in the [Qiwa contract](/guides/qiwa-saudi-arabia) and in the bank transfer has to match.",
            },
          ],
        },
        {
          type: "note",
          title: "An open file is not a registered employee",
          text: "GOSI may receive the name of a new arrival from other systems. You still have to enter the wage by the end of the month.",
        },
      ],
    },
    {
      id: "monthly",
      title: "The monthly routine",
      blocks: [
        {
          type: "table",
          caption: "GOSI deadlines for employers",
          head: ["What", "By when"],
          rows: [
            ["Pay last month’s contributions, both shares", "Day 15 of the month"],
            ["Report new staff, leavers and wage changes", "Last day of the month it happens"],
            ["Report a new activity, legal form or company details", "Within 10 days"],
          ],
        },
        {
          type: "p",
          text: "Late payment adds 2% for each month or part of a month. Other breaches can bring a fine of up to SAR 50,000, counted per employee.",
        },
        {
          type: "p",
          text: "Missed registrations are hard to repair. Under the new law a worker can no longer be entered for past months, except in the pension branch, and there for two years at most.",
        },
      ],
    },
    {
      id: "certificate",
      title: "The GOSI certificate",
      blocks: [
        {
          type: "p",
          text: "The certificate shows that everything is filed and paid. Government bodies must ask for it in these cases:",
        },
        {
          type: "list",
          items: [
            "when you bid for a public tender or claim a payment from the state",
            "when you change or cancel a commercial registration",
            "when you recruit from abroad",
            "when the company is being closed",
          ],
        },
        {
          type: "p",
          text: "A company that has no employees yet can get a certificate that says the rules do not apply to it.",
        },
      ],
    },
    {
      id: "buying",
      title: "If you buy an existing company",
      blocks: [
        {
          type: "p",
          text: "GOSI debts stay with the business. On a sale, a merger or a change of legal form, the old and the new employer both answer for them. Ask for the certificate before you sign.",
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
            "“You have 15 days to register an employee.” The 15 days are for payment. The employee has to be entered by the end of the month they start.",
            "“The rate for Saudis is 21.5%.” That is right for people insured before July 2024. For new entrants the total is 23.5% today.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do I register with GOSI if I only employ foreigners?",
      a: "Yes. Cover for accidents at work is compulsory for every worker, whatever their nationality. The company pays 2% and nothing is taken from the wage.",
    },
    {
      q: "How long do I have to register a new employee?",
      a: "Until the last day of the month they start. The company itself registers within 10 days.",
    },
    {
      q: "What salary is GOSI worked out on?",
      a: "Basic wage plus housing allowance, up to SAR 45,000 a month. Commission counts as part of the basic wage.",
    },
    {
      q: "What happens if I pay late?",
      a: "You owe 2% more for every month or part of a month, and you cannot get the GOSI certificate until you are up to date.",
    },
  ],
  sources: [socialInsuranceLaw, gosiRegs, gosiLeaflet, pwcSocial, misaGuide],
  related: ["qiwa-saudi-arabia", "saudization-nitaqat-saudi-arabia", "company-renewal-calendar-saudi-arabia"],
};

export const qiwa: Guide = {
  slug: "qiwa-saudi-arabia",
  title: "Qiwa for a new company: account, contracts and permits",
  short: "Qiwa",
  seo: {
    title: "Qiwa for Companies: Account, Contracts, Permits",
    description:
      "How a new company gets onto Qiwa, how employment contracts are documented there, what it takes to issue permits and visas, and what blocks the account.",
    primaryKeyword: "qiwa for companies",
  },
  answer:
    "Qiwa is the Ministry of Human Resources’ platform for everything to do with staff: contracts, work permits, visas and transfers. A company appears on it after its commercial registration. Every employment contract has to be documented there and accepted by the employee, and new visas and transfers stop if one permit has expired or wages are not reported.",
  keyPoints: [
    "Contracts are created on Qiwa and count once the employee accepts them.",
    "Every contract has to be documented. Below 90%, the Ministry can limit your services.",
    "An employee can enforce unpaid wages directly from a documented contract.",
    "Wages are reported on Mudad, within 30 days.",
    "One expired work permit can block new visas for the whole company.",
  ],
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
              title: "Commercial registration first",
              detail:
                "Qiwa says a new company should appear by itself under its national number. If it does not, it can be added by hand.",
            },
            {
              title: "Activate the labour file",
              detail:
                "For companies with foreign owners, MISA’s guide lists a service for this. It needs the investment registration, the commercial registration and the number of the file-opening request.",
            },
            {
              title: "Name the people who use the account",
              detail: "Each user has a personal subscription for a year. Remove people when they leave.",
            },
          ],
        },
        {
          type: "note",
          title: "Can a foreigner run the account?",
          text: "We found no official text that settles it. MISA’s guide asks for a registered Saudi representative for some services, such as updating company data. Plan to have one.",
        },
      ],
    },
    {
      id: "contracts",
      title: "Employment contracts",
      blocks: [
        {
          type: "p",
          text: "The company creates the contract on Qiwa in the Ministry’s standard form. The employee accepts it, refuses it or asks for a change in their own account. You may add clauses that do not conflict with the law. Contracts with foreign staff are for a fixed term.",
        },
        {
          type: "p",
          text: "The Ministry measures how many of your contracts are documented. The required share rose to 90% at the end of June 2026. Below that, access to services can be limited. There is also a fine for each employee without a documented contract.",
        },
        {
          type: "p",
          text: "Since 15 April 2026 a Saudi employee counts towards [Saudization](/guides/saudization-nitaqat-saudi-arabia) only if the contract is on Qiwa.",
        },
        { type: "h3", text: "The contract can now be enforced" },
        {
          type: "p",
          text: "A documented contract with an execution number from the Ministry of Justice works like a court order for the wage. If the full wage is 30 days late, or part of it 90 days late, the employee can file on Najiz without a labour case first. The company then has five days to pay or object. So write only wages and allowances into the contract that you will really pay.",
        },
      ],
    },
    {
      id: "permits",
      title: "Permits, visas and transfers",
      blocks: [
        {
          type: "table",
          caption: "What Qiwa checks before it lets you go ahead",
          head: ["What you want", "What has to be in order"],
          rows: [
            [
              "Issue or renew a work permit",
              "Active company, not in the Red band, and a job that is not reserved for Saudis",
            ],
            [
              "Request work visas",
              "Valid commercial registration, no expired permit anywhere in the company, wages reported, Medium Green or better. Green can be enough for the start-up visas of a very small company",
            ],
            [
              "Take on someone from another employer",
              "Valid commercial registration and permits, wages reported, the Saudization target met",
            ],
          ],
        },
        {
          type: "p",
          text: "To hire someone who already works in Saudi Arabia, you send an offer on Qiwa and the person accepts it. When the conditions are met, the present employer is informed, not asked. More on this in our guides to [work visas](/guides/work-visa-saudi-arabia) and the [iqama](/guides/iqama-renewal-employers-saudi-arabia).",
        },
      ],
    },
    {
      id: "wages",
      title: "Reporting wages on Mudad",
      blocks: [
        {
          type: "p",
          text: "Wages are paid by bank transfer and reported on a second platform, Mudad. The company needs its Ministry file, its [GOSI](/guides/gosi-registration-saudi-arabia) file, a bank account of its own and bank accounts for its staff. Mudad compares the payments with the wages in GOSI.",
        },
        {
          type: "p",
          text: "The file has to be uploaded within 30 days. Until March 2025 it was 60, and many websites still say so.",
        },
      ],
    },
    {
      id: "blocked",
      title: "What blocks the account",
      blocks: [
        {
          type: "checklist",
          items: [
            { text: "The commercial registration was not confirmed on time" },
            { text: "One work permit has expired, in any branch" },
            { text: "Wages were not reported, or paid late" },
            { text: "Too few contracts are documented" },
            { text: "The company is in the Red band, or in Low Green when it asks for visas" },
          ],
        },
        {
          type: "p",
          text: "We go through this list every month for the companies we look after. See [PRO and GRO services](/saudi/pro-services).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does my company need Qiwa?",
      a: "Yes, if it employs anyone. Employment contracts must be documented there, and work permits, visas and transfers run through it.",
    },
    {
      q: "How do I open a Qiwa account for a new company?",
      a: "Get the commercial registration first. The company should then appear under its national number, or can be added by hand. Foreign-owned companies also activate the labour file with their investment registration.",
    },
    {
      q: "Is a Qiwa contract compulsory?",
      a: "Yes. The Labour Law requires the contract to be documented, and there is a fine for each employee without one.",
    },
    {
      q: "Does the present employer have to agree to a transfer?",
      a: "Not when the conditions are met: the employee accepts the offer on Qiwa and the present employer is informed.",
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
  authorities: ["qiwa", "hrsd"],
  related: ["saudization-nitaqat-saudi-arabia", "gosi-registration-saudi-arabia", "work-visa-saudi-arabia"],
};

export const saudization: Guide = {
  slug: "saudization-nitaqat-saudi-arabia",
  title: "Saudization and Nitaqat: what a foreign-owned company has to do",
  short: "Saudization and Nitaqat",
  seo: {
    title: "Saudization & Nitaqat Rules for Companies 2026",
    description:
      "How many Saudis a foreign-owned company needs, how Nitaqat bands work, the wage that counts now and from April 2027, and which jobs are reserved.",
    primaryKeyword: "saudization nitaqat requirements",
  },
  answer:
    "Every company in Saudi Arabia has to employ a share of Saudis, whoever owns it. The programme that measures this is called Nitaqat. Your activity and your headcount set the target, and your band decides whether you can bring in staff from abroad. Aim for Medium Green or better, and plan for at least one Saudi employee from the start.",
  keyPoints: [
    "Foreign ownership brings no exemption.",
    "New work visas need Medium Green or better. For the start-up visas of a very small company, the Ministry also accepts green.",
    "A Saudi employee counts in full from SAR 4,000 a month. From 25 April 2027 it takes SAR 5,000.",
    "Some jobs are reserved for Saudis, whatever your band. That includes HR, reception and secretarial jobs.",
    "Only Saudis with a documented contract on Qiwa are counted.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "bands",
      title: "What each band lets you do",
      blocks: [
        {
          type: "table",
          caption: "Nitaqat bands and what they allow",
          head: ["Band", "New visas", "Hire from other employers", "Renew work permits"],
          rows: [
            ["Platinum, High Green, Medium Green", "Yes", "Yes", "Yes"],
            ["Low Green", "No", "Not stated in the guide", "Yes"],
            ["Red", "No", "No", "No"],
          ],
        },
        {
          type: "p",
          text: "So the useful target for a company that wants to grow is Medium Green, not just green.",
        },
      ],
    },
    {
      id: "how-many",
      title: "How many Saudis you need",
      blocks: [
        {
          type: "p",
          text: "The share is worked out from a formula. It depends on your activity and grows with the size of the company, and for many activities it rises each year until 2028. This is what it means for a company with ten employees that wants to be Medium Green:",
        },
        {
          type: "table",
          caption: "Medium Green for a company of ten, in 2026 (our calculation from the Ministry’s formula)",
          head: ["Nitaqat activity", "Share", "Saudis among ten"],
          rows: [
            ["Business services", "45%", "5"],
            ["IT solutions", "37.9%", "4"],
            ["Wholesale and retail", "33.4%", "4"],
            ["Manufacturing", "26.2%", "3"],
            ["Construction", "15.3%", "2"],
          ],
        },
        {
          type: "p",
          text: "Very small companies are treated differently, and sources describe the rule in different words. In practice: plan for at least one Saudi employee from the start. With more than five staff, check your exact figure in the calculator on Qiwa before you hire.",
        },
      ],
    },
    {
      id: "wage",
      title: "The wage that counts",
      blocks: [
        {
          type: "table",
          caption: "Monthly wage of a Saudi employee, and how the person counts",
          head: ["Counts as", "Until 24 April 2027", "From 25 April 2027", "From 25 April 2028"],
          rows: [
            ["One", "SAR 4,000 or more", "SAR 5,000 or more", "SAR 6,000 or more"],
            ["Half", "SAR 3,000 to 3,999", "SAR 4,000 to 4,999", "SAR 5,000 to 5,999"],
            ["Nothing", "Less than SAR 3,000", "Less than SAR 4,000", "Less than SAR 5,000"],
          ],
        },
        {
          type: "p",
          text: "The higher amounts come from a ministerial decision of 25 October 2026. If you pay a Saudi employee SAR 4,000 today, that person will count as half in April 2027. Put it in next year’s budget.",
        },
        {
          type: "p",
          text: "A part-time employee counts as half, for two employers at most, if the minimum wage for it is met. The contract has to be [documented on Qiwa](/guides/qiwa-saudi-arabia) in every case.",
        },
      ],
    },
    {
      id: "jobs",
      title: "Jobs with their own quota",
      blocks: [
        {
          type: "p",
          text: "Some professions have a quota of their own. It applies whatever your band is, and there are separate fines. A company can be High Green and still break it.",
        },
        {
          type: "table",
          caption: "Profession quotas that matter most to a new office",
          head: ["Jobs", "Saudis", "Applies from"],
          rows: [
            [
              "HR, reception, secretary, data entry, translation, government relations and other office support",
              "100%",
              "The first such employee",
            ],
            ["Marketing", "60%, from SAR 5,500 a month", "3 employees"],
            ["Sales", "60%", "3 employees"],
            ["Procurement", "70%", "3 employees"],
            [
              "Engineering",
              "30%, from SAR 8,000 a month and accredited by the Saudi Council of Engineers",
              "5 engineers",
            ],
            ["Accounting", "50%, from SAR 6,000 a month with a degree or SAR 4,500 with a diploma", "5 accountants"],
          ],
        },
        {
          type: "p",
          text: "More is coming: 70% in project management from 14 February 2027, for companies with three or more people in such jobs, and 50% in finance jobs from 23 May 2027, for two or more. Health professions and tourism have quotas of their own.",
        },
        {
          type: "note",
          title: "Your first office hires",
          text: "Since 4 October 2026 a receptionist, a secretary or an HR officer has to be Saudi, even in a company of three people. Plan the first Saudi hire around one of these jobs.",
        },
      ],
    },
    {
      id: "fines",
      title: "What it costs to get it wrong",
      blocks: [
        {
          type: "list",
          items: [
            "A foreign employee in a job reserved for Saudis: SAR 3,000 to 10,000 each, depending on the size of the company.",
            "Missing a profession quota: SAR 2,000 to 6,000 for each foreign employee above the limit.",
            "Registering a Saudi who does not really work for you: SAR 5,000 to 15,000 each. GOSI can fine it as well.",
          ],
        },
        {
          type: "p",
          text: "Adding an activity with a higher target puts the whole company on the higher rate. KPMG also reports that Qiwa refuses a change of activity if it would break the limits on the mix of nationalities. Check both first.",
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
            "“SAR 4,000 is enough.” Only until 24 April 2027.",
            "“If you are green, you have done your part.” The job quotas apply on top.",
            "“New companies have six months’ grace.” We found no official source for a general grace period.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does Saudization apply to 100% foreign-owned companies?",
      a: "Yes. The Labour Law covers every company, and Nitaqat makes no exception for foreign owners. Activity and headcount set the target.",
    },
    {
      q: "How many Saudis do I need to hire?",
      a: "It depends on the activity and the size. A business services company of ten needs about 45%, so five Saudis, for Medium Green in 2026. Plan for at least one from the start.",
    },
    {
      q: "What must a Saudi earn to count in Nitaqat?",
      a: "SAR 4,000 a month to count as one until 24 April 2027. Then SAR 5,000, and SAR 6,000 from 25 April 2028.",
    },
    {
      q: "What happens in the Red band?",
      a: "No new visas, no transfers in, and no new or renewed work permits. Permits that run out in the meantime cannot be extended.",
    },
    {
      q: "Which jobs are only for Saudis?",
      a: "Since October 2026, 69 office support titles, among them HR specialist, receptionist, secretary and government relations clerk. The first such employee already has to be Saudi. Other jobs are reserved as well, such as cashier and private security guard.",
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
  authorities: ["hrsd"],
  related: ["work-visa-saudi-arabia", "qiwa-saudi-arabia", "gosi-registration-saudi-arabia"],
};

export const workVisa: Guide = {
  slug: "work-visa-saudi-arabia",
  title: "Work visas in Saudi Arabia: how a company brings in staff",
  short: "Work visas",
  seo: {
    title: "Work Visa in Saudi Arabia: Employer’s Guide 2026",
    description:
      "What a company needs before it can request work visas, how many it can get, the checks on the employee, and the steps from request to residence permit.",
    primaryKeyword: "saudi work visa for employer",
  },
  answer:
    "A company requests work visas on Qiwa. It needs a valid commercial registration, no expired work permits, wages reported on time and enough Saudi employees to be Medium Green. The employee then passes a check of their qualifications and a medical, gets the visa at the Saudi mission, and needs a work permit and an iqama within 90 days of arrival.",
  keyPoints: [
    "A company under two years old can get up to five instant visas, according to KPMG and EY.",
    "The number depends on your Saudization, not on the size of your office.",
    "Degrees are checked before arrival, now for 160 countries.",
    "The company pays for the visa, the permits and the ticket home. It may not pass this on.",
    "Using a sister company’s employee needs an Ajeer permit.",
  ],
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
            { text: "A valid commercial registration and an active file on [Qiwa](/guides/qiwa-saudi-arabia)" },
            { text: "No expired work permit in any branch" },
            { text: "Wages paid on time and reported on Mudad" },
            {
              text: "Medium Green or better in [Nitaqat](/guides/saudization-nitaqat-saudi-arabia). For the start-up visas of a very small company, the Ministry also accepts green",
            },
            { text: "Enough balance in the company’s Absher account" },
            { text: "No open labour violations, and a work location entered for each employee, KPMG reports" },
          ],
        },
        {
          type: "p",
          text: "The general manager is a separate case. MISA has its own service for the first senior visa of a foreign-owned company. See [investor visa and iqama](/guides/investor-visa-saudi-arabia).",
        },
      ],
    },
    {
      id: "how-many",
      title: "How many visas you can get",
      blocks: [
        {
          type: "p",
          text: "A company cannot get visas that would push it below its required share of Saudis. Since June 2026 there are also limits by age of the company. Qiwa published them, and KPMG, EY and the Saudi Gazette report the same numbers. Ask first whether your company is in the establishment programme, because then you start with two:",
        },
        {
          type: "table",
          caption: "Instant work visas since June 2026",
          head: ["Company", "Limit"],
          rows: [
            ["Less than two years old", "Up to 5"],
            ["Older", "Up to 50 a week"],
            ["In the establishment programme", "2 to start with, more as you hire Saudis"],
          ],
        },
        {
          type: "p",
          text: "KPMG reports that a visa cannot be changed after it is issued, so the job title and the nationality have to be right the first time. MISA lists one exception: a senior employee who lives outside their home country can have the place of arrival changed. An unused visa can be cancelled, but a new one is a new request.",
        },
      ],
    },
    {
      id: "employee",
      title: "What is checked about the employee",
      blocks: [
        {
          type: "list",
          items: [
            "Age: from 18 to 60. Experts, doctors and cases the Minister names may be older.",
            "Job: not one that is reserved for Saudis, and not a different title to get around that.",
            "Degree and experience: verified before arrival for managers, professionals and technicians. Skilled trades take a test instead.",
            "Health: in 29 countries the examination has to be at a centre accredited by the Gulf Health Council, known as Wafid.",
            "Fitness for the job: a medical check before employment has been compulsory since spring 2026.",
          ],
        },
        {
          type: "p",
          text: "Each work permit is also classed as high-skill, skilled or basic, from the job, the qualification, the experience, the wage and the age. Qiwa does this by itself, and you can ask for a correction.",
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
            {
              title: "Check band and quota",
              detail: "On Qiwa, before you promise anyone a job.",
            },
            {
              title: "Request the visa",
              detail: "With the job title, the nationality and the city where the person applies.",
            },
            {
              title: "Sign and document the contract",
              detail: "In the standard form on Qiwa.",
            },
            {
              title: "Verification and medical",
              detail:
                "In the home country. The papers may need [attestation](/guides/document-attestation-saudi-arabia).",
            },
            {
              title: "Visa at the Saudi mission",
              detail: "Each mission has its own list of papers. Ask for the current one.",
            },
            {
              title: "Arrival, work permit, iqama",
              detail:
                "Both within 90 days. Register the person with [GOSI](/guides/gosi-registration-saudi-arabia) in the month they arrive, and insure them from the first day.",
            },
          ],
        },
      ],
    },
    {
      id: "borrow",
      title: "Short jobs and staff from a sister company",
      blocks: [
        {
          type: "p",
          text: "Ajeer is the legal way to have another company’s employee work at your site. Since 25 January 2026 the rules expressly cover parent and subsidiary companies too. The arrangement is documented on Ajeer and can run for up to three years. Without it, each case costs SAR 10,000 to 20,000.",
        },
        {
          type: "p",
          text: "A temporary work visa for 90 days exists in the rules, but it was suspended in 2025 and we found no notice that this has ended. Check before you plan with it. A visit visa is for meetings and contracts, not for work.",
        },
      ],
    },
    {
      id: "refused",
      title: "Why requests are refused",
      blocks: [
        {
          type: "list",
          items: [
            "Permits or iqamas of existing staff were not renewed.",
            "Wages were late for several employees.",
            "The company is below its Saudization target.",
            "Staff were found working for someone else.",
            "The request contained false information. That can stop visas for up to five years.",
          ],
        },
        {
          type: "p",
          text: "The company pays for recruitment, permits, renewals and late fines. Charging any of it to the employee is a violation of its own.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can a new company get work visas straight away?",
      a: "Yes, once its commercial registration, Qiwa file, Absher account and Saudization are in order. KPMG and EY report a limit of five instant visas for a company under two years old. In the establishment programme it starts with two. Plan with two.",
    },
    {
      q: "Is there an age limit for a Saudi work visa?",
      a: "Yes: from 18 to 60. Experts, doctors and cases named by the Minister are exempt from the upper limit.",
    },
    {
      q: "What is professional verification?",
      a: "A check of degrees and experience before arrival, for managers, professionals and technicians. It covers 160 countries. Skilled trades take a test instead.",
    },
    {
      q: "Can my employee work for my other company?",
      a: "Only with an Ajeer permit or after a transfer. That now includes parent and subsidiary companies.",
    },
    {
      q: "Who pays for the work visa?",
      a: "The company. The law also puts the work permit, the iqama, renewals, late fines and the ticket home on the employer.",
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
  authorities: ["hrsd"],
  related: ["iqama-renewal-employers-saudi-arabia", "saudization-nitaqat-saudi-arabia", "investor-visa-saudi-arabia"],
};

export const iqama: Guide = {
  slug: "iqama-renewal-employers-saudi-arabia",
  title: "Iqama for employers: first issue, renewal, transfer and exit",
  short: "Iqama for employees",
  seo: {
    title: "Iqama Renewal & Issue: Guide for Employers 2026",
    description:
      "How a company gets and renews the iqama for its staff, what it depends on, what happens when it expires, and the rules for changing employer and leaving.",
    primaryKeyword: "iqama renewal for employers",
  },
  answer:
    "The iqama is the residence permit of a foreign employee. The company gets the work permit first and then the iqama, both within 90 days of arrival. After that it renews both on time, for three to twelve months at a go, and keeps the health insurance running. The company pays for all of it.",
  keyPoints: [
    "Order: health insurance and work permit, then the iqama.",
    "Renew the iqama at least three days before it expires.",
    "A second late renewal costs more. After a third, the employee can be deported.",
    "Since July 2026 a work permit that is three months out of date can end the employment on Qiwa.",
    "After 12 months an employee can change employer with 90 days’ notice.",
  ],
  reviewed: "2026-12-24",
  published: "2026-12-24",
  sections: [
    {
      id: "first",
      title: "The first iqama after arrival",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Insure from the first day",
              detail:
                "The company insures the employee and the family: spouse, sons up to 25 and unmarried daughters who do not work. The employee pays nothing.",
            },
            {
              title: "Work permit on Qiwa",
              detail: "Within 90 days of arrival. Without it there is no iqama.",
            },
            {
              title: "Iqama",
              detail:
                "Also within 90 days. After that there is a fine of SAR 500, according to press reports that quote the passport office.",
            },
          ],
        },
        {
          type: "p",
          text: "As long as no work permit has been issued, a new employee can move to another employer without asking you. After three months without a permit and an iqama, your company can no longer take on transferred staff.",
        },
        {
          type: "p",
          text: "The iqama of the owner or general manager follows its own rules. See [investor visa and iqama](/guides/investor-visa-saudi-arabia).",
        },
      ],
    },
    {
      id: "renew",
      title: "Renewing on time",
      blocks: [
        {
          type: "table",
          caption: "Renewal of permits for employees",
          head: ["What", "When you can or must act"],
          rows: [
            ["Work permit", "From 180 days before it expires"],
            ["Iqama", "At the latest three days before it expires"],
            ["Period", "Quarterly: from 3 up to 12 months at a time"],
            ["Health insurance", "Without a gap"],
          ],
        },
        {
          type: "p",
          text: "A work permit cannot be renewed while the company is in the Red band of [Nitaqat](/guides/saudization-nitaqat-saudi-arabia), when its file on Qiwa is not active, or when a transfer or an exit is open.",
        },
        {
          type: "note",
          title: "Put every date in one list",
          text: "Permits run on each person’s own dates, not on the company’s year. We keep that list for the companies we look after and start well before the date. See the [renewal calendar](/guides/company-renewal-calendar-saudi-arabia).",
        },
      ],
    },
    {
      id: "late",
      title: "What happens when you are late",
      blocks: [
        {
          type: "table",
          caption: "Late renewal",
          head: ["What is late", "What follows"],
          rows: [
            ["Iqama, first time", "SAR 500"],
            ["Iqama, second time", "SAR 1,000"],
            ["Iqama, third time", "The employee can be deported"],
            ["Work permit, more than three months", "Qiwa may take the employee off your file"],
            ["Any work permit in the company", "No new visas"],
          ],
        },
        {
          type: "p",
          text: "The iqama fines are the ones the passport office has given to the press. Check the current amount on Absher. The rule on work permits is new since 1 July 2026. KPMG reports that the company still owes wages until the day the employee is removed.",
        },
        {
          type: "p",
          text: "The company pays the late fines, not the employee. Keeping an employee’s passport or iqama is a violation too.",
        },
      ],
    },
    {
      id: "transfer",
      title: "When an employee changes employer",
      blocks: [
        {
          type: "list",
          items: [
            "With your consent: at any time.",
            "Without it: after 12 months in the Kingdom, with 90 days’ notice.",
            "At once: when the permit or iqama has expired or the documented contract has ended. When wages are three months behind, the Ministry can approve it.",
          ],
        },
        {
          type: "p",
          text: "The new employer sends an offer on Qiwa and the employee accepts. If the contract ends instead, Qiwa gives the person 60 days to find a new employer or leave, the Saudi Gazette reports.",
        },
      ],
    },
    {
      id: "leaving",
      title: "Travel, final exit and family",
      blocks: [
        {
          type: "list",
          items: [
            "Final exit visa: normally valid for 60 days, KPMG reports, and staying longer costs SAR 1,000. Check the date printed on it.",
            "Exit and re-entry: the old three-year ban for people who did not come back in time was lifted in January 2024.",
            "A spouse or adult child may not simply work on a family iqama. They transfer to an employer, or use an Ajeer permit in education or health.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How long do I have to get an iqama for a new employee?",
      a: "Ninety days from arrival. The work permit has to be issued within the same 90 days, and it comes first.",
    },
    {
      q: "Can an iqama be renewed for three months?",
      a: "Yes. Permits linked to a job can be renewed by the quarter, from 3 up to 12 months. The work permit and the health insurance have to be valid too.",
    },
    {
      q: "Who pays for the iqama, the company or the employee?",
      a: "The company, by law, including renewals and late fines. Passing the cost on is a violation.",
    },
    {
      q: "Can my employee change jobs without my consent?",
      a: "Yes, after 12 months in the Kingdom with 90 days’ notice, or sooner if the permit has expired. If wages are three months behind, the Ministry can approve the move.",
    },
    {
      q: "What happens if the iqama expires?",
      a: "There is a fine, which goes up the second time. After the third time the employee can be deported.",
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
  authorities: ["hrsd"],
  related: ["work-visa-saudi-arabia", "qiwa-saudi-arabia", "company-renewal-calendar-saudi-arabia"],
};
