/**
 * The setup plan: from four answers to the steps, the papers and the usual hold-ups of one case.
 * Every rule here is one the guides and route pages already give, with their sources. Nothing in this file touches the
 * page, so tests/plan.test.ts can go through every combination.
 */
import { COUNTRIES, FIRST, MOVES, OWNERS, type Country } from "@/content/plan";
import type { Activity, Prepare } from "@/content/types";
import type { LogoId } from "./logos";

export type Owner = (typeof OWNERS)[number]["id"];
export type Moves = (typeof MOVES)[number]["id"];

export type Answers = {
  owner: Owner | "";
  /** The slug of an activity, "other", or nothing yet. */
  activity: string;
  /** Only asked when a company abroad is the owner. "other" when it is not on the list. */
  country: string;
  moves: Moves | "";
};
export const NO_ANSWERS: Answers = { owner: "", activity: "", country: "", moves: "" };

export type Paper = { id: string; text: string; note?: string };
export type PlanStep = {
  title: string;
  text: string;
  logos?: LogoId[];
  /** Who else has to agree, for the step about licences. */
  bodies?: { who: string; what: string }[];
};
export type Plan = {
  title: string;
  /** True once the visitor has said who owns the company and what it does. */
  own: boolean;
  /** What to know before anything else, for the cases that end badly without it. */
  first?: string;
  facts: { label: string; value: string }[];
  steps: PlanStep[];
  papers: { title: string; items: Paper[] }[];
  delays: string[];
  /** The page that explains this route. */
  more: { href: string; label: string };
};

/** What the plan reads from an activity, so the page only sends that much to the phone. */
export type PlanActivity = Pick<Activity, "slug" | "name" | "what" | "glance" | "approvals" | "prepare" | "delays">;
export const forPlan = ({ slug, name, what, glance, approvals, prepare, delays }: Activity): PlanActivity => ({
  slug,
  name,
  what,
  glance,
  approvals,
  prepare,
  delays,
});

export const textOf = (p: Prepare) => (typeof p === "string" ? p : p.text);
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export const inside = (c: Country) => c.as ?? c.name;
const start = (s: string) => s[0].toUpperCase() + s.slice(1);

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
  company: "owned by your company abroad",
  gcc: "owned by Gulf citizens",
  startup: "in your own name, as a startup founder",
  residency: "in your own name, with Premium Residency",
};

const MORE: Record<Exclude<Owner, "none">, Plan["more"]> = {
  company: { href: "/saudi/foreign-investors", label: "More on foreign investor setup" },
  gcc: { href: "/saudi/gcc", label: "More on setup for GCC nationals" },
  startup: { href: "/saudi/entrepreneur", label: "More on entrepreneur setup" },
  residency: { href: "/guides/premium-residency-saudi-arabia", label: "More on Premium Residency" },
};

function stamp(country: Country | undefined, asked: string, today: string) {
  if (!country)
    return asked === "other"
      ? "Which stamp your country’s papers need depends on whether it is in the Apostille Convention. We look it up with you before you post anything."
      : "Some countries’ papers need one apostille, others go through the Saudi embassy. Choose your country and you see which.";
  const name = start(inside(country));
  if (takesApostille(country, today))
    return `${name} is in the Apostille Convention, so one certificate from the authorities there is enough for each paper. MISA’s own guide still asks for the Saudi embassy, so we confirm it with MISA before you post any originals.`;
  return `${name} is not in the Apostille Convention${typeof country.apostille === "string" ? " yet" : ""}. The papers are certified there first, and then by the Saudi embassy or consulate.`;
}

const MISA = "Ministry of Investment (MISA)";
const BALADY = "Your municipality, through Balady";
/** The kinds of business a startup letter is written for. */
const STARTUP = new Set(["", "other", "technology"]);

