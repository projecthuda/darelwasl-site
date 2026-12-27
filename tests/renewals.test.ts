import assert from "node:assert/strict";
import { test } from "node:test";
import {
  anniversary,
  asText,
  askToKeep,
  calendar,
  due,
  isDay,
  longDay,
  missing,
  monthly,
  NO_DATES,
  own,
  weekend,
  type Dates,
} from "../lib/renewals";

const today = "2026-12-27";
const of = (x: Partial<Dates>, day = today) => due({ ...NO_DATES, vat: "no", staff: false, ...x }, day);
const find = (x: Partial<Dates>, id: string, day = today) => of(x, day).find((d) => d.id.startsWith(id));

test("days that exist, and days that do not", () => {
  assert.ok(isDay("2028-02-29"));
  for (const d of ["", "2027-02-29", "2027-13-01", "1890-01-01", "0026-01-01", "27-1-1", "2027-04-31"])
    assert.ok(!isDay(d), d);
  assert.equal(anniversary("2024-02-29", "2026-01-01"), "2026-02-28");
  assert.equal(anniversary("2024-02-29", "2028-01-01"), "2028-02-29");
  assert.equal(anniversary("2025-12-27", today), today);
  assert.equal(anniversary(today, today), "2027-12-27", "not on the first day itself");
  assert.equal(weekend("2027-04-30"), "Friday");
  assert.equal(weekend("2027-05-02"), undefined);
});

test("the usual company with a year that ends in December", () => {
  assert.deepEqual(
    of({}).map((d) => [d.day, d.id]),
    [
      ["2027-04-30", "tax-2026"],
      ["2027-06-30", "books-2026"],
    ],
  );
  assert.deepEqual(
    of({ vat: "quarter" })
      .filter((d) => d.id.startsWith("vat"))
      .map((d) => d.day),
    ["2027-01-31", "2027-04-30", "2027-07-31", "2027-10-31"],
  );
});

test("other year ends: 120 days for the tax return, six months for the accounts", () => {
  assert.equal(find({ yearEnd: "3" }, "tax")!.day, "2027-07-29");
  assert.equal(find({ yearEnd: "3" }, "books")!.day, "2027-09-30");
  assert.equal(find({ yearEnd: "8" }, "tax")!.day, "2026-12-29");
  assert.equal(find({ yearEnd: "8" }, "books")!.day, "2027-02-28");
  assert.equal(find({ yearEnd: "9" }, "books")!.day, "2027-03-31");
  assert.equal(find({ yearEnd: "6" }, "books")!.day, "2026-12-31");
  for (let m = 1; m <= 12; m++)
    for (const day of ["2026-12-27", "2027-03-01", "2028-02-29", "2027-07-31"]) {
      const list = of({ yearEnd: String(m) }, day).filter((d) => /tax|books/.test(d.id));
      assert.ok(
        list.length >= 2 && list.length <= 4 && list.every((d) => d.day >= day),
        `${m} ${day} ${list.length}`,
      );
    }
});

test("a new company has no return for a year before it existed", () => {
  const list = of({ company: "2026-11-10" });
  assert.match(list.find((d) => d.id === "tax-2026")!.note!, /first financial year can be longer/);
  assert.equal(list.find((d) => d.id === "licences")!.day, "2027-02-08");
  assert.ok(!of({ company: "2027-01-10" }, "2027-01-20").some((d) => d.id === "tax-2026"));
});

test("the commercial registration: next time, and the one that was perhaps forgotten", () => {
  assert.equal(find({ company: "2024-03-10" }, "cr")!.day, "2027-03-10");
  const late = find({ company: "2024-12-01" }, "cr-check")!;
  assert.equal(late.late, true);
  assert.match(late.detail, /before 1 March 2027/);
  assert.equal(find({ company: "2024-12-01" }, "cr-check", "2027-03-05"), undefined);
  assert.equal(
    find({ company: "2026-12-01" }, "cr-check"),
    undefined,
    "a company of this month has nothing to confirm yet",
  );
  assert.equal(find({ company: "2024-05-01" }, "chamber-fee")!.day, "2027-05-01");
});

