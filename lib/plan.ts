/**
 * "Papers you need": from up to three answers to the list of papers of one case.
 * Every rule here is one the guides and route pages already give, with their sources. Nothing in this file touches the
 * page, so tests/plan.test.ts can go through every combination.
 */
import { COUNTRIES, FIRST, KINDS, OWNERS, type Country } from "@/content/plan";
import type { Activity, Prepare } from "@/content/types";

export type Owner = (typeof OWNERS)[number]["id"];

export type Answers = {
  owner: Owner | "";
  /** Only asked when a company abroad is the owner. "other" when it is not on the list. */
  country: string;
  /** The slug of an activity, "other", or nothing yet. */
  activity: string;
};
export const NO_ANSWERS: Answers = { owner: "", country: "", activity: "" };

/** The questions of a case, in the order they are asked. */
export const questions = (a: Answers): (keyof Answers)[] =>
  a.owner === "none"
    ? ["owner"]
    : a.owner === "" || a.owner === "company"
      ? ["owner", "country", "activity"]
      : ["owner", "activity"];

export type Paper = { id: string; text: string; note?: string };
export type Plan = {
  /** Whose list it is: "For a school or training centre in Jeddah, owned by …" */
  title: string;
  /** True once every question of the case is answered. */
  own: boolean;
  /** What to know before anything else, for the cases that end badly without it. */
  first?: string;
  /** Which stamp the papers from abroad need. */
  stamp?: string;
  papers: { title: string; items: Paper[] }[];
  facts: { label: string; value: string }[];
  /** The pages that explain the rest. */
  more: { href: string; label: string }[];
};

/** What the list reads from an activity, so the page only sends that much to the phone. */
export type PlanActivity = Pick<Activity, "slug" | "what" | "glance" | "prepare">;
export const forPlan = ({ slug, what, glance, prepare }: Activity): PlanActivity => ({
  slug,
  what,
  glance,
  prepare,
});

export const textOf = (p: Prepare) => (typeof p === "string" ? p : p.text);
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export const inside = (c: Country) => c.as ?? c.name;

/** Whether one apostille is enough for papers from this country on this day. */
export const takesApostille = (c: Country, today: string) =>
  typeof c.apostille === "string" ? today >= c.apostille : c.apostille;

/** Facts of a licence page that are MISA's conditions. Gulf citizens register without MISA. */
const FOREIGN_FACTS = new Set([
  "Foreign ownership",
  "Saudi partner",
  "Minimum capital",
  "100% foreign",
  "MISA registration",
  "Software",
  "Startups",
  "Online shops",
]);

const OWNED: Record<Exclude<Owner, "none">, string> = {
  company: "owned by a company abroad",
  gcc: "owned by Gulf citizens",
  startup: "in your own name, as a startup founder",
  residency: "in your own name, with Premium Residency",
};

const MORE: Record<Exclude<Owner, "none">, Plan["more"][number]> = {
  company: { href: "/saudi/foreign-investors", label: "All the steps, for a company abroad" },
  gcc: { href: "/saudi/gcc", label: "All the steps, for Gulf citizens" },
  startup: { href: "/saudi/entrepreneur", label: "All the steps, for a startup" },
  residency: { href: "/guides/premium-residency-saudi-arabia", label: "More on Premium Residency" },
};

function stampText(country: Country | undefined, asked: string, today: string) {
  if (!country)
    return asked === "other"
      ? "Papers from abroad need an official stamp. Which one depends on the country, so ask us before you send anything."
      : "Papers from abroad need an official stamp. Which one depends on the country.";
  const from = inside(country);
  return takesApostille(country, today)
    ? `Each paper from ${from} needs one stamp, called an apostille. The authorities there give it. The guide of the Ministry of Investment (MISA) still asks for the Saudi embassy instead, so ask us before you send any originals.`
    : `Papers from ${from} are stamped by the authorities there first, and then by the Saudi embassy or consulate.`;
}

/** The kinds of business a startup letter is written for. */
const STARTUP = new Set(["", "other", "technology"]);

