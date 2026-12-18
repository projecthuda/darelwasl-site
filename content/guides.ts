import type { Guide } from "./types";

/**
 * Long-form guides. Each one answers a single search question first, then explains it in sections,
 * and lists the official sources it was checked against. Facts only from official or published
 * sources; no prices, fees, processing times or durations (legal thresholds are stated with their source).
 */

const misaGuide = {
  title: "MISA Investor Guide, 13th edition (November 2026)",
  publisher: "Ministry of Investment (MISA)",
  url: "https://misa.gov.sa/app/uploads/2026/11/Investor_Guide_13_04_EN.pdf",
};
const investmentLaw = {
  title: "Investment Law",
  publisher: "Ministry of Investment (MISA)",
  url: "https://misa.gov.sa/app/uploads/2025/07/Investment-Law.pdf",
};
const investmentRegs = {
  title: "Implementing Regulations of the Investment Law",
  publisher: "Ministry of Investment (MISA)",
  url: "https://misa.gov.sa/app/uploads/2025/06/THE-INVESTMENT-LAW-IMPLEMENTING-REGULATIONS.pdf",
};
const misaLaws = {
  title: "Updated Investment Law: questions and answers",
  publisher: "Ministry of Investment (MISA)",
  url: "https://misa.gov.sa/en/laws-regulations/",
};
const misaFaq = {
  title: "Frequently asked questions",
  publisher: "Ministry of Investment (MISA)",
  url: "https://misa.gov.sa/frequently-asked-questions/",
};
const scbcService = {
  title: "Establishment of Company Under Investment Registration Certificate",
  publisher: "Saudi Center for Competitiveness and Business",
  url: "https://scbc.gov.sa/en/eservices/details/2487249f-078c-44e3-1063-08dd6aa798b2",
};

const crLaw = {
  title: "Commercial Register Law (official translation)",
  publisher: "Bureau of Experts at the Council of Ministers, published by MISA",
  url: "https://misa.gov.sa/app/uploads/2025/07/Commercial-Register-Law.pdf",
};
const tradeNamesLaw = {
  title: "Trade Names Law (official translation)",
  publisher: "Bureau of Experts at the Council of Ministers, published by MISA",
  url: "https://misa.gov.sa/app/uploads/2025/08/Law-of-Tradenames.pdf",
};
const companiesLaw = {
  title: "Companies Law (official translation)",
  publisher: "Bureau of Experts at the Council of Ministers, published by MISA",
  url: "https://misa.gov.sa/app/uploads/2025/07/Companies-Law.pdf",
};
const mcInForce = {
  title: "The Commercial Register and Trade Names Laws come into force (Arabic)",
  publisher: "Ministry of Commerce",
  url: "https://mc.gov.sa/ar/mediacenter/News/Pages/03-04-25-01.aspx",
};
const mcConfirmation = {
  title: "Annual confirmation of company commercial registration (Arabic)",
  publisher: "Ministry of Commerce",
  url: "https://mc.gov.sa/ar/mediacenter/News/Pages/22-05-25-03.aspx",
};
const mcConfirmService = {
  title: "Service: annual confirmation of a company's commercial registration",
  publisher: "Ministry of Commerce",
  url: "https://mc.gov.sa/en/eservices/Pages/ServiceDetails.aspx?sID=2",
};
const mcCrFaq = {
  title: "Commercial register: frequently asked questions",
  publisher: "Ministry of Commerce",
  url: "https://mc.gov.sa/en/FAQ/pages/default.aspx?sid=400",
};
const mcCertificate = {
  title: "The new commercial registration certificate (Arabic)",
  publisher: "Ministry of Commerce",
  url: "https://mc.gov.sa/ar/mediacenter/News/Pages/25-05-25-01.aspx",
};
const mcUbo = {
  title: "Beneficial owner rules (Arabic)",
  publisher: "Ministry of Commerce",
  url: "https://mc.gov.sa/ar/mediacenter/News/Pages/08-12-25-01.aspx",
};
const samaUnified = {
  title: "Circular on the unified national number",
  publisher: "Saudi Central Bank (SAMA)",
  url: "https://rulebook.sama.gov.sa/en/node/10428",
};
const zatcaIncomeTax = {
  title: "Income tax",
  publisher: "Zakat, Tax and Customs Authority (ZATCA)",
  url: "https://zatca.gov.sa/en/Pages/IncomeTax.aspx",
};

const hcchStatus = {
  title: "Apostille Convention: status table",
  publisher: "Hague Conference on Private International Law (HCCH)",
  url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
};
const hcchSaudi = {
  title: "Entry into force of the Apostille Convention for Saudi Arabia",
  publisher: "Hague Conference on Private International Law (HCCH)",
  url: "https://www.hcch.net/en/news-archive/details/?varevent=887",
};
const apostilleText = {
  title: "Convention Abolishing the Requirement of Legalisation for Foreign Public Documents",
  publisher: "Hague Conference on Private International Law (HCCH)",
  url: "https://www.hcch.net/en/instruments/conventions/full-text/?cid=41",
};
const hcchRegister = {
  title: "e-APP notification 5/2026: Saudi Arabia's apostille e-Register",
  publisher: "Hague Conference on Private International Law (HCCH)",
  url: "https://assets.hcch.net/docs/c8b22720-a788-4e70-86d4-08f62c11718a.pdf",
};
const mofaVerify = {
  title: "Apostille verification",
  publisher: "Ministry of Foreign Affairs",
  url: "https://ratification.mofa.gov.sa/ApostilleRatification/Search",
};
const samaApostille = {
  title: "Circular on accepting apostilled documents",
  publisher: "Saudi Central Bank (SAMA)",
  url: "https://rulebook.sama.gov.sa/en/node/2863",
};
const splAddress = {
  title: "National Address for business",
  publisher: "Saudi Post (SPL)",
  url: "https://splonline.com.sa/en/business/national-address-for-business/",
};
const zatcaZakatReg = {
  title: "Zakat and income tax registration",
  publisher: "Zakat, Tax and Customs Authority (ZATCA)",
  url: "https://zatca.gov.sa/en/eServices/Pages/eServices-048.aspx",
};
const zatcaSme = {
  title: "Guidelines for small and medium enterprises",
  publisher: "Zakat, Tax and Customs Authority (ZATCA)",
  url: "https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/%28SMEs%29%20Guidelines%20%E2%80%93%20Zatca%201.pdf",
};
const zatcaEinvoicing = {
  title: "What is e-invoicing",
  publisher: "Zakat, Tax and Customs Authority (ZATCA)",
  url: "https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/What-is-e-invoicing.aspx",
};
const socialInsuranceLaw = {
  title: "Social Insurance Law (official translation)",
  publisher: "Bureau of Experts at the Council of Ministers, published by MISA",
  url: "https://misa.gov.sa/app/uploads/2025/07/Social-Insurance-Law.pdf",
};
const chambersLaw = {
  title: "Chambers of Commerce Law (official translation)",
  publisher: "Bureau of Experts at the Council of Ministers, published by MISA",
  url: "https://misa.gov.sa/app/uploads/2025/07/Chambers-of-Commerce-Law.pdf",
};
const hrsdPermits = {
  title: "Issuing and renewing work permits",
  publisher: "Ministry of Human Resources and Social Development",
  url: "https://www.hrsd.gov.sa/en/ministry-services/services/%D8%A5%D8%B5%D8%AF%D8%A7%D8%B1-%D9%88-%D8%AA%D8%AC%D8%AF%D9%8A%D8%AF-%D8%B1%D8%AE%D8%B5-%D8%A7%D9%84%D8%B9%D9%85%D9%84",
};
const hrsdContracts = {
  title: "Contract management",
  publisher: "Ministry of Human Resources and Social Development",
  url: "https://www.hrsd.gov.sa/en/ministry-services/services/%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%B9%D9%82%D9%88%D8%AF",
};
const hrsdNitaqat = {
  title: "Establishment Nitaqat enquiry",
  publisher: "Ministry of Human Resources and Social Development",
  url: "https://www.hrsd.gov.sa/en/ministry-services/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D9%86%D8%B7%D8%A7%D9%82-%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A3%D8%A9",
};
const hrsdWages = {
  title: "Wage protection file upload",
  publisher: "Ministry of Human Resources and Social Development",
  url: "https://hrsd.gov.sa/en/ministry-services/services/wage-protection-file-upload-service",
};
const mcUboFines = {
  title: "Beneficial owner violations: warning and correction period (Arabic)",
  publisher: "Ministry of Commerce",
  url: "https://mc.gov.sa/ar/mediacenter/News/Pages/14-02-26-01.aspx",
};
const hrsdNitaqatProgram = {
  title: "The Developed Nitaqat programme",
  publisher: "Ministry of Human Resources and Social Development",
  url: "https://www.hrsd.gov.sa/sites/default/files/2023-04/Nitaqat%20Mutawar%20Program.pdf",
};
const absher = {
  title: "Absher and Absher Business",
  publisher: "Ministry of Interior",
  url: "https://www.absher.sa/",
};

