/**
 * The renewal dates of one company: from the dates its owner types to what is due in the next twelve months, and to a
 * calendar file. The rules are the ones in the guide "Renewal calendar", with its sources. Days are plain
 * "2027-04-30" texts, so no time zone can move them. Nothing here touches the page or sends anything.
 */

export type Day = string;
export type Person = { name: string; iqama: Day; permit: Day };
export type Extra = { name: string; day: Day };

export type Dates = {
  /** The day the company went into the commercial register. */
  company: Day;
  /** The day of the MISA registration, for companies with foreign owners. */
  misa: Day;
  /** The month in which the financial year ends, "1" to "12". */
  yearEnd: string;
  vat: "no" | "quarter" | "month";
  staff: boolean;
  abroad: boolean;
  /** The days these run out. */
  balady: Day;
  address: Day;
  chamber: Day;
  people: Person[];
  extra: Extra[];
};

export const NO_DATES: Dates = {
  company: "",
  misa: "",
  yearEnd: "12",
  vat: "quarter",
  staff: true,
  abroad: false,
  balady: "",
  address: "",
  chamber: "",
  people: [],
  extra: [],
};

export type Due = {
  id: string;
  day: Day;
  name: string;
  detail: string;
  /** What is true of this year only. It stays out of the calendar, where the entry comes back every year. */
  note?: string;
  /** How many days before it the calendar reminds, the earliest first. */
  remind: number[];
  /** It comes back every year on this day. "last": on the last day of that month. */
  yearly?: true | "last";
  /** The day has passed. */
  late?: boolean;
};
export type Monthly = { id: string; when: string; name: string; detail: string; day?: number };

/* ---- Days ---- */

const DAY = 86_400_000;
/** MISA writes 30 working days ahead and wants its fee 15 working days later: three weeks before the year ends. */
const MISA_FEE = 21;
const at = (d: Day) => Date.parse(`${d}T00:00:00Z`);
const text = (ms: number): Day => new Date(ms).toISOString().slice(0, 10);
const pad = (n: number) => String(n).padStart(2, "0");

/** A day somebody could mean: it exists, and it lies between 1950 and 2099. */
export const isDay = (d: string): d is Day =>
  /^(19[5-9]\d|20\d\d)-\d\d-\d\d$/.test(d) && !Number.isNaN(at(d)) && text(at(d)) === d;
export const plusDays = (d: Day, n: number) => text(at(d) + n * DAY);
export const between = (a: Day, b: Day) => Math.round((at(b) - at(a)) / DAY);
export const lastDay = (year: number, month: number) => text(Date.UTC(year, month, 0));

/** The same day in another year. The 29th of February becomes the 28th where there is none. */
const inYear = (d: Day, year: number) => {
  const [, m, n] = d.split("-").map(Number);
  const last = Number(lastDay(year, m).slice(8));
  return `${year}-${pad(m)}-${pad(Math.min(n, last))}`;
};

/** The next time this day of the year comes round, today included, and never the day itself. */
export function anniversary(d: Day, from: Day) {
  let year = Math.max(Number(from.slice(0, 4)), Number(d.slice(0, 4)) + 1);
  if (inYear(d, year) < from) year++;
  return inYear(d, year);
}