export function makePlan(a: Answers, activities: PlanActivity[], today: string): Plan | null {
  if (a.owner === "none") return null;
  const owner = a.owner || "company";
  const activity = activities.find((x) => x.slug === a.activity);
  const country = owner === "company" ? COUNTRIES.find((c) => c.id === a.country) : undefined;
  const misa = owner !== "gcc";
  const foreign = owner === "company" || owner === "residency";

  const what = activity?.what ?? "a company";
  const owned = country ? `owned by your company in ${inside(country)}` : OWNED[owner];

  const glance = (activity?.glance ?? []).filter((f) =>
    misa ? f.label !== "Startups" : !FOREIGN_FACTS.has(f.label),
  );
  const before =
    owner === "startup" && !STARTUP.has(a.activity)
      ? `This way is for a product that is new here or uses emerging technology. An ordinary ${activity!.what.replace(/^an? /, "")} belongs on the [foreign investor route](/saudi/foreign-investors), with a company abroad as the owner. The rules on ownership and capital below come from there. Ask us or MISA first which of them apply to you.`
      : FIRST.find((x) => x.activity === a.activity && (x.owners as readonly string[]).includes(owner))?.text;
  const facts = [
    {
      label: "You register first with",
      value: misa ? "The Ministry of Investment (MISA)" : "The Ministry of Commerce",
    },
    ...(foreign
      ? glance.length
        ? glance
        : [
            { label: "Foreign ownership", value: "Up to 100% in many activities" },
            { label: "Minimum capital", value: "Only in some activities" },
          ]
      : owner === "startup"
        ? [
            { label: "Whose name", value: "Your own, with the partners you name" },
            ...(glance.some((f) => f.label === "Minimum capital")
              ? []
              : [{ label: "Minimum capital", value: "No general one for startups. Your activity can have one" }]),
            ...glance,
          ]
        : [
            { label: "MISA’s rules for foreign owners", value: "Do not apply to you" },
            { label: "Zakat or income tax", value: "Zakat, as for Saudis" },
            ...glance,
          ]),
  ];

  const how = country
    ? takesApostille(country, today)
      ? "with the apostille stamp"
      : "stamped there and by the Saudi embassy"
    : "with the official stamp";
  const first: Paper[] = [];
  if (owner === "company")
    first.push(
      {
        id: "reg",
        text: `The registration of your company${country ? ` in ${inside(country)}` : ""}, ${how}`,
        note: "If it belongs to a company in another country, that company’s registration too.",
      },
      {
        id: "acc",
        text: `Its financial statements for last year, ${country && !takesApostille(country, today) ? "with the same stamps" : "with the same stamp"}`,
      },
      { id: "own", text: "A chart of who owns it, up to real people, with the papers that prove it" },
      { id: "pas", text: "Passport copies of the owners" },
      { id: "mon", text: "Proof of where the money comes from" },
    );
  if (owner === "residency")
    first.push(
      { id: "prr", text: "Proof of your Premium Residency", note: "You do not need papers of a company abroad." },
      { id: "pas", text: "Your passport copy" },
    );
  if (owner === "startup")
    first.push(
      {
        id: "let",
        text: "A support letter from a Saudi university or an accredited incubator",
        note: "Ask them first whether the Ministry of Investment accepts their letter.",
      },
      { id: "pas", text: "Your passport copy" },
      { id: "biz", text: "A short description of the product and how it earns money" },
      {
        id: "noc",
        text: "If you already work in Saudi Arabia: a letter from your employer that they do not object, and a copy of your iqama",
      },
    );
  if (owner === "gcc")
    first.push(
      { id: "ids", text: "ID copies of every owner" },
      { id: "own", text: "If a company is the owner: its papers, showing that only Gulf citizens stand behind it" },
    );
  first.push({
    id: "say",
    text: "Three short sentences: what you will sell, who will buy it, and where the goods and the people come from",
  });

  const more: Paper[] = (activity?.prepare ?? []).flatMap((p, i) => {
    const plan = typeof p === "string" ? undefined : p.plan;
    if (plan === "covered" || (plan === "foreign" && !foreign) || (plan === "company" && owner !== "company"))
      return [];
    // The product description of a technology company is on every startup's list already.
    if (owner === "startup" && activity?.slug === "technology" && i === 0) return [];
    return [{ id: `${activity!.slug}${i}`, text: textOf(p) }];
  });

  const later: Paper[] = [
    { id: "lea", text: "A rental contract that is registered on Ejar", note: "Show us the place before you sign." },
    {
      id: "sig",
      text: "The Saudi ID or iqama of the manager, and of anybody else who will run the bank account",
      ...(misa && { note: "If the manager still has to come from abroad: the passport first, then the iqama." }),
    },
  ];

  return {
    title: `For ${what} in Jeddah, ${owned}`,
    own: Boolean(a.owner) && questions(a).every((q) => a[q]),
    first: before,
    stamp:
      owner === "company"
        ? stampText(country, a.country, today)
        : owner === "gcc"
          ? "If a company at home is the owner: papers from Bahrain and Oman need a stamp called an apostille. Papers from the Emirates, Kuwait and Qatar go through the Saudi embassy."
          : undefined,
    papers: [
      { title: "To start", items: first },
      ...(more.length ? [{ title: `For ${what}`, items: more }] : []),
      { title: "Later, for the place and the bank", items: later },
    ],
    facts,
    more: [
      MORE[owner],
      ...(activity ? [{ href: `/saudi/licences/${activity.slug}`, label: `The rules for ${what}` }] : []),
    ],
  };
}