export function makePlan(a: Answers, activities: PlanActivity[], today: string): Plan | null {
  if (a.owner === "none") return null;
  const owner = a.owner || "company";
  const activity = activities.find((x) => x.slug === a.activity);
  const country = owner === "company" ? COUNTRIES.find((c) => c.id === a.country) : undefined;
  const manager = a.moves === "manager" || a.moves === "both";
  const staff = a.moves === "staff" || a.moves === "both";
  const own = Boolean(a.owner && a.activity);
  const misa = owner !== "gcc";
  const foreign = owner === "company" || owner === "residency";

  const what = start(activity?.what ?? "a company");
  const owned = country ? `owned by your company in ${inside(country)}` : OWNED[owner];

  const glance = (activity?.glance ?? []).filter((f) =>
    misa ? f.label !== "Startups" : !FOREIGN_FACTS.has(f.label),
  );
  const before =
    owner === "startup" && !STARTUP.has(a.activity)
      ? `This route is for a product that is new here or uses emerging technology. An ordinary ${activity!.what.replace(/^an? /, "")} belongs on the [foreign investor route](/saudi/foreign-investors), with a company abroad as the owner. The ownership and capital conditions below come from that route. Ask us or MISA first which of them apply to you.`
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

  // The municipal licence and MISA have their own words in the steps. MISA comes back when a company with foreign
  // owners buys property.
  const bodies = activity?.approvals
    .filter((x) => x.who !== BALADY && (x.who !== MISA || (misa && a.activity === "real-estate")))
    .map((x) => ({ who: x.who, what: x.what }));

  const steps: PlanStep[] = [
    {
      title: "First call",
      text: "15 to 30 minutes about the activity, the owners and the conditions. After it you get this plan in writing, checked for your case.",
    },
  ];
  if (owner === "company") steps.push({ title: "Papers certified", text: stamp(country, a.country, today) });
  if (owner === "startup")
    steps.push({
      title: "Support letter",
      text: "From a Saudi university or an accredited incubator. It names your activity with its official code, and who owns what share. Ask them whether MISA accepts their letter before you join a programme.",
    });
  if (owner === "gcc")
    steps.push({
      title: "Papers from home",
      text: "If you come as an individual there is usually little to certify. If a company is the owner, papers from Bahrain and Oman need an apostille. Papers from the Emirates, Kuwait and Qatar go through the Saudi embassy.",
    });
  if (misa)
    steps.push({
      title: owner === "startup" ? "Registration as an entrepreneur" : "Registration with MISA",
      text: "We prepare the application and you sign the declarations. Once MISA approves, you have 15 working days to pay its fee, or the registration is void.",
      logos: ["misa"],
    });
  steps.push({
    title: "Commercial registration",
    text: `${misa ? "With the certificate from MISA you form the company at the Ministry of Commerce" : "You form the company at the Ministry of Commerce, as a Saudi would"}. That takes a name, the articles of association and a manager. From this day the company exists.`,
  });
  if (manager)
    steps.push({
      title: "The manager’s visa and residence permit",
      text: misa
        ? "The name has to be on the commercial registration. MISA has a visa service of its own for general managers. After arrival come the work permit and the iqama. The bank needs that iqama too, so start early."
        : "A Gulf citizen enters with an ID card and needs neither. A manager of another nationality needs a visa, then the work permit and the iqama. The bank asks for that iqama, so start early.",
      logos: ["qiwa", "muqeem"],
    });
  steps.push(
    {
      title: "Address and tax",
      text: "The National Address comes first, because every other office asks for it. Then the tax or zakat file with ZATCA, and the Jeddah Chamber.",
      logos: ["spl", "zatca"],
    },
    {
      title: "Licences for the premises and the work",
      text: `Every place of business needs a municipal licence on Balady for that exact address. ${bodies?.length ? "Depending on what you do, these have to agree as well." : "Some activities also need their own regulator."} The licences for your activities are due within 90 days of the commercial registration, unless the authority gives you longer.`,
      logos: ["balady"],
      bodies,
    },
    {
      title: "Bank account",
      text: `We ask two or three banks what they want to see, and you apply with one complete file. ${manager && misa ? "The manager can start with a passport, but the bank needs the iqama within 90 days. " : "Whoever runs the account has to be Saudi or hold an iqama, so decide early who that is. "}An account that stays empty for 90 days is closed.`,
    },
  );
  if (staff)
    steps.push({
      title: "Your first staff",
      text: "The social insurance file (GOSI) is due within 10 days of the first hire, and contracts go on Qiwa. Plan with two work visas at the start. You get more as you hire Saudis.",
      logos: ["qiwa"],
    });
  steps.push({
    title: "Open",
    text: `You can trade and send invoices. ${staff ? "" : "When you hire somebody, the social insurance file (GOSI) is due within 10 days. "}From here on there are [dates to keep](/renewal-dates) every year.`,
  });

  const how = country
    ? takesApostille(country, today)
      ? "with an apostille"
      : "certified by the Saudi embassy"
    : "certified";
  const first: Paper[] = [];
  if (owner === "company")
    first.push(
      {
        id: "reg",
        text: `The registration of your company${country ? ` in ${inside(country)}` : ""}, ${how}`,
        note: "If it belongs to a company in another country, that company’s registration too.",
      },
      { id: "acc", text: `Its financial statements for last year, ${how}` },
      { id: "own", text: "A chart of the owners, up to real people, with the papers that prove it" },
      { id: "pas", text: "Passport copies of the owners, and proof of where the money comes from" },
    );
  if (owner === "residency")
    first.push(
      { id: "prr", text: "Proof of your Premium Residency", note: "You do not need papers of a company abroad." },
      { id: "pas", text: "Your passport copy" },
    );
  if (owner === "startup")
    first.push(
      { id: "let", text: "The support letter" },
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
    text: "Three plain sentences: what you will sell, who will buy it, and where the goods and the people come from",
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
    { id: "lea", text: "A lease that is registered on Ejar", note: "Show us the place before you sign." },
    ...(manager
      ? [
          { id: "mgr", text: "The manager’s passport, and the iqama once it is there" },
          { id: "sig", text: "The Saudi ID or iqama of anybody else who will run the bank account" },
        ]
      : [
          {
            id: "sig",
            text: "The Saudi ID or iqama of the manager, and of anybody else who will run the bank account",
          },
        ]),
  ];

  const papers = [
    { title: "To register the company", items: first },
    ...(more.length ? [{ title: `For ${activity!.what}`, items: more }] : []),
    { title: "For the premises and the bank", items: later },
  ];

  const delays = foreign
    ? [
        ...(owner === "company"
          ? ["Papers certified the wrong way: an apostille where the embassy was needed, or the other way round."]
          : []),
        ...(activity?.delays ?? ["A lease signed before the activity was checked against the address."]),
      ]
    : owner === "gcc"
      ? [
          "A foreign shareholder further up in the company at home. Then it counts as foreign investment.",
          "Premises rented before the activity was checked.",
          "A trade name that is taken, or too close to a registered mark.",
        ]
      : [
          "A support letter MISA does not accept.",
          "Changing the product after the letter is written. The change goes to MISA first.",
          "Forgetting the regulator. The letter does not replace its approval.",
        ];

  return {
    title: `${what} in Jeddah, ${owned}`,
    own,
    first: before,
    facts,
    steps,
    papers,
    delays: delays.slice(0, 4),
    more: MORE[owner],
  };
}