export const longDay = (d: Day) =>
  new Date(at(d)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Friday and Saturday are the weekend in Saudi Arabia. Only worth saying while the Thursday before is still ahead. */
export const weekend = (d: Day, today: Day = "") => {
  const n = new Date(at(d)).getUTCDay();
  if (n < 5 || plusDays(d, 4 - n) < today) return undefined;
  return n === 5 ? "Friday" : "Saturday";
};

/* ---- What is due ---- */

/** The day of a registration, which cannot be still to come. */
const past = (d: Day, today: Day) => (isDay(d) && d <= today ? d : "");

const tidy = (s: string) => s.trim().replace(/\s+/g, " ").slice(0, 60);

export function monthly(x: Dates): Monthly[] {
  return [
    ...(x.abroad
      ? [
          {
            id: "withholding",
            when: "By day 10",
            name: "Withholding tax",
            detail: "For payments abroad the month before, to ZATCA.",
            day: 10,
          },
        ]
      : []),
    ...(x.staff
      ? [
          {
            id: "gosi",
            when: "By day 15",
            name: "Social insurance (GOSI)",
            detail: "For the month before. Every month late adds 2%.",
            day: 15,
          },
          {
            id: "changes",
            when: "By the last day",
            name: "Changes in staff",
            detail: "New people, leavers and new wages, reported to GOSI.",
            day: -1,
          },
          {
            id: "wages",
            when: "30 days after payday",
            name: "Wage file on Mudad",
            detail: "Without it, services on Qiwa stop.",
          },
        ]
      : []),
    ...(x.vat === "month"
      ? [
          {
            id: "vat",
            when: "By the last day",
            name: "VAT return and payment",
            detail: "For the month before, to ZATCA.",
            day: -1,
          },
        ]
      : []),
  ];
}

export function due(x: Dates, today: Day): Due[] {
  const out: Due[] = [];
  const end = plusDays(today, 365);
  const add = (d: Due) => d.day <= end && out.push(d);
  /** Something that runs out: once it has, it stays on the list until its owner changes the day. */
  const runsOut = (d: Omit<Due, "late">) => add({ ...d, late: d.day < today || undefined });

  const company = past(x.company, today);
  const misa = past(x.misa, today);

  if (company) {
    const confirm = anniversary(company, today);
    const last = inYear(company, Number(confirm.slice(0, 4)) - 1);
    const missed = last > company && last < today;
    const lately = missed && between(last, today) <= 90;
    if (lately)
      add({
        id: "cr-check",
        day: last,
        name: "Was the commercial registration confirmed?",
        detail: `It was due on ${longDay(last)}. If nobody did it, do it before ${longDay(plusDays(last, 90))}. After that it is suspended, with every licence under it.`,
        remind: [],
        late: true,
      });
    add({
      id: "cr",
      day: confirm,
      name: "Confirm the commercial registration",
      detail:
        "Online, once a year, together with the list of owners. If you are 90 days late, you get a notice and then it is suspended.",
      note:
        missed && !lately
          ? `The last time was ${longDay(last)}. If nobody did it, write to us: it may be suspended already.`
          : undefined,
      remind: [30, 7],
      yearly: true,
    });
    const opened = plusDays(company, 90);
    if (company <= today && opened >= today)
      add({
        id: "licences",
        day: opened,
        name: "Get the licences for your activities",
        detail: "Within 90 days of the commercial registration, unless the authority gives you longer.",
        remind: [30, 7],
      });
    const fee = inYear(company, Number(company.slice(0, 4)) + 3);
    if (fee >= today && !x.chamber)
      add({
        id: "chamber-fee",
        day: fee,
        name: "Chamber of Commerce: the yearly fee starts",
        detail: "Three years after registration. If it is not paid, the Chamber stops certifying your letters.",
        remind: [30, 7],
      });
  }
  if (misa) {
    const next = anniversary(misa, today);
    const last = inYear(misa, Number(next.slice(0, 4)) - 1);
    if (last > misa && last < today && between(last, today) <= 90)
      add({
        id: "misa-check",
        day: last,
        name: "Was the MISA registration updated?",
        detail: `It was due on ${longDay(last)}. If nobody did it, do it now. After three years without it, you start again.`,
        remind: [],
        late: true,
      });
    // The commercial registration can only be confirmed while MISA's still runs for 30 days, so MISA may have to come early.
    const confirm = company && anniversary(company, today);
    const ends = confirm && anniversary(misa, confirm);
    const early = ends && between(confirm, ends) < 30;
    if (!early || next < confirm) {
      const pay = plusDays(next, -MISA_FEE);
      runsOut({
        id: "misa",
        day: pay,
        name: "Update the MISA registration and pay its fee",
        detail:
          "MISA writes about six weeks before the year ends. The fee is due within 15 working days of its notice, or the registration is void.",
        note: `Your MISA year ends on ${longDay(next)}.`,
        remind: [21, 7],
        yearly: pay < today || early ? undefined : true,
      });
    }
    if (early) {
      const pay = plusDays(ends, -MISA_FEE);
      runsOut({
        id: "misa-first",
        day: pay < confirm ? pay : confirm,
        name: "Update the MISA registration first",
        detail:
          "The commercial registration can only be confirmed while MISA’s still runs for 30 more days. MISA’s fee is due within 15 working days of its notice.",
        note: `Your MISA year ends on ${longDay(ends)}.`,
        remind: [45, 14],
        yearly: true,
      });
    }
  }

  const month = Number(x.yearEnd);
  if (month >= 1 && month <= 12)
    for (const year of [-1, 0, 1].map((n) => Number(today.slice(0, 4)) + n)) {
      const close = lastDay(year, month);
      if (company && close < company) continue;
      const first =
        company && between(company, close) < 365
          ? " A first financial year can be longer: look in your articles."
          : "";
      const tax = plusDays(close, 120);
      const books = lastDay(year + (month > 6 ? 1 : 0), ((month + 5) % 12) + 1);
      if (tax >= today)
        add({
          id: `tax-${year}`,
          day: tax,
          name: "Tax and zakat return, with the payment",
          detail: x.abroad ? "The yearly statement of withholding tax is due with it." : "",
          note: `For the year that ended on ${longDay(close)}.${first}`,
          remind: [60, 14],
          yearly: true,
        });
      if (books >= today)
        add({
          id: `books-${year}`,
          day: books,
          name: "Financial statements on Qawaem",
          detail: "Late accounts cost at least SAR 2,000, and the manager usually pays.",
          note: `For the year that ended on ${longDay(close)}.${first}`,
          remind: [60, 14],
          yearly: "last",
        });
    }

  const year = Number(today.slice(0, 4));
  if (x.vat === "quarter")
    for (const y of [year, year + 1])
      for (const [m, name] of [
        [1, "October to December"],
        [4, "January to March"],
        [7, "April to June"],
        [10, "July to September"],
      ] as const) {
        const day = lastDay(y, m);
        if (day >= today)
          add({
            id: `vat-${m}`,
            day,
            name: "VAT return and payment",
            detail: `For ${name}, to ZATCA.`,
            remind: [14, 3],
            yearly: "last",
          });
      }

  if (x.staff) {
    const self = anniversary("2000-01-31", today);
    add({
      id: "qiwa",
      day: self,
      name: "Self-assessment on Qiwa",
      detail: "Sources differ on the size of company from which it is compulsory. Look at your account in January.",
      remind: [21, 7],
      yearly: "last",
    });
  }

  if (isDay(x.balady))
    runsOut({
      id: "balady",
      day: x.balady,
      name: "Renew the municipal licence (Balady)",
      detail:
        x.balady < today
          ? `It ran out on ${longDay(x.balady)}. ${
              plusDays(x.balady, 90) < today
                ? "After 90 days it is cancelled, so you probably have to apply again."
                : `It is cancelled after ${longDay(plusDays(x.balady, 90))}, and then you apply again.`
            }`
          : `You can renew it from ${longDay(plusDays(x.balady, -90))}.`,
      remind: [90, 30, 7],
    });
  if (isDay(x.address))
    runsOut({
      id: "address",
      day: x.address,
      name: "Renew the National Address",
      detail: "Every year. Other offices ask for it.",
      remind: [30, 7],
      yearly: x.address < today ? undefined : true,
    });
  if (isDay(x.chamber))
    runsOut({
      id: "chamber",
      day: x.chamber,
      name: "Renew the Chamber of Commerce",
      detail: "Without it, the Chamber stops certifying your letters.",
      remind: [30, 7],
    });

  x.people.forEach((p, i) => {
    const who = tidy(p.name) || `employee ${i + 1}`;
    const ends = (d: Day) => `It ${d < today ? "ran" : "runs"} out on ${longDay(d)}.`;
    const by = isDay(p.iqama) ? plusDays(p.iqama, -3) : "";
    if (isDay(p.permit))
      runsOut({
        id: `permit-${i}`,
        // No iqama is renewed without a work permit, so the permit never comes after it.
        day: by && by < p.permit ? by : p.permit,
        name: `Renew the work permit of ${who}`,
        detail: `${ends(p.permit)} You can renew it on Qiwa from 180 days before. One permit that has run out stops new visas for everybody.`,
        remind: [60, 30, 7],
      });
    if (by)
      runsOut({
        id: `iqama-${i}`,
        day: by,
        name: `Renew the iqama of ${who}`,
        detail: `${ends(p.iqama)} The work permit comes first, and the health insurance may not have a gap.`,
        remind: [60, 30, 7],
      });
  });
  x.extra.forEach((e, i) => {
    if (isDay(e.day))
      runsOut({ id: `extra-${i}`, day: e.day, name: tidy(e.name) || "Your own date", detail: "", remind: [30, 7] });
  });

  // On one day, what has to be done first stands first.
  const first = (d: Due) => (/^(misa|permit)/.test(d.id) ? 0 : 1);
  return out.sort((a, b) => a.day.localeCompare(b.day) || first(a) - first(b));
}

/** What the list leaves out because its date was not given. */
export function missing(x: Dates, today: Day) {
  return [
    !past(x.company, today) && "the commercial registration",
    !past(x.misa, today) && "MISA (only with foreign owners)",
    !isDay(x.balady) && "the municipal licence",
    !isDay(x.address) && "the National Address",
    !isDay(x.chamber) && !past(x.company, today) && "the Chamber of Commerce",
  ].filter((s): s is string => Boolean(s));
}

/** Whether the owner has told us anything of their own yet, or still sees the usual dates. */
export const own = (x: Dates) =>
  JSON.stringify({ ...x, people: x.people.filter(filled), extra: x.extra.filter((e) => e.day) }) !==
  JSON.stringify(NO_DATES);
const filled = (p: Person) => Boolean(p.iqama || p.permit);

/* ---- The calendar file (RFC 5545) ---- */

const esc = (s: string) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/([,;])/g, "\\$1")
    .replace(/\r?\n/g, "\\n");
