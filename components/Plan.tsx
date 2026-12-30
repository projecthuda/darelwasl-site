"use client";

import "./tools.css";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { COUNTRIES, KINDS, NEAR, OWNERS } from "@/content/plan";
import { asset } from "@/lib/deploy";
import {
  answerText,
  fromHash,
  makePlan,
  NO_ANSWERS,
  planMessage,
  questions,
  toHash,
  type Answers,
  type Paper,
  type Plan,
  type PlanActivity,
} from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Inline } from "./Guide";
import { ArrowIcon, ChatIcon, ChevronIcon, ShareIcon } from "./Icons";

/* One question at a time. The answers stand behind the # of the address: the phone's own Back button goes to the
   question before, and a link opens the same list. Nothing is stored or sent. */

type Ticks = ReadonlySet<string>;
const NONE: Ticks = new Set();

/** Take the reader to a heading, with the keyboard too. */
function goTo(id: string) {
  const to = document.getElementById(id);
  if (!to) return;
  to.scrollIntoView();
  to.focus({ preventScroll: true });
}

const ASK: Record<keyof Answers, string> = {
  owner: "Who will own the company?",
  country: "In which country is your company?",
  activity: "What will the new company do?",
};
const SHORT: Record<keyof Answers, string> = {
  owner: "Owner",
  country: "Country",
  activity: "What it will do",
};
const near = NEAR.map((id) => COUNTRIES.find((c) => c.id === id)!);

/** An answer: a link to this page with the answer in it, so it also works before the script has loaded. */
function Answer({ to, go, label, hint }: { to: Answers; go: (to: Answers) => void; label: string; hint?: string }) {
  return (
    <li>
      <a
        className="q__answer"
        href={`#${toHash(to, NONE)}`}
        onClick={(e) => {
          e.preventDefault();
          go(to);
        }}
      >
        <span>
          <strong>{label}</strong>
          {hint && <small>{hint}</small>}
        </span>
        <ArrowIcon />
      </a>
    </li>
  );
}