test("MISA comes first when it would run out within 30 days of the confirmation", () => {
  const list = of({ company: "2024-06-10", misa: "2024-07-05" });
  const at = list.findIndex((d) => d.id === "misa-first");
  assert.equal(
    list[at].day,
    "2027-06-10",
    "with the confirmation at the latest, although the fee has four days more",
  );
  assert.match(list[at].note!, /ends on 5 July 2027/);
  assert.equal(list[at + 1].id, "cr");
  assert.equal(find({ company: "2024-06-10", misa: "2024-06-25" }, "misa-first")!.day, "2027-06-04");
  assert.ok(!list.some((d) => d.id === "misa"));
  assert.equal(find({ company: "2024-06-10", misa: "2024-04-01" }, "misa")!.day, "2027-03-11");
  assert.equal(find({ company: "2024-06-10", misa: "2024-07-10" }, "misa")!.id, "misa", "30 days are enough");
  assert.equal(find({ company: "2024-06-10", misa: "2024-07-09" }, "misa")!.id, "misa-first");
  assert.equal(find({ company: "2024-06-10", misa: "2024-06-10" }, "misa")!.id, "misa-first");
});

test("MISA’s fee is due three weeks before its year ends, and a missed one is asked about", () => {
  assert.equal(find({ misa: "2024-06-10" }, "misa")!.day, "2027-05-20");
  assert.match(find({ misa: "2024-06-10" }, "misa")!.note!, /10 June 2027/);
  const soon = find({ misa: "2025-01-05" }, "misa")!;
  assert.deepEqual([soon.day, soon.late], ["2026-12-15", true], "the fee is late, the registration still runs");
  const missed = find({ misa: "2024-12-07" }, "misa-check")!;
  assert.deepEqual([missed.day, missed.late], ["2026-12-07", true]);
  assert.equal(find({ misa: "2026-12-07" }, "misa-check"), undefined);
  assert.match(find({ company: "2024-06-10" }, "cr")!.note!, /10 June 2026.*suspended already/);
  assert.equal(find({ company: "2026-06-10" }, "cr")!.note, undefined);
});

test("a registration that is still to come changes nothing", () => {
  assert.deepEqual(of({ company: "2027-06-10", misa: "2027-06-01" }), of({}));
  assert.ok(missing({ ...NO_DATES, company: "2027-06-10" }, today).includes("the commercial registration"));
  assert.deepEqual(
    missing({ ...NO_DATES, company: "2024-06-10", misa: "2024-06-01", balady: "2027-01-01" }, today),
    ["the National Address"],
  );
});

test("the work permit comes before the iqama", () => {
  const people = [{ name: "Ali", iqama: "2027-02-10", permit: "2027-02-10" }];
  assert.deepEqual(
    of({ people })
      .slice(0, 2)
      .map((d) => [d.id, d.day]),
    [
      ["permit-0", "2027-02-07"],
      ["iqama-0", "2027-02-07"],
    ],
  );
  assert.match(find({ people }, "permit")!.detail, /^It runs out on 10 February 2027\./);
  assert.match(find({ people: [{ ...people[0], iqama: "2020-01-05" }] }, "iqama")!.detail, /^It ran out/);
});

test("the weekend is only mentioned while there is still time", () => {
  assert.equal(weekend("2027-04-30", "2027-04-29"), "Friday");
  assert.equal(weekend("2027-04-30", "2027-04-30"), undefined);
  assert.equal(weekend("2027-07-31", "2027-07-30"), undefined);
});

test("people and other papers that run out", () => {
  const x = {
    people: [
      { name: "  Ali  Khan ", iqama: "2027-02-10", permit: "2027-02-10" },
      { name: "", iqama: "2026-12-01", permit: "" },
    ],
  };
  assert.equal(find(x, "iqama-0")!.day, "2027-02-07");
  assert.equal(find(x, "iqama-0")!.name, "Renew the iqama of Ali Khan");
  assert.equal(find(x, "iqama-1")!.late, true);
  assert.match(find(x, "iqama-1")!.name, /employee 2/);
  assert.match(find({ balady: "2026-11-01" }, "balady")!.detail, /cancelled after 30 January 2027/);
  assert.match(find({ balady: "2026-01-01" }, "balady")!.detail, /probably have to apply again/);
  assert.match(find({ balady: "2027-06-30" }, "balady")!.detail, /from 1 April 2027/);
  assert.equal(find({ extra: [{ name: "Lease", day: "2029-01-01" }] }, "extra"), undefined, "not within a year");
});

test("the usual dates and dates of one's own", () => {
  assert.equal(own(NO_DATES), false);
  assert.equal(own({ ...NO_DATES, people: [{ name: "", iqama: "", permit: "" }] }), false);
  assert.equal(own({ ...NO_DATES, staff: false }), true);
});

const full: Dates = {
  ...NO_DATES,
  company: "2024-06-10",
  misa: "2024-06-25",
  vat: "month",
  abroad: true,
  balady: "2027-03-01",
  people: [{ name: "Ali; Khan, \\ العربية ".repeat(3), iqama: "2027-02-10", permit: "2027-02-10" }],
  extra: [{ name: "Lease\nBEGIN:VEVENT", day: "2027-08-01" }],
};