const flat = (d: Day) => d.replaceAll("-", "");

/** Lines are at most 75 bytes long; a longer one goes on after a line break and a space. */
function fold(line: string) {
  const enc = new TextEncoder();
  let out = "";
  let size = 0;
  for (const c of line) {
    const n = enc.encode(c).length;
    if (size + n > 74) {
      out += "\r\n ";
      size = 1;
    }
    out += c;
    size += n;
  }
  return out;
}

/** Nine in the morning, `days` days before an event that lasts all day. */
const alarm = (days: number, name: string) => [
  "BEGIN:VALARM",
  "ACTION:DISPLAY",
  `DESCRIPTION:${esc(name)}`,
  days ? `TRIGGER:-P${days - 1}DT15H` : "TRIGGER:PT9H",
  "END:VALARM",
];

/** A short, stable stand-in for a text. */
const mark = (s: string) => {
  let n = 5381;
  for (const c of s) n = ((n * 33) ^ c.codePointAt(0)!) >>> 0;
  return n.toString(36);
};

/**
 * The file for the calendar. The same thing of the same company keeps the same UID, so adding a newer file changes the
 * old entries in most calendars instead of doubling them. What is late goes in on the day the file is made.
 */
export function calendar(x: Dates, today: Day, now = new Date()) {
  const home = mark(x.company || x.misa);
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, "");
  const event = (id: string, day: Day, name: string, detail: string, remind: number[], rule?: string) => [
    "BEGIN:VEVENT",
    `UID:${id}-${home}@waslarabia.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${flat(day)}`,
    `DTEND;VALUE=DATE:${flat(plusDays(day, 1))}`,
    ...(rule ? [`RRULE:${rule}`] : []),
    `SUMMARY:${esc(name)}`,
    ...(detail ? [`DESCRIPTION:${esc(detail)}`] : []),
    "TRANSP:TRANSPARENT",
    ...remind.flatMap((n) => alarm(n, name)),
    "END:VEVENT",
  ];
  const seen = new Set<string>();
  /** People and own dates by their name, because their place in the list changes when one is taken off. */
  const uid = (id: string) => {
    const [, kind, at] = id.match(/^(permit|iqama|extra)-(\d+)$/) ?? [];
    if (!kind) return id.replace(/^(tax|books)-\d+$/, "$1");
    const name = kind === "extra" ? x.extra[Number(at)].name : x.people[Number(at)].name;
    const base = `${kind}-${tidy(name) ? mark(tidy(name).toLowerCase()) : at}`;
    let one = base;
    for (let n = 2; seen.has(one); n++) one = `${base}-${n}`;
    return one;
  };
  const dated = due(x, today).flatMap((d) => {
    const id = uid(d.id);
    // Next year's return is this year's entry, coming round again.
    if (seen.has(id)) return [];
    seen.add(id);
    if (d.late) return event(id, today, d.name, d.detail, []);
    // 120 days after the year ends is a day earlier in a leap year, so these are written out one by one.
    if (id === "tax")
      return [0, 1, 2, 3].flatMap((n) => {
        const close = lastDay(Number(d.id.slice(4)) + n, Number(x.yearEnd));
        return event(`tax-${close.slice(0, 4)}`, plusDays(close, 120), d.name, d.detail, d.remind);
      });
    const [, m, n] = d.day.split("-").map(Number);
    const rule =
      d.yearly === "last" || (d.yearly && m === 2 && n === 29)
        ? `FREQ=YEARLY;BYMONTH=${m};BYMONTHDAY=-1`
        : d.yearly
          ? "FREQ=YEARLY"
          : undefined;
    return event(id, d.day, d.name, rule ? d.detail : [d.detail, d.note].filter(Boolean).join(" "), d.remind, rule);
  });
  const [y, m] = today.split("-").map(Number);
  const each = monthly(x).flatMap((r) => {
    if (r.day === undefined) return [];
    const on = (yy: number, mm: number) => (r.day! < 0 ? lastDay(yy, mm) : `${yy}-${pad(mm)}-${pad(r.day!)}`);
    const day = on(y, m) >= today ? on(y, m) : m === 12 ? on(y + 1, 1) : on(y, m + 1);
    return event(r.id, day, r.name, r.detail, [3], `FREQ=MONTHLY;BYMONTHDAY=${r.day}`);
  });
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wasl Arabia//Renewal dates//EN",
      "CALSCALE:GREGORIAN",
      "X-WR-CALNAME:Company dates",
      ...dated,
      ...each,
      "END:VCALENDAR",
    ]
      .map(fold)
      .join("\r\n") + "\r\n"
  );
}