function CountryMenu({ onPick }: { onPick: (id: string) => void }) {
  const id = useId();
  const [value, setValue] = useState("");
  return (
    <form
      className="q__menu"
      onSubmit={(e) => {
        e.preventDefault();
        if (value) onPick(value);
      }}
    >
      <label htmlFor={id}>Another country</label>
      <div className="field__select" data-empty={value === "" || undefined}>
        <select id={id} value={value} autoComplete="off" onChange={(e) => setValue(e.target.value)}>
          <option value="">Choose a country</option>
          {COUNTRIES.filter((c) => !NEAR.includes(c.id)).map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
          <option value="other">It is not in this list</option>
        </select>
        <ChevronIcon />
      </div>
      <button type="submit" className="btn btn--blue" disabled={value === ""}>
        Next
        <ArrowIcon />
      </button>
    </form>
  );
}

function Question({ ask, answers, go }: { ask: keyof Answers; answers: Answers; go: (to: Answers) => void }) {
  const all = questions(answers);
  const at = all.indexOf(ask);
  const before = all[at - 1];
  return (
    <>
      <div className="q__top">
        <p>
          Question {at + 1} of {all.length}
        </p>
        {before && (
          <button type="button" className="tool__link" onClick={() => go({ ...answers, [before]: "" })}>
            Back
          </button>
        )}
      </div>
      <h2 id="ask-h" tabIndex={-1}>
        {ASK[ask]}
      </h2>
      {ask === "owner" && (
        <ul className="q__answers">
          {OWNERS.map((o) => (
            <Answer key={o.id} to={{ ...answers, owner: o.id }} go={go} label={o.label} hint={o.hint} />
          ))}
        </ul>
      )}
      {ask === "activity" && (
        <ul className="q__answers q__answers--two">
          {KINDS.map((k) => (
            <Answer key={k.id} to={{ ...answers, activity: k.id }} go={go} label={k.label} hint={k.hint} />
          ))}
        </ul>
      )}
      {ask === "country" && (
        <>
          <ul className="q__answers q__answers--two">
            {near.map((c) => (
              <Answer key={c.id} to={{ ...answers, country: c.id }} go={go} label={c.name} />
            ))}
          </ul>
          <CountryMenu onPick={(country) => go({ ...answers, country })} />
        </>
      )}
      <p className="q__help">
        Not sure?{" "}
        <a href={whatsappLink(planMessage(answers, null, NONE, ""))} target="_blank" rel="noopener">
          Ask us on WhatsApp
        </a>
        .
      </p>
    </>
  );
}

function Given({ answers, go }: { answers: Answers; go: (to: Answers) => void }) {
  return (
    <>
      <h2 className="q__given">You said</h2>
      <dl className="q__said">
        {questions(answers).map((q) => (
          <div key={q}>
            <dt>{SHORT[q]}</dt>
            <dd>{answerText(answers, q)}</dd>
            <dd>
              <button type="button" className="tool__link" onClick={() => go({ ...answers, [q]: "" })}>
                Change<span className="visually-hidden">: {SHORT[q]}</span>
              </button>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function PaperLine({ paper, on, tick }: { paper: Paper; on: boolean; tick: (id: string) => void }) {
  return (
    <li>
      <label className="tickable">
        <input type="checkbox" checked={on} onChange={() => tick(paper.id)} />
        <span>
          <span>
            <Inline text={paper.text} />
          </span>
          {paper.note && <small>{paper.note}</small>}
        </span>
      </label>
    </li>
  );
}

function Sheet({ plan, ticks, tick }: { plan: Plan; ticks: Ticks; tick: (id: string) => void }) {
  const all = plan.papers.flatMap((g) => g.items);
  const here = all.filter((p) => ticks.has(p.id)).length;
  return (
    <>
      <h2 id="plan-h" tabIndex={-1}>
        {plan.own ? "Your papers" : "The usual papers"}
      </h2>
      <p className="muted">
        {plan.title}.{!plan.own && " Answer the questions and you see yours."}
      </p>
      {plan.own && (
        <p className="tool__count" aria-live="polite">
          {here ? `You have ${here} of ${all.length}.` : "Tick what you already have."}
        </p>
      )}
      {plan.first && (
        <p className="tool__first">
          <strong>Know this first.</strong> <Inline text={plan.first} />
        </p>
      )}
      {plan.papers.map((g, i) => (
        <div className="tool__group" key={g.title}>
          <h3>{g.title}</h3>
          {i === 0 && plan.stamp && <p className="tool__stamp">{plan.stamp}</p>}
          <ul className="tickables">
            {g.items.map((p) => (
              <PaperLine key={p.id} paper={p} on={ticks.has(p.id)} tick={tick} />
            ))}
          </ul>
        </div>
      ))}
      {plan.own && (
        <details className="tool__rules">
          <summary>The main rules for this company</summary>
          <dl className="tool__facts">
            {plan.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="link-list">
            {plan.more.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>
                  {m.label}
                  <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}

/** For someone who is none of the owners MISA lists. No papers yet, but the ways other people take. */
function NoRoute({ go }: { go: (to: Answers) => void }) {
  const ways = [
    {
      owner: "company",
      title: "Open a company abroad first",
      text: "That company then owns the Saudi one. Most people go this way.",
    },
    {
      owner: "residency",
      title: "Get Premium Residency",
      text: "Then you can register in your own name. You have to meet the conditions of one of its types.",
    },
    {
      owner: "startup",
      title: "Come with a new product",
      text: "For startups, with a support letter from a Saudi university or an accredited incubator.",
    },
  ] as const;
  return (
    <>
      <h2 id="plan-h" tabIndex={-1}>
        You need one of these first
      </h2>
      <p className="muted">
        The Ministry of Investment lists who can register, and a person abroad without a company is not on that list.
        These are the ways that exist. Ask us before you spend anything.
      </p>
      <ul className="tool__ways">
        {ways.map((w) => (
          <li key={w.owner}>
            <div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
            <button
              type="button"
              className="btn btn--line btn--sm"
              onClick={() => go({ ...NO_ANSWERS, owner: w.owner })}
            >
              See the papers<span className="visually-hidden">: {w.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export function PlanTool({ activities }: { activities: PlanActivity[] }) {
  const [{ answers, ticks }, setState] = useState({ answers: NO_ANSWERS, ticks: NONE });
  const [said, setSaid] = useState("");
  const plan = makePlan(answers, activities, new Date().toISOString().slice(0, 10));
  const ask = questions(answers).find((q) => !answers[q]);

  // The address holds the answers, so a link and the Back button bring them along. "#main" from the skip link does not.
  useEffect(() => {
    const read = () => {
      const { hash } = window.location;
      if (!hash || hash.includes("=")) setState(fromHash(hash));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const address = (a: Answers, t: Ticks) => {
    const hash = toHash(a, t);
    return window.location.origin + window.location.pathname + (hash ? `#${hash}` : "");
  };
  const go = (to: Answers) => {
    window.history.pushState(null, "", address(to, ticks));
    setState({ answers: to, ticks });
    setSaid("");
    const left = questions(to).some((q) => !to[q]);
    requestAnimationFrame(() => goTo(left ? "ask-h" : "plan-h"));
  };
  const tick = (id: string) => {
    const next = new Set(ticks);
    if (!next.delete(id)) next.add(id);
    window.history.replaceState(null, "", address(answers, next));
    setState({ answers, ticks: next });
  };

  const share = async () => {
    const url = address(answers, ticks);
    try {
      if (navigator.share) await navigator.share({ title: "Papers for a company in Jeddah", url });
      else {
        await navigator.clipboard.writeText(url);
        setSaid("The link is copied. It opens this same list.");
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        setSaid("That did not work here. Copy the address of this page instead.");
    }
  };

  return (
    <div className="wrap tool" data-asking={(ask && ask !== "owner") || undefined}>
      <section className="tool__ask" aria-label="Questions">
        <noscript>
          <p className="q__help">
            JavaScript is off in this browser, so the questions do not work here. The usual papers are on this page.
          </p>
        </noscript>
        {ask ? <Question ask={ask} answers={answers} go={go} /> : <Given answers={answers} go={go} />}
      </section>

      <article className="tool__sheet" aria-labelledby="plan-h">
        <p className="tool__brand">
          <img src={asset("/mark.svg")} alt="" width={27} height={24} />
          Wasl Arabia
        </p>
        {plan ? <Sheet plan={plan} ticks={ticks} tick={tick} /> : <NoRoute go={go} />}
      </article>

      {!ask && (
        <div className="tool__do">
          <a
            className="btn btn--wa btn--lg"
            target="_blank"
            rel="noopener"
            href={whatsappLink(planMessage(answers, plan, ticks, ""))}
            onClick={(e) => {
              e.currentTarget.href = whatsappLink(planMessage(answers, plan, ticks, address(answers, ticks)));
            }}
          >
            <ChatIcon />
            Send it to us on WhatsApp
          </a>
          {plan && (
            <button type="button" className="btn btn--line btn--lg" onClick={share}>
              <ShareIcon />
              Send it to somebody else
            </button>
          )}
          <p role="status" className="tool__said">
            {said}
          </p>
        </div>
      )}
    </div>
  );
}
