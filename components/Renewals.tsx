"use client";

import "./tools.css";
import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { asset } from "@/lib/deploy";
import {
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
  type Due,
} from "@/lib/renewals";
import { whatsappLink } from "@/lib/whatsapp";
import { CalendarIcon, ChatIcon, ChevronIcon, CloseIcon, PlusIcon, PrintIcon, ShareIcon } from "./Icons";
import { goTo, jump } from "./jump";

/** What was typed, kept until this browser tab is closed. It never leaves the phone or computer. */
const KEY = "wasl-dates";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Today where the visitor is. The page is built once, so the day it was built stands in until the browser knows. */
const localDay = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join(
    "-",
  );
};
const useToday = (built: string) =>
  useSyncExternalStore(
    () => () => {},
    localDay,
    () => built,
  );

function DateField({
  label,
  hint,
  value,
  until,
  onChange,
}: {
  label: React.ReactNode;
  hint?: string;
  value: string;
  /** For a day that lies behind us: today. */
  until?: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  const wrong =
    value === ""
      ? ""
      : !isDay(value)
        ? "Please check the year."
        : until && value > until
          ? "This day is still to come."
          : "";
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className="field__text"
        type="date"
        min="1950-01-01"
        max={until ?? "2099-12-31"}
        value={value}
        autoComplete="off"
        aria-describedby={hint || wrong ? `${id}-n` : undefined}
        aria-invalid={wrong ? true : undefined}
        data-empty={value === "" || undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {(hint || wrong) && (
        <p id={`${id}-n`} className="field__hint">
          {wrong || hint}
        </p>
      )}
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly (readonly [string, string])[];
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field__select">
        <select id={id} value={value} autoComplete="off" onChange={(e) => onChange(e.target.value)}>
          {options.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
        <ChevronIcon />
      </div>
    </div>
  );
}

function Row({ d, today }: { d: Due; today: string }) {
  const [day, month, year] = longDay(d.day).split(" ");
  const off = weekend(d.day, today);
  return (
    <li>
      <p className="when">
        <b>{day}</b> {month.slice(0, 3)} {year}
      </p>
      <div>
        <h4>{d.name}</h4>
        {(d.detail || d.note) && <p>{[d.note, d.detail].filter(Boolean).join(" ")}</p>}
        {off && !d.late && <p className="off">This is a {off}. Do it by Thursday.</p>}
      </div>
    </li>
  );
}

/** What sessionStorage gives back, checked like anything that comes from outside. */
function restore(raw: string | null): Dates | null {
  try {
    const x = JSON.parse(raw ?? "null");
    if (!x || typeof x !== "object") return null;
    const text = (v: unknown) => (typeof v === "string" ? v.slice(0, 60) : "");
    const list = (v: unknown) => (Array.isArray(v) ? v.slice(0, 60) : []);
    return {
      company: text(x.company),
      misa: text(x.misa),
      yearEnd: text(x.yearEnd) || "12",
      vat: ["no", "quarter", "month"].includes(x.vat) ? x.vat : "quarter",
      staff: x.staff !== false,
      abroad: x.abroad === true,
      balady: text(x.balady),
      address: text(x.address),
      chamber: text(x.chamber),
      people: list(x.people).map((p) => ({ name: text(p?.name), iqama: text(p?.iqama), permit: text(p?.permit) })),
      extra: list(x.extra).map((e) => ({ name: text(e?.name), day: text(e?.day) })),
    };
  } catch {
    return null;
  }
}

const NOBODY = { name: "", iqama: "", permit: "" };
const NOTHING = { name: "", day: "" };

export function RenewalsTool({ built }: { built: string }) {
  const today = useToday(built);
  const [x, setX] = useState<Dates>(NO_DATES);
  const [ready, setReady] = useState(false);
  const [said, setSaid] = useState("");
  const put = (next: Partial<Dates>) => setX((old) => ({ ...old, ...next }));

  useEffect(() => {
    try {
      const old = restore(sessionStorage.getItem(KEY));
      if (old) setX(old);
    } catch {
      // A browser that keeps nothing: the page works all the same.
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      if (JSON.stringify(x) === JSON.stringify(NO_DATES)) sessionStorage.removeItem(KEY);
      else sessionStorage.setItem(KEY, JSON.stringify(x));
    } catch {
      // As above.
    }
  }, [ready, x]);

  const list = useMemo(() => due(x, today), [x, today]);
  const late = list.filter((d) => d.late);
  const next = list.filter((d) => !d.late);
  const each = monthly(x);
  const mine = own(x);
  const gaps = missing(x, today);

  const save = () => {
    const url = URL.createObjectURL(new Blob([calendar(x, today)], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "company-dates.ics";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    setSaid("The file is on its way. Open it, and your calendar asks whether to add the dates.");
  };
  const share = async () => {
    const text = asText(x, today);
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setSaid("The list is copied. Paste it into a chat or a note.");
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setSaid("That did not work here. Print the list instead.");
    }
  };

  return (
    <div className="wrap tool">
      <form className="est tool__ask" onSubmit={(e) => e.preventDefault()} aria-label="Your dates">
        <noscript>
          <p className="tool__lead">
            JavaScript is off in this browser, so the list cannot follow your dates. It shows the usual ones.
          </p>
        </noscript>
        <p className="tool__lead">Fill in what you know and leave the rest. The list changes as you type.</p>
        <fieldset className="tool__part">
          <legend>The company</legend>
          <DateField
            label="Date of the commercial registration"
            hint="The day it was issued. It is on the certificate."
            value={x.company}
            until={today}
            onChange={(company) => put({ company })}
          />
          <DateField
            label="Date of the MISA registration"
            hint="Only with foreign owners."
            value={x.misa}
            until={today}
            onChange={(misa) => put({ misa })}
          />
          <DateField label="Municipal licence runs until" value={x.balady} onChange={(balady) => put({ balady })} />
          <DateField
            label="National Address runs until"
            value={x.address}
            onChange={(address) => put({ address })}
          />
          <DateField
            label="Chamber membership runs until"
            value={x.chamber}
            onChange={(chamber) => put({ chamber })}
          />
        </fieldset>
        <fieldset className="tool__part">
          <legend>Tax and staff</legend>
          <Select
            label="The financial year ends in"
            value={x.yearEnd}
            options={MONTHS.map((m, i) => [String(i + 1), m] as const)}
            onChange={(yearEnd) => put({ yearEnd })}
          />
          <Select
            label="VAT returns"
            value={x.vat}
            options={[
              ["quarter", "Every three months"],
              ["month", "Every month"],
              ["no", "Not registered for VAT"],
            ]}
            onChange={(vat) => put({ vat: vat as Dates["vat"] })}
          />
          <label className="tickable">
            <input type="checkbox" checked={x.staff} onChange={(e) => put({ staff: e.target.checked })} />
            <span>We have employees</span>
          </label>
          <label className="tickable">
            <input type="checkbox" checked={x.abroad} onChange={(e) => put({ abroad: e.target.checked })} />
            <span>We pay people or companies abroad</span>
          </label>
        </fieldset>
        <fieldset className="tool__part">
          <legend>Foreign employees</legend>
          {x.people.map((p, i) => {
            const edit = (next: Partial<typeof p>) =>
              put({ people: x.people.map((o, j) => (i === j ? { ...o, ...next } : o)) });
            return (
              <div className="tool__person" key={i} role="group" aria-label={p.name || `Employee ${i + 1}`}>
                <TextField
                  label="First name"
                  value={p.name}
                  placeholder={`Employee ${i + 1}`}
                  onChange={(name) => edit({ name })}
                />
                <button
                  type="button"
                  className="tool__x"
                  onClick={(e) => {
                    // The button goes with its row, so the keyboard moves on to the one that adds a row.
                    e.currentTarget.closest("fieldset")?.querySelector<HTMLElement>(":scope > .btn")?.focus();
                    put({ people: x.people.filter((_, j) => j !== i) });
                  }}
                >
                  <CloseIcon />
                  <span className="visually-hidden">Take {p.name || `employee ${i + 1}`} off the list</span>
                </button>
                <DateField label="Iqama until" value={p.iqama} onChange={(iqama) => edit({ iqama })} />
                <DateField label="Work permit until" value={p.permit} onChange={(permit) => edit({ permit })} />
              </div>
            );
          })}
          <button
            type="button"
            className="btn btn--line"
            disabled={x.people.length >= 60}
            onClick={() => put({ people: [...x.people, NOBODY] })}
          >
            <PlusIcon />
            {x.people.length ? "Add another employee" : "Add an employee"}
          </button>
        </fieldset>
        <fieldset className="tool__part">
          <legend>Anything else that runs out</legend>
          {x.extra.map((o, i) => {
            const edit = (next: Partial<typeof o>) =>
              put({ extra: x.extra.map((q, j) => (i === j ? { ...q, ...next } : q)) });
            return (
              <div className="tool__person" key={i} role="group" aria-label={o.name || "A date of your own"}>
                <TextField
                  label="What is it?"
                  value={o.name}
                  placeholder="Office lease, trademark, insurance"
                  onChange={(name) => edit({ name })}
                />
                <button
                  type="button"
                  className="tool__x"
                  onClick={(e) => {
                    // The button goes with its row, so the keyboard moves on to the one that adds a row.
                    e.currentTarget.closest("fieldset")?.querySelector<HTMLElement>(":scope > .btn")?.focus();
                    put({ extra: x.extra.filter((_, j) => j !== i) });
                  }}
                >
                  <CloseIcon />
                  <span className="visually-hidden">Take {o.name || "this date"} off the list</span>
                </button>
                <DateField label="Until" value={o.day} onChange={(day) => edit({ day })} />
              </div>
            );
          })}
          <button
            type="button"
            className="btn btn--line"
            disabled={x.extra.length >= 60}
            onClick={() => put({ extra: [...x.extra, NOTHING] })}
          >
            <PlusIcon />
            Add a date
          </button>
        </fieldset>
        <a className="btn btn--blue btn--lg tool__jump" href="#dates-h" onClick={jump}>
          See my dates
        </a>
      </form>

      <article className="tool__sheet" aria-labelledby="dates-h">
        <p className="tool__brand">
          <img src={asset("/mark.svg")} alt="" width={27} height={24} />
          Wasl Arabia <span>Renewal dates</span>
        </p>
        <h2 id="dates-h">{mine ? "Your next twelve months" : "The usual dates for a company here"}</h2>
        <p className="muted">
          {mine
            ? "Counted from what you typed. Check each date against your papers once."
            : "For a company with staff and VAT, whose year ends in December. Add your own dates and the list becomes yours."}
        </p>
        {late.length > 0 && (
          <section className="tool__late" aria-labelledby="late-h">
            <h3 id="late-h">Look at these first</h3>
            <ul className="dates">
              {late.map((d) => (
                <Row key={d.id} d={d} today={today} />
              ))}
            </ul>
          </section>
        )}
        <h3>Coming up</h3>
        {next.length ? (
          <ul className="dates">
            {next.map((d) => (
              <Row key={d.id + d.day} d={d} today={today} />
            ))}
          </ul>
        ) : (
          <p className="muted">Nothing in the next twelve months.</p>
        )}
        {each.length > 0 && (
          <>
            <h3>Every month</h3>
            <dl className="tool__facts">
              {each.map((m) => (
                <div key={m.id}>
                  <dt>{m.when}</dt>
                  <dd>
                    {m.name}
                    <small>{m.detail}</small>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {mine && gaps.length > 0 && (
          <p className="tool__gaps">
            Not on this list, because the date is missing: {gaps.join(", ").replace(/, ([^,]+)$/, " and $1")}.
          </p>
        )}
        <p className="small-note">
          These are the main dates, not every duty there is. Larger companies, for example, also pay income tax in
          advance. Authorities change dates and announce extensions, so look at your accounts as well. General
          information, not legal advice.
        </p>
      </article>

      <div className="tool__do">
        <button type="button" className="btn btn--blue btn--lg" onClick={save}>
          <CalendarIcon />
          Add to my calendar
        </button>
        <div className="tool__pair">
          <button type="button" className="btn btn--line" onClick={share}>
            <ShareIcon />
            Share
          </button>
          <button type="button" className="btn btn--line" onClick={() => window.print()}>
            <PrintIcon />
            Print
          </button>
        </div>
        <p role="status" className="tool__said">
          {said}
        </p>
        <p className="tool__note">
          The calendar reminds you some weeks and some days before each date. What you type stays in this browser tab
          and is gone when you close it. We do not see it.
          {mine && (
            <>
              {" "}
              <button
                type="button"
                className="tool__link"
                onClick={() => {
                  setX(NO_DATES);
                  setSaid("Everything is cleared.");
                  goTo("dates-h");
                }}
              >
                Clear everything
              </button>
            </>
          )}
        </p>
        <div className="tool__offer">
          <p>
            <strong>Rather not watch these yourself?</strong> We keep the dates and do the renewals.
          </p>
          <a className="btn btn--wa" href={whatsappLink(askToKeep(x))} target="_blank" rel="noopener">
            <ChatIcon />
            Ask us to keep them
          </a>
        </div>
      </div>
    </div>
  );
}

function TextField({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className="field__text"
        type="text"
        maxLength={60}
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