const all: Guide[] = [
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
    answer:
      "MISA no longer issues a licence. Since the Investment Law took effect in early 2025, a foreign investor registers with the Ministry of Investment and receives an investment registration certificate. You need it before you invest, it lists your activities, and an annual update keeps it valid. GCC investors with no foreign owners register through the Ministry of Commerce instead.",
    keyPoints: [
      "The Investment Law, in force since early 2025, replaced MISA licensing with investment registration.",
      "Foreign companies, Premium Residency holders and supported entrepreneurs can register. GCC investors with no foreign owners use the Ministry of Commerce.",
      "A foreign company files its commercial registration and last year's financial statements, certified for use in Saudi Arabia, plus what its activity requires.",
      "Since the November 2026 Investor Guide, MISA's beneficial-owner procedure applies to every applicant.",
      "The registration needs an update every year. If MISA's fee is not paid in time, the registration is void.",
      "Then comes the company itself: incorporation and the [commercial registration (CR)](/guides/commercial-registration-saudi-arabia).",
    ],
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "licence-to-registration",
        title: "From MISA licence to investment registration",
        blocks: [
          {
            type: "p",
            text: "Until 2025, foreign investment ran under the Foreign Investment Law of 2000, and MISA (called SAGIA until 2020) issued investment licences. The Investment Law repealed that system. In MISA's own words, the new law \u201creplaced the licensing procedures with registration\u201d.",
          },
          {
            type: "p",
            text: "The rule itself is short: a foreign investor registers with MISA before investing. The one exception in the law is investing in securities under the Capital Market Law.",
          },
          {
            type: "p",
            text: "Many people, and many websites, still say \u201cMISA licence\u201d. They mean this step. What you receive now is an investment registration certificate, issued in Arabic.",
          },
          {
            type: "note",
            title: "If you already hold a licence",
            text: "MISA says existing investors need take no extra steps for the change. New requirements reach you at your next annual update, beneficial-owner disclosure for example.",
          },
        ],
      },
      {
        id: "who-registers",
        title: "Who registers with MISA, and who does not",
        blocks: [
          {
            type: "table",
            caption: "Where each kind of investor registers",
            head: ["Investor", "Registers with", "Note"],
            rows: [
              ["A foreign company", "MISA", "The usual route for a Saudi subsidiary or a branch"],
              [
                "A holder of Saudi Premium Residency",
                "MISA",
                "Exempt from the company documents a foreign company files",
              ],
              [
                "A founder backed by an approved support body",
                "MISA, as an entrepreneurial establishment",
                "Needs a support letter; see [the entrepreneur route](/saudi/entrepreneur)",
              ],
              [
                "A GCC national, or a GCC company with no foreign owners",
                "Ministry of Commerce",
                "MISA treats them as local investors; see [the GCC route](/saudi/gcc)",
              ],
              ["A GCC company with foreign owners", "MISA", "The foreign owners bring it under MISA"],
            ],
          },
          {
            type: "p",
            text: "One gap matters for individual founders. MISA's published list covers companies, Premium Residency holders and supported entrepreneurs. We have not found an official route for a foreign individual who lives abroad and fits none of these. The usual answer is to invest through a company you own, or to qualify for one of the two personal routes.",
          },
        ],
      },
      {
        id: "documents",
        title: "What a foreign company files",
        blocks: [
          { type: "p", text: "For a regular registration, MISA's Investor Guide lists four items:" },
          {
            type: "list",
            ordered: true,
            items: [
              "The foreign shareholder's commercial registration, certified for use in Saudi Arabia. If the parent company is from a different country, its registration as well.",
              "An ID copy for any GCC national shareholder who is not registered on Absher.",
              "The foreign company's financial statements for the last financial year, certified for use in Saudi Arabia.",
              "Whatever the activity itself requires. Some activities need a Saudi partner, minimum capital or a licence from another authority: see [foreign ownership rules](/guides/foreign-ownership-saudi-arabia).",
            ],
          },
          {
            type: "p",
            text: "The Guide asks for certification by the Saudi embassy. How that works now that Saudi Arabia accepts apostilles is in [document attestation](/guides/document-attestation-saudi-arabia). MISA's FAQ says documents submitted to it need no translation; other authorities in the setup may still ask for Arabic.",
          },
          {
            type: "note",
            title: "Premium Residency holders",
            text: "Holders of the Premium (Special) Residency Permit are exempt from items 1 to 3. They still meet the activity's own requirements.",
          },
          { type: "h3", text: "Beneficial-owner disclosure" },
          {
            type: "p",
            text: "The November 2026 edition of the Investor Guide sets out a beneficial-owner procedure for every applicant: each discloses its ultimate beneficial owner, the person who in the end owns or controls it. Existing investors do this at their next annual update. MISA asks for an ownership chart, articles of association showing ownership, the commercial registrations of corporate owners, a passport copy for a non-resident individual, and proof of the source of funds.",
          },
        ],
      },
      {
        id: "activities",
        title: "Activities: available or restricted",
        blocks: [
          {
            type: "p",
            text: "You register for specific activities, coded under the international ISIC4 system. MISA places each activity in one of two tracks, available or restricted. Restricted activities need MISA's approval, and some come with a minimum Saudi share, minimum capital or a professional licence.",
          },
          {
            type: "p",
            text: "Since the November 2026 edition, one registration can cover several activities across different sectors. Professional activities need their own registration, and MISA keeps regional headquarters and scientific and economic offices separate.",
          },
          {
            type: "p",
            text: "Choosing the wrong activity code brings the wrong conditions. Which activities allow full foreign ownership is in [100% foreign ownership in Saudi Arabia](/guides/foreign-ownership-saudi-arabia).",
          },
        ],
      },
      {
        id: "process",
        title: "How registration works, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Choose the activities",
                detail:
                  "Match what the company will actually do to ISIC4 codes, and check each code's track and conditions.",
              },
              {
                title: "Prepare the documents",
                detail: "Certify the company documents for use in Saudi Arabia and gather the beneficial-owner papers.",
              },
              {
                title: "Apply on MISA's e-services portal",
                detail: "Submit the application and sign MISA's declarations. MISA can ask for more information.",
              },
              {
                title: "Pay the registration fee",
                detail:
                  "MISA sets the fee when it approves the application. If it is not paid within the period MISA gives, the registration is void.",
              },
              {
                title: "Form the company",
                detail:
                  "With the certificate, the company is incorporated and receives its [commercial registration](/guides/commercial-registration-saudi-arabia).",
              },
            ],
          },
          {
            type: "p",
            text: "Incorporation runs on the platform of the Saudi Center for Competitiveness and Business, formed in 2026 by merging the Saudi Business Center and the National Competitiveness Center. Its service for foreign investors is called \u201cEstablishment of Company Under Investment Registration Certificate\u201d, and it needs a valid certificate.",
          },
        ],
      },
      {
        id: "keeping-it",
        title: "Keeping the registration valid",
        blocks: [
          {
            type: "checklist",
            items: [
              {
                text: "Annual update: mandatory, through MISA's portal, with a fee MISA sets. If the fee is not paid in time, the registration is void.",
              },
              {
                text: "A lapsed registration can be reactivated within a set window. After that, you register again from the start.",
              },
              {
                text: "Changes to partners, shares, capital or activities go to MISA first, then into the CR by the deadline MISA sets. If the CR is not updated, MISA can reverse the change.",
              },
              {
                text: "Tell MISA when the company moves or changes its account manager. Late notice is a listed violation.",
              },
            ],
          },
          {
            type: "p",
            text: "The serious violations include investing without registration and changing ownership in a restricted activity without approval. Penalties range from a warning to a fine or cancellation of the registration. Once the company is running, these renewals and updates are routine [PRO/GRO work](/saudi/pro-services).",
          },
        ],
      },
      {
        id: "what-older-guides-get-wrong",
        title: "What older guides get wrong",
        blocks: [
          {
            type: "list",
            items: [
              "\u201cGet a MISA licence\u201d, with a list of licence types. Since 2025 you register by activity instead.",
              "One minimum capital for everyone. MISA's guide sets minimum capital only for the activities it lists, trading for example; sector regulators and the joint-stock company form have their own.",
              "The old negative list presented as current. The new list of excluded activities is issued by a ministerial committee and has not yet appeared in the Investor Guide.",
              "GCC companies sent to MISA. Without foreign owners, they register through the Ministry of Commerce.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a MISA licence still required in Saudi Arabia?",
        a: "Not under that name. Since early 2025 a foreign investor registers with MISA instead of getting a licence. The step still comes first: you need the registration before investing and before the company is formed.",
      },
      {
        q: "Can a foreign individual register with MISA?",
        a: "Yes, as a Premium Residency holder or as an entrepreneur with a support letter. MISA's published list shows no route for other foreign individuals, who usually invest through a company they own.",
      },
      {
        q: "Do GCC nationals need MISA registration?",
        a: "No, unless their GCC company has foreign owners. GCC citizens, and companies they fully own, register through the Ministry of Commerce.",
      },
      {
        q: "Does the MISA registration expire?",
        a: "It must be updated every year through MISA's portal. If the fee is not paid within 15 business days of MISA's notice, the registration is void. If the update is missed, it can be reactivated within a window set by the Implementing Regulations; after that, you register again.",
      },
      {
        q: "Do documents for MISA need translating?",
        a: "MISA's FAQ says no. The company documents still need certifying for use in Saudi Arabia, MISA's property-ownership registration asks for translations, and other authorities may ask for Arabic.",
      },
    ],
    sources: [misaGuide, investmentLaw, investmentRegs, misaLaws, misaFaq, scbcService],
    authorities: ["misa"],
    related: [
      "company-setup-saudi-arabia",
      "foreign-ownership-saudi-arabia",
      "commercial-registration-saudi-arabia",
      "document-attestation-saudi-arabia",
    ],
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
    answer:
      "Yes, in most activities. Under the 2025 Investment Law a foreign investor can enter any activity open to investment once registered with MISA. Some activities need a Saudi partner, minimum capital or proven international presence, and excluded activities need MISA's approval. What decides your case is the exact activity you register.",
    keyPoints: [
      "Full foreign ownership is the rule for activities open to investment, after [MISA investment registration](/guides/misa-investment-registration).",
      "MISA's Investor Guide sets conditions for some activities: trading, communications, professional services, engineering consulting, legal services and recruitment.",
      "100% foreign trading needs presence in at least three regional or global markets, minimum capital and five-year commitments.",
      "Excluded activities need MISA's approval. The list is issued by a ministerial committee and has not yet been published in the Investor Guide.",
      "MISA treats GCC investors with no foreign owners as local.",
    ],
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "the-rule",
        title: "The rule: open unless excluded",
        blocks: [
          {
            type: "p",
            text: "Article 3 of the Investment Law lets an investor invest in any activity open to investment, subject to the list of excluded activities and to national security. In practice, 100% foreign ownership is possible in most activities.",
          },
          {
            type: "p",
            text: "MISA's own answer is short: \u201cSome activities require a local partner, while other activities can be carried out without one.\u201d Which group you fall in depends on the activity codes you register.",
          },
          {
            type: "p",
            text: "Either way, the first step is the same: a [MISA investment registration](/guides/misa-investment-registration).",
          },
        ],
      },
      {
        id: "conditions",
        title: "Activities that come with conditions",
        blocks: [
          {
            type: "p",
            text: "MISA's Investor Guide lists the activities that carry a minimum Saudi share, minimum capital or other requirements. In summary:",
          },
          {
            type: "table",
            caption: "Activities with conditions, from table 5.1.1 of MISA's Investor Guide (November 2026)",
            head: ["Activity", "Minimum Saudi share", "Other conditions"],
            rows: [
              ["Trading, with a Saudi partner", "25%", "Minimum capital of SAR 26,666,667"],
              [
                "Trading, 100% foreign",
                "None",
                "Minimum capital of SAR 30,000,000, presence in at least 3 regional or global markets, and five-year commitments",
              ],
              ["Communications", "40%", "None listed"],
              ["Supporting communications activities", "30%", "None listed"],
              [
                "Professional services, with a Saudi partner",
                "25%",
                "Both partners licensed in the field; a non-professional partner holds 30% at most",
              ],
              [
                "Engineering consulting, 100% foreign",
                "None",
                "Presence in 4 countries and at least 10 years' experience",
              ],
              [
                "Legal services, 100% foreign",
                "None set",
                "Licences in at least 4 countries, at least 10 years' standing, and a licensed Saudi professional with at least 7 years' practice",
              ],
              [
                "Recruitment and domestic worker services",
                "None listed",
                "Detailed criteria, including a track record and declarations by the partners",
              ],
            ],
          },
          {
            type: "p",
            text: "These conditions change between editions of the Guide. The November 2026 edition, for example, rewrote the rules for foreign legal practice. Check the current edition before you plan around a number.",
          },
          { type: "h3", text: "What 100% foreign trading commits you to" },
          {
            type: "p",
            text: "A fully foreign-owned trading company takes on obligations for its first five years. The Guide lists training Saudi employees every year, meeting the Saudisation rates of the Ministry of Human Resources, a plan to bring Saudis into senior management, and a minimum investment over the five years, which is lower if the company also manufactures locally, spends on research in the Kingdom or runs a local logistics and after-sales centre.",
          },
        ],
      },
      {
        id: "excluded",
        title: "Excluded activities and the old negative list",
        blocks: [
          {
            type: "p",
            text: "The 2025 law replaced the old \u201cnegative list\u201d with a list of excluded activities: activities where foreign investment is prohibited or restricted. A foreign investor needs MISA's approval to enter one, and to change ownership in a restricted one.",
          },
          {
            type: "p",
            text: "Under the Implementing Regulations, a standing ministerial committee issues the list and MISA publishes it in the Investor Guide. No edition of the Guide since the law took effect contains it yet, in English or in Arabic.",
          },
          {
            type: "note",
            title: "Check before you plan",
            text: "Lists you find online (oil exploration, military manufacturing, Hajj and Umrah services and others) come from the pre-2025 negative list. How MISA treats your activity today is something to confirm before you apply.",
          },
        ],
      },
      {
        id: "legal-form",
        title: "Ownership and the legal form",
        blocks: [
          {
            type: "p",
            text: "Full foreign ownership works in either of the two usual forms: a [limited liability company (LLC)](/guides/llc-vs-branch-saudi-arabia) owned by the foreign company, or a branch of the foreign company itself.",
          },
          {
            type: "p",
            text: "Adding a foreign partner to an existing Saudi company also needs MISA's approval. MISA treats a GCC investor with no foreign owners as local, and it registers through the Ministry of Commerce.",
          },
          {
            type: "p",
            text: "Owning real estate is a separate matter, governed by its own law on real estate ownership by non-Saudis. MISA runs a separate registration for foreign companies that want to own property in the Kingdom without trading there.",
          },
        ],
      },
      {
        id: "check-your-activity",
        title: "How to check your own activity",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Describe what the company will actually do",
                detail: "Products, services and customers, not the widest list of activities you can think of.",
              },
              {
                title: "Map it to ISIC4 codes",
                detail: "Each code has a track (available or restricted) and its own conditions.",
              },
              {
                title: "Check the conditions",
                detail: "Saudi share, capital, licences from other authorities, and whether any code is excluded.",
              },
              {
                title: "Register with MISA",
                detail:
                  "With the activities and ownership confirmed. Then the company is formed and gets its [CR](/guides/commercial-registration-saudi-arabia).",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a Saudi partner or sponsor to start a company?",
        a: "Not for most activities open to investment. A minimum Saudi share applies to the activities MISA lists, such as communications, and to trading or professional services when set up with a Saudi partner.",
      },
      {
        q: "Can a foreigner own a trading company in Saudi Arabia?",
        a: "Yes, with conditions. 100% foreign trading needs presence in at least three regional or global markets, minimum capital and five-year commitments. Trading with a 25% Saudi partner has a lower capital threshold.",
      },
      {
        q: "Is there still a negative list?",
        a: "The 2025 law replaced it with a list of excluded activities, issued by a ministerial committee. That list has not yet been published in the Investor Guide, so check your activity before you apply.",
      },
      {
        q: "Can GCC nationals own 100% of a Saudi company?",
        a: "Yes. MISA treats GCC investors as local unless their GCC company has foreign owners, and they register through the Ministry of Commerce.",
      },
    ],
    sources: [misaGuide, investmentLaw, investmentRegs, misaFaq],
    authorities: ["misa"],
    related: [
      "misa-investment-registration",
      "llc-vs-branch-saudi-arabia",
      "company-setup-saudi-arabia",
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
    answer:
      "The commercial registration (CR) is the company's entry in the Ministry of Commerce's register, and the CR number is now its unified national number, starting with 7. Since the Commercial Register Law took effect on 3 April 2025, a CR no longer expires and is not renewed. The company confirms its data every year instead, and missing that leads to suspension.",
    keyPoints: [
      "The Commercial Register Law and the Trade Names Law came into force on 3 April 2025.",
      "No expiry and no renewal: the company confirms its registered data every year, starting one year after registration.",
      "Not confirmed within 90 days of the due date: after 14 days' notice the CR is suspended, with every licence issued under it.",
      "One CR covers all activities across the Kingdom. Branch CRs are no longer issued.",
      "The CR number is the unified national number starting with 7, and the certificate is one page with a QR code.",
      "Changes to registered data must be updated within 15 days.",
    ],
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "what-it-is",
        title: "What the CR is",
        blocks: [
          {
            type: "p",
            text: "The commercial register is the Ministry of Commerce's register of businesses. A company formed under the Companies Law gains its legal personality when it is entered in the register: the CR is the moment your Saudi company exists.",
          },
          {
            type: "p",
            text: "For a foreign investor the CR comes after [MISA investment registration](/guides/misa-investment-registration). For a GCC national with no foreign partners it is the first registration. Banks use the CR number as the company's single identifier, and every later step, from tax to hiring, starts from it.",
          },
        ],
      },
      {
        id: "what-changed",
        title: "What changed on 3 April 2025",
        blocks: [
          {
            type: "table",
            caption: "The commercial register before and after the 2025 law",
            head: ["Topic", "Before April 2025", "Since 3 April 2025"],
            rows: [
              ["Validity", "A fixed term, then renewal", "No expiry; the data is confirmed every year"],
              [
                "Branches",
                "A sub-register (branch CR) for each branch",
                "One CR for all activities across the Kingdom",
              ],
              ["Number", "A number for each register", "One unified national number, starting with 7"],
              ["Location", "A city named on each CR", "The National Address is the only location"],
            ],
          },
          {
            type: "p",
            text: "The certificate changed too. It is now a single electronic page with a QR code that shows the activities, the registration date, the annual confirmation date, the address, the managers and the capital. The Ministry says government bodies, private companies and banks all accept it.",
          },
        ],
      },
      {
        id: "annual-confirmation",
        title: "Annual confirmation, and what happens if you miss it",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "The first confirmation falls due one year after the CR registration date, then every year.",
              "The company confirms its registered data online. For companies the service runs on the Saudi Center for Competitiveness and Business platform, and for a foreign-owned company the Ministry of Commerce asks for a valid investment registration (it still calls it a licence) with at least 30 days remaining.",
              "If the confirmation is not filed within 90 days of the due date, the CR is suspended after 14 days' notice, and so is every licence issued under it.",
              "The suspension lasts one year. It is lifted only by filing the confirmation and paying the fee and the fine.",
              "If the year passes, a company or a foreign company's branch loses the right to lift the suspension, and the Ministry may require it to dissolve or ask a court to dissolve it. A sole trader's CR is struck off.",
            ],
          },
          {
            type: "note",
            title: "Not a renewal, but not optional",
            text: "Some guides still say \u201crenew your CR every year\u201d. There is nothing to renew, but a missed confirmation suspends the licences that hang on the CR. We track the date as part of [PRO/GRO support](/saudi/pro-services).",
          },
        ],
      },
      {
        id: "one-cr",
        title: "One CR for the whole Kingdom",
        blocks: [
          {
            type: "p",
            text: "One CR now covers all of a company's activities everywhere in Saudi Arabia, and sub-registers (branch CRs) are no longer issued. The CR no longer names a city: the company's [National Address](/saudi/activation) is its only location reference.",
          },
          {
            type: "p",
            text: "Existing sub-registers have five years from 3 April 2025 to be regularised, and any left after that are struck off. The owner can convert a sub-register into a main register, move it into a new company, or cancel it and transfer its activities and assets to the main CR.",
          },
        ],
      },
      {
        id: "trade-name",
        title: "Trade names",
        blocks: [
          {
            type: "list",
            items: [
              "Every merchant registers a trade name, and a name can be reserved before registration.",
              "Arabic or non-Arabic words, letters and numbers are all allowed.",
              "A name cannot be similar to one already reserved or registered, even for a different activity.",
              "A registered trade name can be transferred separately from the business.",
            ],
          },
          {
            type: "p",
            text: "A trade name is not a trademark. To protect a brand, register it with the Saudi Authority for Intellectual Property as well: see [trademark registration](/saudi/more-services).",
          },
        ],
      },
      {
        id: "after-the-cr",
        title: "After the CR: the first obligations",
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "Open a bank account linked to the company." },
              {
                text: "Obtain the licences for the registered activities within 90 days, unless the licensing body allows longer.",
              },
              {
                text: "Keep a beneficial-owner register and confirm it every year. The beneficial owner is any natural person with 25% or more of the capital, directly or indirectly; failing that, the natural person who controls the company; failing that, the manager, a board member or the chairman.",
              },
              { text: "Update any change to the registered data within 15 days." },
              {
                text: "Complete activation: National Address, ZATCA, GOSI, Qiwa and the other platforms. See [the government portals](/guides/saudi-government-portals).",
                logos: ["spl", "zatca", "qiwa"],
              },
            ],
          },
          {
            type: "p",
            text: "A first failure to disclose or confirm the beneficial owner brings a warning and 30 days to fix it; after that, a fine.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does a Saudi CR expire?",
        a: "No. Since 3 April 2025 a CR has no expiry date and is not renewed. The company confirms its registered data every year instead.",
      },
      {
        q: "What happens if I miss the annual CR confirmation?",
        a: "If it is not filed within 90 days of the due date, the CR is suspended after 14 days' notice, with every licence issued under it. The suspension lasts a year and is lifted by filing the confirmation and paying the fee and a fine.",
      },
      {
        q: "Do I need a separate CR for each branch or city?",
        a: "No. One CR covers all of a company's activities across Saudi Arabia, and branch CRs are no longer issued.",
      },
      {
        q: "What is the unified number?",
        a: "The CR number is now the company's unified national number, which starts with 7. Banks use it as the company's single identifier.",
      },
      {
        q: "Can a Saudi trade name be in English?",
        a: "Yes. The Trade Names Law allows Arabic or non-Arabic words, letters and numbers. The name cannot be similar to one already reserved or registered.",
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
      "company-setup-saudi-arabia",
      "misa-investment-registration",
      "llc-vs-branch-saudi-arabia",
      "saudi-government-portals",
    ],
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
    answer:
      "A foreign company usually enters Saudi Arabia as a limited liability company (LLC) or as a branch. An LLC is a separate Saudi company, and its owners are liable only up to their capital. A branch is part of the foreign company, so the parent answers for what the branch does. Both need MISA investment registration and a CR.",
    keyPoints: [
      "An LLC has its own legal personality. Partners are liable only up to their share of the capital.",
      "One owner is enough. The Companies Law sets no maximum number of partners and no minimum capital for an LLC; MISA's activity conditions can still set capital.",
      "A branch is not a separate company: it is part of the foreign company, which stands behind what the branch does in Saudi Arabia.",
      "A branch files financial statements with an auditor's report within six months of its year end.",
      "Tax follows ownership: income tax on the foreign-owned share of a Saudi company, zakat on the Saudi and GCC-owned share.",
    ],
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "at-a-glance",
        title: "LLC and branch at a glance",
        blocks: [
          {
            type: "table",
            caption: "LLC and branch compared",
            head: ["Point", "LLC", "Branch"],
            rows: [
              [
                "What it is",
                "A Saudi company with its own legal personality",
                "Part of the foreign company, registered in Saudi Arabia",
              ],
              [
                "Liability",
                "The company alone answers for its debts; partners up to their share of the capital",
                "The parent stands behind what the branch does in Saudi Arabia",
              ],
              ["Owners", "One or more; no maximum in the Companies Law", "The foreign company"],
              [
                "Minimum capital",
                "None in the Companies Law; MISA's activity conditions can set one",
                "MISA's activity conditions can set one",
              ],
              [
                "Registrations",
                "MISA investment registration, then the CR",
                "MISA investment registration, then the CR",
              ],
              [
                "Tax",
                "Income tax on the foreign-owned share, zakat on the Saudi or GCC-owned share",
                "Income tax on the foreign company's Saudi business; confirm with a tax adviser",
              ],
            ],
          },
        ],
      },
      {
        id: "llc",
        title: "The limited liability company (LLC)",
        blocks: [
          {
            type: "p",
            text: "Under the Companies Law, in force since 19 January 2023, one or more persons can form an LLC. The company alone is liable for its debts, and partners are liable only up to their share of the capital.",
          },
          {
            type: "p",
            text: "A single-owner LLC is allowed: the owner holds the partners' powers and can appoint managers. An LLC is run by one or more managers, who can be partners or outsiders.",
          },
          {
            type: "p",
            text: "Older guides say an LLC needs at least two partners, or at most 50. The current law sets neither limit, and no minimum capital either. MISA's conditions for some activities still do, trading for example: see [foreign ownership rules](/guides/foreign-ownership-saudi-arabia).",
          },
        ],
      },
      {
        id: "branch",
        title: "The branch of a foreign company",
        blocks: [
          {
            type: "p",
            text: "The Companies Law lets a foreign company work in Saudi Arabia through a branch, a representative office or another form the investment rules allow.",
          },
          {
            type: "p",
            text: "A branch is not a separate company. It is part of the foreign company, and the parent stands behind what the branch does in the Kingdom. A branch files its financial statements with an auditor's report within six months of its financial year end; representative offices are exempt.",
          },
          {
            type: "note",
            title: "Do not start before you are registered",
            text: "A foreign company that starts work in Saudi Arabia before it is licensed and entered in the CR is jointly liable with the people involved (Companies Law, Article 240).",
          },
        ],
      },
      {
        id: "other-forms",
        title: "Other forms you may meet",
        blocks: [
          {
            type: "table",
            caption: "Other forms open to a foreign investor",
            head: ["Form", "What it is", "Worth knowing"],
            rows: [
              [
                "Simplified joint-stock company (SJSC)",
                "A joint-stock company whose articles set how it is managed",
                "Can have a single shareholder; no JSC minimum capital; liability limited to the capital put in",
              ],
              [
                "Joint-stock company (JSC)",
                "A company with tradable shares",
                "A board of at least three people; issued capital of at least SAR 500,000",
              ],
              [
                "Regional headquarters (RHQ)",
                "A multinational's regional head office, set up as a company or a branch",
                "May not directly run revenue-earning commercial operations beyond its RHQ activities; at least 15 full-time staff, 3 of them senior executives, within a year",
              ],
              [
                "Scientific and technical office",
                "Supports a foreign company's Saudi agents, distributors and customers",
                "Needs a Saudi agent or distributor; may not sign contracts, trade or invest in the Kingdom, directly or indirectly",
              ],
            ],
          },
        ],
      },
      {
        id: "how-to-choose",
        title: "How to choose",
        blocks: [
          {
            type: "list",
            items: [
              "If the Saudi business should carry its own liability, an LLC keeps it there.",
              "If the Saudi work is the parent's own contract, run by the parent, a branch keeps it in one entity.",
              "If Saudi or GCC partners will own part of it, an LLC can hold shared ownership; a branch belongs to its parent alone.",
              "If you plan to bring in investors, a simplified joint-stock company may suit better than an LLC.",
              "Whatever the form, the activities decide the conditions. Check them first.",
            ],
          },
          {
            type: "p",
            text: "Both forms follow the same path: [MISA investment registration](/guides/misa-investment-registration), incorporation and the [CR](/guides/commercial-registration-saudi-arabia), then activation. See the [foreign investor route](/saudi/foreign-investors).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can a foreign company own 100% of an LLC in Saudi Arabia?",
        a: "Yes, in activities open to full foreign ownership. A single-owner LLC is allowed, so the foreign company can be the only partner.",
      },
      {
        q: "Does a Saudi LLC need minimum capital?",
        a: "The Companies Law sets none. Some activities do under MISA's conditions, trading for example.",
      },
      {
        q: "Is the parent company liable for a branch's debts?",
        a: "Yes. A branch is part of the foreign company rather than a separate company, so the parent stands behind what the branch does in Saudi Arabia.",
      },
      {
        q: "Does an LLC manager have to be Saudi or live in Saudi Arabia?",
        a: "Law-firm commentary reads the Companies Law as not generally requiring it; confirm for your case. Who will sign for the company on the government portals is worth planning at the start.",
      },
    ],
    sources: [companiesLaw, misaGuide, zatcaIncomeTax, misaFaq],
    authorities: ["misa", "zatca"],
    related: [
      "foreign-ownership-saudi-arabia",
      "misa-investment-registration",
      "commercial-registration-saudi-arabia",
      "company-setup-saudi-arabia",
    ],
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
    answer:
      "Saudi Arabia has been part of the Apostille Convention since 7 December 2022. A company document from another member country, such as the UK, the US, India or Pakistan, needs an apostille from that country. Documents from non-members, such as the UAE, Egypt or Qatar, still need legalisation ending at the Saudi embassy. MISA's guide still says \u201cSaudi Embassy\u201d, so confirm before you file.",
    keyPoints: [
      "The Apostille Convention has applied to Saudi Arabia since 7 December 2022.",
      "Between member countries, an apostille from the issuing country replaces embassy legalisation.",
      "The UAE, Egypt, Kuwait, Qatar, Jordan, Lebanon and Iraq are not members, so their documents still go to the Saudi embassy or consulate.",
      "For a foreign company, MISA asks for its commercial registration and last financial statements, certified for use in Saudi Arabia.",
      "Saudi banks were told in 2023 to accept apostilled documents with no further authentication.",
    ],
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "what-changed",
        title: "What changed in 2022",
        blocks: [
          {
            type: "p",
            text: "Saudi Arabia joined the Hague Apostille Convention on 8 April 2022, and it took effect for the Kingdom on 7 December 2022. The Ministry of Foreign Affairs is the Saudi authority that issues apostilles.",
          },
          {
            type: "p",
            text: "Between member countries, an apostille from the country that issued a document replaces legalisation by embassies and consulates, and it is the only formality that can be required. One certificate from the issuing country, instead of a chain of stamps that ended at the Saudi embassy.",
          },
          {
            type: "p",
            text: "The Convention covers public documents: court documents, government documents, notarial acts and official certificates placed on private papers. It excludes documents executed by diplomatic or consular agents, and administrative documents dealing directly with commercial or customs operations. Privately signed papers, such as board resolutions, are not public documents, so they are usually notarised first and the apostille goes on the notary's certificate.",
          },
        ],
      },
      {
        id: "which-applies",
        title: "Apostille or embassy: which applies to you",
        blocks: [
          {
            type: "table",
            caption: "Examples from the HCCH status table of 30 June 2026",
            head: ["Issuing country", "Apostille Convention", "What the document needs"],
            rows: [
              ["United Kingdom, United States, Canada", "Member", "An apostille from the issuing country"],
              ["India, Pakistan, China", "Member", "An apostille from the issuing country"],
              ["Bahrain, Oman, T\u00fcrkiye", "Member", "An apostille from the issuing country"],
              [
                "United Arab Emirates, Kuwait, Qatar",
                "Not a member",
                "Legalisation in the issuing country, ending with the Saudi embassy or consulate",
              ],
              [
                "Egypt, Jordan, Lebanon, Iraq",
                "Not a member",
                "Legalisation in the issuing country, ending with the Saudi embassy or consulate",
              ],
            ],
          },
          {
            type: "p",
            text: "Membership changes: the Convention entered into force for China on 7 November 2023, Canada on 11 January 2024, Bangladesh on 30 March 2025 and Viet Nam on 11 September 2026. Check the Hague Conference's [status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) for your country before you start.",
          },
          {
            type: "note",
            title: "MISA's wording has not caught up",
            text: "MISA's Investor Guide (November 2026) still asks for documents \u201ccertified by the Saudi Embassy\u201d and does not mention apostilles. Under the Convention an apostille is the only formality a member country's document needs, and SAMA has told Saudi banks to accept apostilled documents. We confirm with MISA how it treats your documents before you file.",
          },
        ],
      },
      {
        id: "documents",
        title: "Which documents need certifying",
        blocks: [
          {
            type: "p",
            text: "For a foreign company's [MISA investment registration](/guides/misa-investment-registration):",
          },
          {
            type: "checklist",
            items: [
              {
                text: "The foreign shareholder's commercial registration, and the parent company's if it is from a different country.",
              },
              { text: "The foreign company's financial statements for the last financial year." },
              {
                text: "For later ownership changes, a partners' resolution authenticated by the Chamber of Commerce, or by the Saudi embassy for companies outside the Kingdom.",
              },
            ],
          },
          {
            type: "p",
            text: "The beneficial-owner papers MISA now asks for (an ownership chart, the articles, the owners' registrations, a passport copy for a non-resident individual and proof of the source of funds) go in with the application. Holders of Premium Residency are exempt from the company documents.",
          },
        ],
      },
      {
        id: "the-chain",
        title: "The usual chain, step by step",
        blocks: [
          { type: "h3", text: "From a member country" },
          {
            type: "steps",
            items: [
              {
                title: "Get a current document",
                detail: "A recent registry extract, or financial statements signed off the way your country requires.",
              },
              {
                title: "Notarise private papers",
                detail: "Board resolutions, powers of attorney and copies are usually certified by a notary first.",
              },
              {
                title: "Apostille",
                detail: "From the competent authority in the country that issued the document.",
              },
              {
                title: "Translate if asked",
                detail:
                  "MISA's FAQ says documents submitted to it need no translation; its property-ownership registration and other authorities may ask for one.",
              },
            ],
          },
          { type: "h3", text: "From a non-member country" },
          {
            type: "steps",
            items: [
              {
                title: "Certify it at home",
                detail: "The steps vary by country, usually a notary and then the foreign ministry.",
              },
              {
                title: "Saudi embassy or consulate",
                detail: "The chain ends with legalisation by the Saudi mission in the issuing country.",
              },
              {
                title: "Translate if asked",
                detail: "As above: MISA's FAQ says none is needed for registration; other steps may ask.",
              },
            ],
          },
        ],
      },
      {
        id: "inside-saudi",
        title: "Certifying documents inside Saudi Arabia",
        blocks: [
          {
            type: "p",
            text: "The Ministry of Foreign Affairs' e-portal handles document authentication, articles-of-incorporation authentication, electronic powers of attorney, apostille requests and apostille checks. It works through MOFA offices in Saudi Arabia, including desks at the Riyadh and Jeddah chambers of commerce, and through Saudi missions abroad.",
          },
          {
            type: "p",
            text: "MOFA also runs a commercial document certification service at MISA's one-stop service centres, for incorporation contracts, commercial registration extracts, financial statements and company powers of attorney.",
          },
          {
            type: "p",
            text: "The Hague Conference announced on 22 May 2026 that every apostille issued by Saudi Arabia can be verified on MOFA's online e-Register, which helps when a Saudi document goes abroad.",
          },
        ],
      },
      {
        id: "mistakes",
        title: "Common mistakes",
        blocks: [
          {
            type: "list",
            items: [
              "Following a guide that says Saudi Arabia is not in the Apostille Convention. It has been since 2022.",
              "Treating Canada or China as non-members. The Convention has applied to China since November 2023 and to Canada since January 2024.",
              "Assuming the UAE uses apostilles. It is not a member, so UAE documents still need legalisation.",
              "Preparing papers MISA's list does not ask for, while missing the beneficial-owner documents it now does.",
            ],
          },
          {
            type: "p",
            text: "Attestation and certified translation are also a [service of their own](/saudi/more-services), for documents you need outside a company setup.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does Saudi Arabia accept apostilles?",
        a: "Yes. The Apostille Convention has applied to Saudi Arabia since 7 December 2022, so a public document from another member country needs only an apostille from that country.",
      },
      {
        q: "Do UAE documents need Saudi embassy attestation?",
        a: "Yes. The UAE is not a party to the Apostille Convention, so UAE documents go through legalisation ending with the Saudi embassy or consulate.",
      },
      {
        q: "Which documents does MISA need certified?",
        a: "For a foreign company, its commercial registration (and its parent's, if from another country) and its last financial statements. Premium Residency holders are exempt.",
      },
      {
        q: "Do documents need an Arabic translation?",
        a: "MISA's FAQ says documents submitted to it need no translation. Its registration for owning property asks for translated documents, and other authorities may ask for Arabic.",
      },
      {
        q: "How do I check a Saudi apostille?",
        a: "On the Ministry of Foreign Affairs' online apostille e-Register, where every apostille issued by Saudi Arabia can be verified.",
      },
    ],
    sources: [hcchStatus, hcchSaudi, apostilleText, hcchRegister, mofaVerify, samaApostille, misaGuide],
    authorities: ["misa"],
    related: [
      "misa-investment-registration",
      "company-setup-saudi-arabia",
      "foreign-ownership-saudi-arabia",
      "commercial-registration-saudi-arabia",
    ],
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
    answer:
      "The commercial registration makes a company exist; the government platforms let it trade, hire and pay people. After the CR, a new company registers its National Address with SPL, completes zakat, tax and VAT registration with ZATCA, opens its labour file on Qiwa, registers staff with GOSI, uploads wage-protection files on Mudad and handles residency on Absher Business or Muqeem.",
    keyPoints: [
      "The National Address from SPL is the only location on the CR, and the unified number starting with 7 identifies the company.",
      "Registering the CR creates a tax number; the company then completes zakat and income tax registration with ZATCA.",
      "VAT registration is mandatory above SAR 375,000 of yearly revenue, and e-invoicing applies to every resident VAT taxpayer.",
      "Qiwa issues work permits, holds employment contracts and shows the company's Nitaqat range.",
      "GOSI covers occupational hazards for every worker; pension and unemployment cover Saudi workers.",
      "Every company on the commercial register subscribes to its local Chamber of Commerce.",
    ],
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "at-a-glance",
        title: "The platforms at a glance",
        blocks: [
          {
            type: "table",
            caption: "Platforms a new Saudi company registers on",
            head: ["Platform", "Run by", "What the company does there"],
            rows: [
              [
                "National Address",
                "Saudi Post (SPL)",
                "Registers the address that appears on the CR and in dealings with the ministries",
              ],
              [
                "ZATCA portal",
                "Zakat, Tax and Customs Authority",
                "Completes zakat and income tax registration, VAT and e-invoicing",
              ],
              [
                "Chamber of Commerce",
                "The local chamber",
                "Subscribes, as every company on the register must; some letters are certified here",
              ],
              [
                "Qiwa",
                "Ministry of Human Resources and Social Development",
                "Opens the labour file; work permits, contracts and the Nitaqat range",
              ],
              ["GOSI", "General Organization for Social Insurance", "Registers employees for social insurance"],
              [
                "Mudad",
                "Ministry of Human Resources and Social Development (Wage Protection Program)",
                "Uploads the wage-protection files that show salaries were paid",
              ],
              [
                "Absher Business and Muqeem",
                "Ministry of Interior; General Directorate of Passports",
                "Residency (iqama), exit and re-entry visas and other services for expatriate staff",
              ],
              [
                "Balady",
                "Ministry of Municipalities and Housing",
                "A municipal licence for premises, where the activity needs one",
              ],
            ],
          },
          {
            type: "p",
            text: "The order depends on the company. One with no staff in Saudi Arabia yet has little to do on Qiwa and GOSI at first; one opening premises may need a municipal licence early. This stage is [activation](/saudi/activation).",
          },
        ],
      },
      {
        id: "national-address",
        title: "National Address (SPL)",
        blocks: [
          {
            type: "p",
            text: "Saudi Post (SPL) describes the National Address as a mandatory condition for all parties, used in dealings with the ministries of Interior, Labour and Commerce. Under the 2025 [Commercial Register Law](/guides/commercial-registration-saudi-arabia) it is the only location shown on the CR, and the company's unified number, starting with 7, is its official identifier.",
          },
        ],
      },
      {
        id: "zatca",
        title: "ZATCA: zakat, income tax, VAT and e-invoicing",
        blocks: [
          {
            type: "p",
            text: "Registering with the Ministry of Commerce generates a tax identification number. The company then logs in to ZATCA to complete its zakat and income tax registration. Tax follows ownership: zakat on the share owned by Saudis and GCC citizens, income tax on the share owned by other foreign owners.",
          },
          {
            type: "table",
            caption: "VAT registration thresholds, from ZATCA's guidelines",
            head: ["Revenue over the past or next 12 months", "VAT registration"],
            rows: [
              ["Above SAR 375,000", "Mandatory"],
              ["SAR 187,500 to SAR 375,000", "Optional"],
              ["Below SAR 187,500", "Not required"],
            ],
          },
          {
            type: "p",
            text: "E-invoicing (Fatoorah) has applied to every resident VAT taxpayer since 4 December 2021. The second phase, connecting invoicing systems to ZATCA, has been rolled out in groups since 1 January 2023.",
          },
        ],
      },
      {
        id: "qiwa",
        title: "Qiwa: the labour file, permits and contracts",
        blocks: [
          {
            type: "p",
            text: "Opening a new company's file with the Ministry of Human Resources needs the MISA investment registration, the CR and a file-opening request number. From then on, most employment work runs on Qiwa:",
          },
          {
            type: "list",
            items: [
              "Work permits for expatriate staff are issued and renewed on Qiwa. The first permit is due within 90 days of the worker's arrival, and a valid permit is a condition for issuing or renewing the iqama.",
              "Employment contracts are created and documented on Qiwa, and count as certified once the employee accepts them.",
              "Qiwa shows the company's Nitaqat range (Platinum, High Green, Medium Green, Low Green or Red). A company in the Red range cannot issue or renew work permits.",
              "Since 15 April 2026 a Saudi employee counts towards Saudisation only if the contract is documented on Qiwa.",
            ],
          },
        ],
      },
      {
        id: "gosi",
        title: "GOSI: social insurance",
        blocks: [
          {
            type: "p",
            text: "Under the Social Insurance Law of 2024, occupational-hazards cover is mandatory for every worker in the Kingdom, whatever their nationality. The pension and unemployment branches cover Saudi workers.",
          },
          {
            type: "p",
            text: "Government bodies ask for a GOSI certificate before they amend or cancel a commercial registration, issue licences, approve recruitment from abroad, or accept and pay a company's tenders. A company that falls behind with GOSI finds other doors closing.",
          },
        ],
      },
      {
        id: "mudad",
        title: "Mudad: wage protection",
        blocks: [
          {
            type: "p",
            text: "Wage-protection files, which show that salaries were paid, can only be uploaded on Mudad. Before the first upload the company must be registered with the Ministry of Human Resources and with GOSI, and have bank accounts for itself and its employees.",
          },
        ],
      },
      {
        id: "residency",
        title: "Absher Business and Muqeem: residency and visas",
        blocks: [
          {
            type: "p",
            text: "Absher Business is the Ministry of Interior's platform for establishments and their owners. Muqeem handles residency services for expatriate staff with the General Directorate of Passports. MISA routes exit and re-entry visas through Absher for investors and through Muqeem for senior professions. Which platform a task runs on can depend on the company and the employee, so we confirm it case by case.",
          },
        ],
      },
      {
        id: "chamber",
        title: "Chamber of Commerce",
        blocks: [
          {
            type: "p",
            text: "Under the Chambers of Commerce Law of 2020, every company in the commercial register subscribes to its local chamber, and subscription fees start three years after registration. Some requests to the Ministry of Human Resources and GOSI still need letters certified by the chamber.",
          },
          {
            type: "p",
            text: "Keeping all of these current, from permits to the annual confirmations, is the everyday work of [PRO/GRO support](/saudi/pro-services).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is Qiwa used for?",
        a: "Qiwa is the Ministry of Human Resources platform where companies issue and renew work permits, document employment contracts and see their Nitaqat (Saudisation) range.",
      },
      {
        q: "What is the difference between Muqeem and Absher Business?",
        a: "Both are Ministry of Interior platforms. Absher Business serves establishments and their owners; Muqeem, with the General Directorate of Passports, handles residency services for expatriate staff. MISA routes investors' exit and re-entry visas through Absher and senior professions' through Muqeem.",
      },
      {
        q: "When does a Saudi company need to register for VAT?",
        a: "When its revenue over the past 12 months, or expected over the next 12, exceeds SAR 375,000. Registration is optional from SAR 187,500.",
      },
      {
        q: "Is Chamber of Commerce membership mandatory?",
        a: "Yes. Under the Chambers of Commerce Law, every company in the commercial register subscribes to its local chamber.",
      },
      {
        q: "Do expatriate employees need GOSI registration?",
        a: "Yes, for occupational hazards, which covers every worker in the Kingdom. The pension and unemployment branches cover Saudi workers.",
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
    authorities: ["spl", "zatca", "qiwa", "hrsd", "absher-business", "muqeem", "balady"],
    related: [
      "commercial-registration-saudi-arabia",
      "company-setup-saudi-arabia",
      "llc-vs-branch-saudi-arabia",
      "misa-investment-registration",
    ],
  },
  {
    slug: "company-setup-saudi-arabia",
    title: "How to set up a company in Saudi Arabia as a foreigner",
    short: "Company setup in Saudi Arabia",
    seo: {
      title: "Company Setup in Saudi Arabia: A Guide for Foreigners",
      description:
        "Company setup in Saudi Arabia for foreign companies and founders: the route, MISA registration, documents, the CR and activation under the 2025 rules.",
      primaryKeyword: "company setup in Saudi Arabia",
    },
    answer:
      "A foreign company or founder sets up in Saudi Arabia in four stages: choose the route and activities, register the investment with MISA, form the company and get its commercial registration (CR), then activate it on the government platforms. GCC nationals with no foreign partners skip MISA. Who owns the company and what it will do decide the details.",
    keyPoints: [
      "Three routes: foreign investor (MISA registration), entrepreneur (MISA registration with a support letter) and GCC national (straight to the Ministry of Commerce).",
      "Since 2025 MISA registers investments instead of licensing them, and a CR no longer expires: it is confirmed every year.",
      "100% foreign ownership is possible in most activities; some need a Saudi partner, minimum capital or MISA's approval.",
      "Documents issued abroad need an apostille or embassy legalisation, depending on the country.",
      "After the CR comes activation: National Address, ZATCA, Qiwa, GOSI, residency platforms, the Chamber of Commerce and a bank account.",
    ],
    reviewed: "2026-12-18",
    published: "2026-12-18",
    sections: [
      {
        id: "route",
        title: "Find your route",
        step: 1,
        blocks: [
          {
            type: "table",
            caption: "The three setup routes",
            head: ["Route", "Who it is for", "First registration"],
            rows: [
              [
                "[Foreign investor](/saudi/foreign-investors)",
                "Foreign companies, and holders of Saudi Premium Residency",
                "MISA investment registration",
              ],
              [
                "[Entrepreneur](/saudi/entrepreneur)",
                "Founders of innovative or technology startups backed by a support body MISA approves",
                "MISA registration as an entrepreneurial establishment",
              ],
              [
                "[GCC national](/saudi/gcc)",
                "GCC citizens, and GCC companies with no foreign owners",
                "Ministry of Commerce, with no MISA registration",
              ],
            ],
          },
          {
            type: "p",
            text: "If you are a foreign individual with no company abroad and no Premium Residency, read [who registers with MISA](/guides/misa-investment-registration) first: MISA's published list shows no route for you, and the usual answer is to invest through a company you own.",
          },
          {
            type: "p",
            text: "The three routes are compared step by step on [the routes page](/saudi).",
          },
        ],
      },
      {
        id: "activities",
        title: "Pin down the activities, ownership and legal form",
        step: 2,
        blocks: [
          {
            type: "p",
            text: "Everything that follows depends on the activity codes you register (ISIC4). Each code is in an available or a restricted track, and some come with a minimum Saudi share, minimum capital or a licence from another authority.",
          },
          {
            type: "p",
            text: "100% foreign ownership is possible in most activities. The exceptions, and the old negative list that many websites still quote, are in [100% foreign ownership in Saudi Arabia](/guides/foreign-ownership-saudi-arabia).",
          },
          {
            type: "p",
            text: "Decide the legal form at the same time. The two usual forms for a foreign company are a limited liability company and a branch: [LLC or branch](/guides/llc-vs-branch-saudi-arabia) compares them.",
          },
        ],
      },
      {
        id: "documents",
        title: "Prepare and certify the documents",
        step: 3,
        blocks: [
          {
            type: "checklist",
            items: [
              {
                text: "The foreign shareholder's commercial registration, and the parent company's if it is from another country.",
              },
              { text: "The foreign company's financial statements for the last financial year." },
              {
                text: "The beneficial-owner papers: an ownership chart, articles showing ownership, the owners' registrations, a passport copy for a non-resident individual and proof of the source of funds.",
              },
              { text: "Whatever the activity itself requires." },
            ],
          },
          {
            type: "p",
            text: "Documents issued abroad must be certified for use in Saudi Arabia. Saudi Arabia has accepted apostilles since December 2022, so documents from member countries need one; others still go through embassy legalisation. MISA's own guide still says \u201cSaudi Embassy\u201d, so confirm with MISA first. Details in [document attestation](/guides/document-attestation-saudi-arabia).",
          },
        ],
      },
      {
        id: "misa",
        title: "Register the investment with MISA",
        step: 4,
        blocks: [
          {
            type: "p",
            text: "A foreign investor registers with the Ministry of Investment before investing. Since early 2025 this is a registration, not a licence. You apply on MISA's portal, sign its declarations, pay the fee MISA sets, and keep the registration valid with an annual update. Full detail in [MISA investment registration](/guides/misa-investment-registration).",
          },
        ],
      },
      {
        id: "cr",
        title: "Form the company and get the CR",
        step: 5,
        blocks: [
          {
            type: "p",
            text: "With the registration certificate, the company is incorporated on the Saudi Center for Competitiveness and Business platform and entered in the commercial register. Entry in the register gives a company its legal personality, and the CR number is its unified number, starting with 7.",
          },
          {
            type: "p",
            text: "Under the 2025 Commercial Register Law the CR no longer expires. It is confirmed every year, and a missed confirmation suspends the CR and the licences under it. See [commercial registration](/guides/commercial-registration-saudi-arabia).",
          },
        ],
      },
      {
        id: "activation",
        title: "Activate the company",
        step: 6,
        blocks: [
          {
            type: "p",
            text: "A CR alone does not let a company trade, hire or invoice. Activation registers it on the platforms it will use:",
          },
          {
            type: "checklist",
            items: [
              { text: "National Address with Saudi Post (SPL).", logos: ["spl"] },
              {
                text: "Zakat, income tax and, above the threshold, VAT with ZATCA, plus e-invoicing.",
                logos: ["zatca"],
              },
              {
                text: "The labour file on Qiwa, social insurance with GOSI and wage protection on Mudad.",
                logos: ["qiwa"],
              },
              { text: "Residency and visas on Absher Business or Muqeem.", logos: ["absher-business", "muqeem"] },
              { text: "Subscription to the local Chamber of Commerce, and a bank account linked to the company." },
            ],
          },
          {
            type: "p",
            text: "What each platform does, and in what order: [the Saudi government portals](/guides/saudi-government-portals). How we run this stage: [activation](/saudi/activation).",
          },
        ],
      },
      {
        id: "after-setup",
        title: "Keep the company in good standing",
        step: 7,
        blocks: [
          {
            type: "checklist",
            items: [
              { text: "MISA's annual update of the investment registration.", logos: ["misa"] },
              { text: "The CR's annual confirmation, and updates to registered data within 15 days of a change." },
              { text: "The beneficial-owner register, confirmed every year." },
              { text: "Zakat, tax and VAT filings with ZATCA.", logos: ["zatca"] },
              {
                text: "Work permits, contracts, iqamas and wage protection on Qiwa, Muqeem and Mudad.",
                logos: ["qiwa", "muqeem"],
              },
            ],
          },
          {
            type: "p",
            text: "This is the everyday work of [PRO/GRO support](/saudi/pro-services).",
          },
        ],
      },
      {
        id: "mistakes",
        title: "Where setups go wrong",
        blocks: [
          {
            type: "list",
            items: [
              "Registering the wrong activity codes, which brings the wrong conditions.",
              "Following guides written before 2025: the \u201cMISA licence\u201d, the old negative list, \u201cCR renewal\u201d.",
              "Sending documents without the right certification for the country they come from.",
              "Starting work before registration. A foreign company that does so is jointly liable with the people involved.",
              "Treating the CR as the finish line. Activation decides when the company can actually trade.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can a foreigner set up a company in Saudi Arabia?",
        a: "Yes. A foreign company registers its investment with MISA, then forms the Saudi company and gets its CR. Foreign individuals can register if they hold Premium Residency or qualify as a supported entrepreneur.",
      },
      {
        q: "Do I need a Saudi partner?",
        a: "Not for most activities. Some, such as communications, need a minimum Saudi share. The foreign ownership guide lists them.",
      },
      {
        q: "Do I need to be in Saudi Arabia to set up a company?",
        a: "Most of the process can be prepared remotely. Some steps may need you in person, depending on your case.",
      },
      {
        q: "How much does company setup in Saudi Arabia cost?",
        a: "It depends on the activities, the legal form and the government fees for your case, so we do not publish prices. After the first call you receive a written scope, timeline and estimate.",
      },
    ],
    sources: [misaGuide, investmentLaw, misaFaq, scbcService, crLaw, companiesLaw, hcchStatus, zatcaZakatReg],
    related: [
      "misa-investment-registration",
      "foreign-ownership-saudi-arabia",
      "llc-vs-branch-saudi-arabia",
      "commercial-registration-saudi-arabia",
    ],
  },
];

/** Reading order: the pillar guide first, then one guide per stage, in the pillar's stage order. */
const order = [
  "company-setup-saudi-arabia",
  "foreign-ownership-saudi-arabia",
  "llc-vs-branch-saudi-arabia",
  "document-attestation-saudi-arabia",
  "misa-investment-registration",
  "commercial-registration-saudi-arabia",
  "saudi-government-portals",
];

export const guides: Guide[] = order.flatMap((slug) => all.filter((g) => g.slug === slug));