/** The list as plain words, to keep in a chat or a note. */
export const asText = (x: Dates, today: Day) =>
  [
    "Dates for the company, next twelve months",
    "",
    ...due(x, today).map((d) => `${longDay(d.day)}: ${d.name}`),
    ...(monthly(x).length ? ["", "Every month", ...monthly(x).map((m) => `${m.when}: ${m.name}`)] : []),
  ].join("\n");

/** What the firm needs to take over the dates. It names no employee. */
export const askToKeep = (x: Dates) => {
  const lines: [string, string][] = [
    ["Commercial registration", isDay(x.company) ? longDay(x.company) : ""],
    ["MISA registration", isDay(x.misa) ? longDay(x.misa) : ""],
    ["Municipal licence until", isDay(x.balady) ? longDay(x.balady) : ""],
    ["National Address until", isDay(x.address) ? longDay(x.address) : ""],
    ["Chamber of Commerce until", isDay(x.chamber) ? longDay(x.chamber) : ""],
    ["Foreign employees", x.people.filter(filled).length ? String(x.people.filter(filled).length) : ""],
  ];
  return [
    "Hello Wasl Arabia, I have a company in Saudi Arabia. Can you keep its renewal dates for me?",
    "",
    ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
  ]
    .join("\n")
    .trim();
};
