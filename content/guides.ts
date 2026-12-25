import { runningGuides } from "./guides-running";
import { setupGuides } from "./guides-setup";
import { situationGuides } from "./guides-situation";
import type { Guide } from "./types";

/**
 * The guides, one search question each. House rules for the words: say who does what, in the order it happens;
 * explain a thing once; use an example where a rule is hard to picture. Facts only from the sources listed with
 * each guide. No prices of ours, no government fee amounts and no processing times (legal deadlines are fine).
 * The booklet in assets/booklet tells the same story: change a rule there and here together.
 */
const all: Guide[] = [...setupGuides, ...runningGuides, ...situationGuides];

/** How the guides are listed: the setup in stage order, then the guides for one situation. */
const groups = [
  {
    id: "setting-up",
    title: "Setting up, step by step",
    slugs: [
      "company-setup-saudi-arabia",
      "foreign-ownership-saudi-arabia",
      "llc-vs-branch-saudi-arabia",
      "document-attestation-saudi-arabia",
      "misa-investment-registration",
      "commercial-registration-saudi-arabia",
      "balady-licence-saudi-arabia",
      "business-bank-account-saudi-arabia",
      "saudi-government-portals",
    ],
  },
  {
    id: "running",
    title: "Tax and running the company",
    slugs: [
      "company-renewal-calendar-saudi-arabia",
      "vat-registration-saudi-arabia",
      "corporate-tax-zakat-saudi-arabia",
      "closing-company-saudi-arabia",
    ],
  },
  {
    id: "staff",
    title: "Staff",
    slugs: [
      "saudization-nitaqat-saudi-arabia",
      "work-visa-saudi-arabia",
      "iqama-renewal-employers-saudi-arabia",
      "qiwa-saudi-arabia",
      "gosi-registration-saudi-arabia",
    ],
  },
  {
    id: "your-situation",
    title: "For your situation",
    slugs: [
      "company-setup-jeddah",
      "start-business-saudi-arabia-from-uae",
      "start-business-saudi-arabia-from-india",
      "start-business-saudi-arabia-from-pakistan",
      "investor-visa-saudi-arabia",
      "premium-residency-saudi-arabia",
      "trademark-registration-saudi-arabia",
      "regional-headquarters-saudi-arabia",
    ],
  },
];

export const guideGroups: { id: string; title: string; guides: Guide[] }[] = groups.map(({ id, title, slugs }) => ({
  id,
  title,
  guides: slugs.flatMap((slug) => all.filter((g) => g.slug === slug)),
}));

export const guides: Guide[] = guideGroups.flatMap((g) => g.guides);
