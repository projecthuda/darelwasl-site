import assert from "node:assert/strict";
import { test } from "node:test";
import { activities } from "../content/activities";
import { COUNTRIES, MOVES, OWNERS } from "../content/plan";
import { fromHash, makePlan, NO_ANSWERS, planMessage, takesApostille, toHash, type Answers } from "../lib/plan";

const today = "2026-12-27";
const plan = (a: Partial<Answers>, day = today) => makePlan({ ...NO_ANSWERS, ...a }, activities, day)!;
const papers = (a: Partial<Answers>) => plan(a).papers.flatMap((g) => g.items);
const titles = (a: Partial<Answers>) => plan(a).steps.map((s) => s.title);

const every: Answers[] = OWNERS.flatMap((o) =>
  ["", "other", ...activities.map((a) => a.slug)].flatMap((activity) =>
    MOVES.flatMap((m) =>
      (o.id === "company" ? ["", "other", "pk", "ae"] : [""]).map((country) => ({
        owner: o.id,
        activity,
        country,
        moves: m.id,
      })),
    ),
  ),
);

test("every combination gives a complete plan, or none at all where there is no route", () => {
  assert.equal(every.length, 448);
  for (const a of every) {
    const p = makePlan(a, activities, today);
    if (a.owner === "none") {
      assert.equal(p, null);
      continue;
    }
    assert.ok(p);
    assert.ok(p.steps.length >= 7 && p.steps.length <= 11, JSON.stringify(a));
    assert.ok(p.facts.length >= 2 && p.facts.length <= 7, `${JSON.stringify(a)} ${p.facts.length}`);
    const ids = p.papers.flatMap((g) => g.items.map((x) => x.id));
    assert.equal(new Set(ids).size, ids.length, `ids repeat: ${ids}`);
    const words = JSON.stringify(p);
    assert.ok(!/undefined|null|\[object|  /.test(words.replace(/"logos":null/g, "")), words.slice(0, 200));
    assert.ok(p.delays.length >= 1);
  }
});

test("the conditions for foreign owners reach foreign owners only", () => {
  const facts = (a: Partial<Answers>) => JSON.stringify(plan(a).facts);
  assert.match(facts({ owner: "company", activity: "trading" }), /30,000,000/);
  assert.match(facts({ owner: "residency", activity: "trading" }), /30,000,000/);
  assert.doesNotMatch(facts({ owner: "gcc", activity: "trading" }), /SAR|25%/);
  for (const owner of ["gcc", "startup"] as const)
    assert.ok(!papers({ owner, activity: "trading" }).some((p) => /three markets|Saudi partner/.test(p.text)));
  assert.ok(!papers({ owner: "residency", activity: "trading" }).some((p) => /three markets/.test(p.text)));
  assert.ok(
    !papers({ owner: "residency", activity: "professional" }).some((p) => /firm has practised/.test(p.text)),
  );
});

test("what would mislead comes first", () => {
  const first = (a: Partial<Answers>) => plan(a).first ?? "";
  assert.match(first({ owner: "company", activity: "trading" }), /300 million over five years/);
  assert.match(first({ owner: "residency", activity: "trading" }), /plan with a Saudi partner/);
  assert.match(first({ owner: "company", activity: "professional" }), /engineering only/);
  assert.equal(first({ owner: "gcc", activity: "trading" }), "");
  // The startup route is not for ordinary businesses: say so, and show the conditions it would otherwise skip.
  for (const a of activities) {
    const text = first({ owner: "startup", activity: a.slug });
    if (a.slug === "technology") assert.equal(text, "");
    else assert.match(text, /An ordinary \S.* belongs on the \[foreign investor route\]/, a.slug);
  }
  const facts = (a: Partial<Answers>) => JSON.stringify(plan(a).facts);
  assert.match(facts({ owner: "startup", activity: "trading" }), /26,666,667/);
  assert.match(facts({ owner: "startup", activity: "professional" }), /licensed in the same field/);
  assert.match(facts({ owner: "startup", activity: "technology" }), /trading conditions/);
  for (const o of ["company", "gcc", "startup", "residency"] as const)
    assert.match(facts({ owner: o, activity: "healthcare" }), /Owned by a Saudi doctor/, o);
  const licences = (a: Partial<Answers>) =>
    JSON.stringify(plan(a).steps.find((s) => s.title.startsWith("Licences"))!.bodies);
  assert.match(licences({ owner: "gcc", activity: "healthcare" }), /Civil Defence/);
  assert.match(licences({ owner: "company", activity: "real-estate" }), /MISA/);
  assert.doesNotMatch(licences({ owner: "gcc", activity: "real-estate" }), /MISA/);
});

test("who runs the bank account", () => {
  const bank = (a: Partial<Answers>) => plan(a).steps.find((s) => s.title === "Bank account")!.text;
  for (const moves of ["", "nobody", "staff"] as const)
    assert.match(bank({ owner: "company", moves }), /has to be Saudi or hold an iqama/);
  assert.match(bank({ owner: "company", moves: "manager" }), /start with a passport/);
  assert.match(bank({ owner: "gcc", moves: "manager" }), /has to be Saudi or hold an iqama/);
  assert.match(JSON.stringify(plan({ owner: "gcc", moves: "manager" }).steps), /enters with an ID card/);
});

test("a tick stays with its own paper", () => {
  const ids = (activity: string) =>
    papers({ owner: "company", activity })
      .map((p) => p.id)
      .filter((id) => id.length > 3);
  const all = activities.flatMap((a) => ids(a.slug));
  assert.equal(new Set(all).size, all.length);
  for (const id of all) assert.ok(fromHash(`#have=${id}`, activities).ticks.has(id), id);
});

test("Gulf citizens do not go to MISA, everybody else does", () => {
  assert.ok(!/MISA/.test(JSON.stringify(plan({ owner: "gcc", activity: "services", moves: "both" }).steps)));
  for (const owner of ["company", "residency", "startup"] as const)
    assert.ok(plan({ owner }).steps.some((s) => s.logos?.includes("misa")));
});

test("the stamp follows the country and the day", () => {
  const text = (country: string, day = today) => plan({ owner: "company", country }, day).steps[1].text;
  assert.match(text("pk"), /^Pakistan is in the Apostille Convention/);
  assert.match(text("ae"), /^The Emirates is not in the Apostille Convention\./);
  assert.match(text("th"), /not in the Apostille Convention yet/);
  assert.match(text("th", "2027-02-28"), /^Thailand is in/);
  assert.match(text("other"), /We look it up/);
  const no = COUNTRIES.filter((c) => !takesApostille(c, today)).map((c) => c.id);
  assert.deepEqual(
    no,
    "eg et gh iq jo ke kw lb my np ng qa lk tz th ug ae".split(" "),
    "countries outside the Convention, from its status table",
  );
  assert.equal(new Set(COUNTRIES.map((c) => c.id)).size, COUNTRIES.length);
  assert.deepEqual(
    COUNTRIES.map((c) => c.name).toSorted((a, b) => a.localeCompare(b, "en")),
    COUNTRIES.map((c) => c.name),
  );
});

test("who moves here decides the steps about people", () => {
  const visa = "The manager’s visa and residence permit";
  assert.ok(titles({ owner: "company", moves: "manager" }).includes(visa));
  assert.ok(!titles({ owner: "company", moves: "staff" }).includes(visa));
  assert.ok(titles({ owner: "company", moves: "both" }).includes("Your first staff"));
  assert.ok(!titles({ owner: "company", moves: "nobody" }).includes("Your first staff"));
});

test("papers the plan always asks for are not asked for twice", () => {
  for (const a of activities)
    for (const owner of ["company", "gcc", "startup", "residency"] as const) {
      const p = papers({ owner, activity: a.slug }).map((x) => x.text);
      assert.ok(
        p.filter((x) => /[Ff]inancial statements for last|latest financial/.test(x)).length <= 1,
        `${a.slug} ${owner}`,
      );
      assert.ok(p.filter((x) => /support letter/i.test(x)).length <= 1, `${a.slug} ${owner}`);
      assert.ok(p.filter((x) => /[Ll]ease/.test(x)).length <= 2, `${a.slug} ${owner}`);
    }
});

test("the address keeps a plan, and drops what it does not know", () => {
  for (const a of every.slice(0, 200)) {
    const back = fromHash(`#${toHash(a, new Set(["reg", "trading3"]))}`, activities);
    assert.deepEqual(back.answers, a.owner === "company" ? a : { ...a, country: "" });
    assert.deepEqual([...back.ticks], ["reg", "trading3"]);
  }
  const bad = fromHash("#owner=<script>&does=../../x&from=zz&moves=1&have=<b>.reg.trading99.__proto__", activities);
  assert.deepEqual(bad.answers, NO_ANSWERS);
  assert.deepEqual([...bad.ticks], ["reg"]);
});

test("the message says what was answered and what is ready", () => {
  const a: Answers = { owner: "company", activity: "trading", country: "pk", moves: "manager" };
  const m = planMessage(a, plan(a), new Set(["reg", "trading3"]), activities, "https://example.com/#x");
  assert.match(m, /Company registered in: Pakistan\nActivity: Trading\nMoving here: The manager/);
  assert.match(m, /I already have 2 of \d+ papers:\n- The registration of your company in Pakistan/);
  assert.ok(m.endsWith("My plan: https://example.com/#x"));
  assert.ok(m.length < 900);
  assert.doesNotMatch(planMessage(NO_ANSWERS, plan({}), new Set(), activities, "https://x"), /My plan|undefined/);
});
