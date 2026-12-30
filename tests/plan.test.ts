import assert from "node:assert/strict";
import { test } from "node:test";
import { activities } from "../content/activities";
import { COUNTRIES, KINDS, NEAR, OWNERS } from "../content/plan";
import {
  answerText,
  fromHash,
  makePlan,
  NO_ANSWERS,
  planMessage,
  questions,
  takesApostille,
  toHash,
  type Answers,
} from "../lib/plan";

const today = "2026-12-27";
const plan = (a: Partial<Answers>, day = today) => makePlan({ ...NO_ANSWERS, ...a }, activities, day)!;
const papers = (a: Partial<Answers>) => plan(a).papers.flatMap((g) => g.items);

const every: Answers[] = OWNERS.flatMap((o) =>
  ["", ...KINDS.map((k) => k.id)].flatMap((activity) =>
    (o.id === "company" ? ["", "other", "pk", "ae"] : [""]).map((country) => ({ owner: o.id, activity, country })),
  ),
);

test("every combination gives a complete list, or none at all where there is no route", () => {
  assert.equal(every.length, 112);
  for (const a of every) {
    const p = makePlan(a, activities, today);
    if (a.owner === "none") {
      assert.equal(p, null);
      continue;
    }
    assert.ok(p);
    assert.ok(p.facts.length >= 2 && p.facts.length <= 7, `${JSON.stringify(a)} ${p.facts.length}`);
    const ids = p.papers.flatMap((g) => g.items.map((x) => x.id));
    assert.ok(ids.length >= 5 && ids.length <= 13, `${JSON.stringify(a)} ${ids.length}`);
    assert.equal(new Set(ids).size, ids.length, `ids repeat: ${ids}`);
    const words = JSON.stringify(p);
    assert.ok(!/undefined|null|\[object|  /.test(words), words.slice(0, 200));
  }
});

test("every activity and every country has its button", () => {
  assert.deepEqual(KINDS.map((k) => k.id).toSorted(), ["other", ...activities.map((a) => a.slug)].toSorted());
  assert.ok(NEAR.every((id) => COUNTRIES.some((c) => c.id === id)));
});

test("the questions follow the owner", () => {
  const ask = (owner: Answers["owner"]) => questions({ ...NO_ANSWERS, owner }).join(" ");
  assert.equal(ask(""), "owner country activity");
  assert.equal(ask("company"), "owner country activity");
  for (const owner of ["gcc", "residency", "startup"] as const) assert.equal(ask(owner), "owner activity");
  assert.equal(ask("none"), "owner");
  assert.equal(plan({ owner: "company", activity: "trading" }).own, false, "the country is still missing");
  assert.equal(plan({ owner: "company", activity: "trading", country: "other" }).own, true);
  assert.equal(plan({ owner: "gcc", activity: "other" }).own, true);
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

test("what would mislead comes first, and says its figures itself", () => {
  const first = (a: Partial<Answers>) => plan(a).first ?? "";
  const alone = first({ owner: "company", activity: "trading" });
  assert.match(alone, /300 million over five years/);
  assert.match(alone, /26,666,667 with a Saudi partner who holds at least 25%, and SAR 30,000,000 without/);
  assert.match(first({ owner: "residency", activity: "trading" }), /plan with a Saudi partner/);
  assert.match(first({ owner: "company", activity: "professional" }), /engineering only/);
  assert.equal(first({ owner: "gcc", activity: "trading" }), "");
  for (const owner of ["company", "gcc", "residency"] as const)
    assert.match(first({ owner, activity: "healthcare" }), /owned by a Saudi doctor/);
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
});

test("the figures at the top are the ones of the licence page", () => {
  const capital = activities
    .find((a) => a.slug === "trading")!
    .glance.find((f) => f.label === "Minimum capital")!.value;
  for (const figure of capital.match(/[\d,]{6,}\d/g)!)
    assert.ok(plan({ owner: "company", activity: "trading" }).first!.includes(figure), figure);
});

test("a tick stays with its own paper", () => {
  const ids = (activity: string) =>
    papers({ owner: "company", activity })
      .map((p) => p.id)
      .filter((id) => id.length > 3);
  const all = activities.flatMap((a) => ids(a.slug));
  assert.equal(new Set(all).size, all.length);
  for (const id of all) assert.ok(fromHash(`#have=${id}`).ticks.has(id), id);
});

test("Gulf citizens do not go to MISA, everybody else does", () => {
  const office = (owner: Answers["owner"]) => plan({ owner }).facts[0].value;
  assert.match(office("gcc"), /Commerce/);
  for (const owner of ["company", "residency", "startup"] as const) assert.match(office(owner), /MISA/);
  assert.ok(!papers({ owner: "gcc" }).some((p) => /MISA|come from abroad/.test(p.text + p.note)));
});

test("the stamp follows the country and the day", () => {
  const list = (country: string, day = today) => plan({ owner: "company", country }, day);
  const stamp = (country: string, day?: string) => list(country, day).stamp!;
  const first = (country: string, day?: string) => list(country, day).papers[0].items[0].text;
  assert.match(stamp("pk"), /^Each paper from Pakistan needs one stamp, called an apostille/);
  assert.equal(first("pk"), "The registration of your company in Pakistan, with the apostille stamp");
  assert.match(stamp("ae"), /^Papers from the Emirates are stamped by the authorities there first/);
  assert.equal(
    first("ae"),
    "The registration of your company in the Emirates, stamped there and by the Saudi embassy",
  );
  assert.doesNotMatch(stamp("th"), /apostille/);
  assert.match(stamp("th", "2027-02-28"), /apostille/);
  assert.match(stamp("other"), /ask us before you send anything/);
  assert.match(stamp(""), /depends on the country\.$/);
  for (const owner of ["residency", "startup"] as const) assert.equal(plan({ owner }).stamp, undefined);
  const no = COUNTRIES.filter((c) => !takesApostille(c, today)).map((c) => c.id);
  assert.deepEqual(
    no,
    "eg et gh iq jo ke kw lb my np ng qa lk tz th ug ae".split(" "),
    "countries outside the Convention, from its status table",
  );
  const gulf = plan({ owner: "gcc" }).stamp!.split(".")[0];
  for (const id of ["bh", "om", "ae", "kw", "qa"]) {
    const c = COUNTRIES.find((x) => x.id === id)!;
    assert.equal(gulf.includes(c.name), takesApostille(c, today), c.name);
  }
  assert.equal(new Set(COUNTRIES.map((c) => c.id)).size, COUNTRIES.length);
  assert.deepEqual(
    COUNTRIES.map((c) => c.name).toSorted((a, b) => a.localeCompare(b, "en")),
    COUNTRIES.map((c) => c.name),
  );
});

test("papers the list always asks for are not asked for twice", () => {
  for (const a of activities)
    for (const owner of ["company", "gcc", "startup", "residency"] as const) {
      const p = papers({ owner, activity: a.slug }).map((x) => x.text);
      assert.ok(
        p.filter((x) => /[Ff]inancial statements for last|latest financial/.test(x)).length <= 1,
        `${a.slug} ${owner}`,
      );
      assert.ok(p.filter((x) => /support letter/i.test(x)).length <= 1, `${a.slug} ${owner}`);
      assert.ok(p.filter((x) => /[Ll]ease|rental contract/.test(x)).length <= 2, `${a.slug} ${owner}`);
    }
});

test("the address keeps a list, and drops what it does not know", () => {
  for (const a of every) {
    const back = fromHash(`#${toHash(a, new Set(["reg", "trading3"]))}`);
    assert.deepEqual(back.answers, a);
    assert.deepEqual([...back.ticks], ["reg", "trading3"]);
  }
  // A changed owner does not lose the country before the new one is chosen.
  assert.equal(toHash({ owner: "", country: "pk", activity: "trading" }, new Set()), "from=pk&does=trading");
  // Links from before 30 December 2026 also carried who moves here.
  assert.deepEqual(fromHash("#owner=company&does=trading&from=pk&moves=both").answers, {
    owner: "company",
    country: "pk",
    activity: "trading",
  });
  const bad = fromHash("#owner=<script>&does=../../x&from=zz&have=<b>.reg.trading99.__proto__");
  assert.deepEqual(bad.answers, NO_ANSWERS);
  assert.deepEqual([...bad.ticks], ["reg"]);
});

test("the message says what was answered and what is ready", () => {
  const a: Answers = { owner: "company", activity: "trading", country: "pk" };
  const m = planMessage(a, plan(a), new Set(["reg", "trading3"]), "https://example.com/#x");
  assert.match(
    m,
    /Owner: A company I have abroad\nCountry of the company: Pakistan\nIt will do: Buy and sell goods\n/,
  );
  assert.match(m, /I already have:\n- The registration of your company in Pakistan.*\n- A list of the products/);
  assert.ok(m.endsWith("My list: https://example.com/#x"));
  assert.ok(m.length < 900);
  assert.doesNotMatch(planMessage(NO_ANSWERS, plan({}), new Set(), "https://x"), /My list|undefined/);
  assert.match(planMessage({ ...NO_ANSWERS, owner: "none" }, null, new Set(), ""), /Owner: Me\. I have no company$/);
  assert.equal(answerText({ ...a, country: "other" }, "country"), "Another country");
});