/* ---- The address of a plan. It stands behind the #, which browsers keep to themselves. ---- */

const known = (list: readonly { id: string }[], v: string | null) => (v && list.some((x) => x.id === v) ? v : "");

export function toHash(a: Answers, ticks: ReadonlySet<string>) {
  const q = new URLSearchParams();
  if (a.owner) q.set("owner", a.owner);
  if (a.activity) q.set("does", a.activity);
  if (a.country && a.owner === "company") q.set("from", a.country);
  if (a.moves) q.set("moves", a.moves);
  if (ticks.size) q.set("have", [...ticks].join("."));
  return q.toString();
}

/** Reads what toHash wrote, and drops everything it does not know. */
export function fromHash(hash: string, activities: Pick<Activity, "slug">[]) {
  const q = new URLSearchParams(hash.replace(/^[#?]/, ""));
  const does = q.get("does") ?? "";
  const answers: Answers = {
    owner: known(OWNERS, q.get("owner")) as Answers["owner"],
    activity: does === "other" || activities.some((x) => x.slug === does) ? does : "",
    country: q.get("from") === "other" ? "other" : known(COUNTRIES, q.get("from")),
    moves: known(MOVES, q.get("moves")) as Answers["moves"],
  };
  const ticks = new Set((q.get("have") ?? "").split(".").filter((x) => /^([a-z]{3}|[a-z-]{4,20}\d)$/.test(x)));
  return { answers, ticks };
}

/** The message WhatsApp opens with. The link in it opens the same plan for the adviser. */
export function planMessage(
  a: Answers,
  plan: Plan | null,
  ticks: ReadonlySet<string>,
  activities: Pick<Activity, "slug" | "name">[],
  link: string,
) {
  const label = (list: readonly { id: string; label: string }[], id: string) => list.find((x) => x.id === id)?.label;
  const country = COUNTRIES.find((c) => c.id === a.country);
  const lines: [string, string | undefined][] = [
    ["Owner", label(OWNERS, a.owner)],
    [
      "Company registered in",
      a.owner === "company" ? (country?.name ?? (a.country ? "Another country" : undefined)) : undefined,
    ],
    ["Activity", activities.find((x) => x.slug === a.activity)?.name ?? (a.activity ? "Something else" : undefined)],
    ["Moving here", label(MOVES, a.moves)],
  ];
  const all = plan?.papers.flatMap((g) => g.items) ?? [];
  const have = all.filter((p) => ticks.has(p.id));
  return [
    "Hello Wasl Arabia, I made a setup plan for a company in Jeddah on your website. Can you check it?",
    "",
    ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ...(have.length
      ? [
          "",
          `From its list I already have ${have.length} of ${all.length} papers:`,
          ...have.map((p) => `- ${plain(p.text)}`),
        ]
      : []),
    ...(plan?.own ? ["", `My plan: ${link}`] : []),
  ].join("\n");
}