/* ---- The address of a list. It stands behind the #, which browsers keep to themselves. ---- */

const known = (list: readonly { id: string }[], v: string | null) => (v && list.some((x) => x.id === v) ? v : "");

export function toHash(a: Answers, ticks: ReadonlySet<string>) {
  const q = new URLSearchParams();
  if (a.owner) q.set("owner", a.owner);
  if (a.country && questions(a).includes("country")) q.set("from", a.country);
  if (a.activity) q.set("does", a.activity);
  if (ticks.size) q.set("have", [...ticks].join("."));
  return q.toString();
}

/** Reads what toHash wrote, and drops everything it does not know. */
export function fromHash(hash: string) {
  const q = new URLSearchParams(hash.replace(/^[#?]/, ""));
  const answers: Answers = {
    owner: known(OWNERS, q.get("owner")) as Answers["owner"],
    country: q.get("from") === "other" ? "other" : known(COUNTRIES, q.get("from")),
    activity: known(KINDS, q.get("does")),
  };
  const ticks = new Set((q.get("have") ?? "").split(".").filter((x) => /^([a-z]{3}|[a-z-]{4,20}\d)$/.test(x)));
  return { answers, ticks };
}

/** An answer in the words of its button, or nothing. */
export function answerText(a: Answers, q: keyof Answers) {
  const label = (list: readonly { id: string; label: string }[]) => list.find((x) => x.id === a[q])?.label;
  if (q === "owner") return label(OWNERS);
  if (q === "activity") return label(KINDS);
  return a.country === "other" ? "Another country" : COUNTRIES.find((c) => c.id === a.country)?.name;
}

/** The message WhatsApp opens with. The link in it opens the same list for the adviser. */
export function planMessage(a: Answers, plan: Plan | null, ticks: ReadonlySet<string>, link: string) {
  const names = { owner: "Owner", country: "Country of the company", activity: "It will do" };
  const have = (plan?.papers.flatMap((g) => g.items) ?? []).filter((p) => ticks.has(p.id));
  return [
    "Hello Wasl Arabia, I want to open a company in Jeddah. Can you help me with the papers?",
    "",
    ...questions(a).flatMap((q) => (a[q] ? [`${names[q]}: ${answerText(a, q)}`] : [])),
    ...(have.length ? ["", "I already have:", ...have.map((p) => `- ${plain(p.text)}`)] : []),
    ...(plan?.own ? ["", `My list: ${link}`] : []),
  ].join("\n");
}