test("the calendar file keeps to the standard", () => {
  const ics = calendar(full, today, new Date("2026-12-27T10:00:00Z"));
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n") && ics.endsWith("END:VCALENDAR\r\n"));
  assert.ok(!/[^\r]\n/.test(ics), "only CRLF");
  for (const line of ics.split("\r\n")) assert.ok(new TextEncoder().encode(line).length <= 75, line);
  const lines = ics.replace(/\r\n /g, "").split("\r\n");
  const count = (l: string) => lines.filter((x) => x === l).length;
  assert.equal(count("BEGIN:VEVENT"), count("END:VEVENT"));
  assert.equal(count("BEGIN:VALARM"), count("END:VALARM"));
  const ids = lines.filter((l) => l.startsWith("UID:"));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(ids.length, count("BEGIN:VEVENT"));
  assert.ok(lines.includes("SUMMARY:Lease BEGIN:VEVENT"), "a line break in a name stays harmless");
  assert.ok(lines.some((l) => l.startsWith("SUMMARY:Renew the iqama of Ali\\; Khan\\, \\\\")));
  assert.ok(lines.includes("RRULE:FREQ=MONTHLY;BYMONTHDAY=15"));
  assert.ok(lines.includes("DTSTART;VALUE=DATE:20270115") && lines.includes("DTSTART;VALUE=DATE:20261231"));
  assert.ok(lines.includes("RRULE:FREQ=YEARLY;BYMONTH=6;BYMONTHDAY=-1"));
  assert.ok(lines.includes("TRIGGER:-P29DT15H"));
  assert.ok(!/year that ended/.test(lines.join("\n")));
});

const events = (x: Partial<Dates>, day = today) =>
  calendar({ ...NO_DATES, vat: "no", staff: false, ...x }, day)
    .replace(/\r\n /g, "")
    .split("BEGIN:VEVENT")
    .slice(1)
    .map((e) => ({
      uid: e.match(/UID:(.*)@/)![1],
      day: e.match(/DTSTART;VALUE=DATE:(\d+)/)![1],
      name: e.match(/SUMMARY:(.*)\r/)![1],
      rule: e.match(/RRULE:(.*)\r/)?.[1],
    }));

test("what is late goes into the calendar on the day the file is made", () => {
  const late = events({ people: [{ name: "Ali", iqama: "2026-12-28", permit: "" }] }).find((e) =>
    /iqama/.test(e.uid),
  )!;
  assert.equal(late.day, "20261227");
  assert.ok(
    events({ company: "2024-12-01" }).some((e) => e.name.startsWith("Was the commercial") && e.day === "20261227"),
  );
});

test("an entry keeps its name in the calendar when the list changes", () => {
  const ali = { name: "Ali", iqama: "2027-03-01", permit: "" };
  const sara = { name: "Sara", iqama: "2027-04-01", permit: "" };
  const uid = (people: (typeof ali)[], who: string, company = "2024-06-10") =>
    events({ company, people }).find((e) => e.name.endsWith(who))!.uid;
  assert.equal(uid([ali, sara], "Sara"), uid([sara], "Sara"));
  assert.notEqual(uid([ali, sara], "Sara"), uid([ali, sara], "Ali"));
  assert.notEqual(uid([ali], "Ali"), uid([ali], "Ali", "2024-06-11"), "another company");
  const twins = events({ people: [ali, { ...ali, iqama: "2027-05-01" }] });
  assert.equal(new Set(twins.map((e) => e.uid)).size, twins.length);
});

test("dates that move or are rare are written out", () => {
  const tax = events({}).filter((e) => e.uid.startsWith("tax"));
  assert.deepEqual(
    tax.map((e) => e.day),
    ["20270430", "20280429", "20290430", "20300430"],
  );
  assert.ok(tax.every((e) => !e.rule));
  assert.equal(
    events({ company: "2024-02-29" }, "2027-06-01").find((e) => /^cr-/.test(e.uid))!.rule,
    "FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=-1",
  );
  assert.equal(
    events({ company: "2024-06-10", misa: "2024-06-25" }).find((e) => /^misa-first/.test(e.uid))!.rule,
    "FREQ=YEARLY",
  );
});

test("no employee goes into the message to us", () => {
  assert.match(askToKeep(full), /Commercial registration: 10 June 2024\n.*\n.*\nForeign employees: 1$/);
  assert.doesNotMatch(askToKeep(full), /Ali/);
  assert.match(asText(full, today), /4 June 2027: Update the MISA registration first/);
  assert.equal(monthly(full).length, 5);
  assert.equal(longDay("2027-04-30"), "30 April 2027");
});
