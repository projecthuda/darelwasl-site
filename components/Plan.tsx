"use client";

import "./tools.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { COUNTRIES, MOVES, OWNERS } from "@/content/plan";
import { asset } from "@/lib/deploy";
import { FORM, OTHER_ACTIVITY, OWNER, setEstimate, VISAS } from "@/lib/estimate";
import { independenceLine } from "@/lib/logos";
import {
  fromHash,
  makePlan,
  NO_ANSWERS,
  planMessage,
  toHash,
  type Answers,
  type Paper,
  type Plan as PlanOf,
  type PlanActivity,
} from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Inline } from "./Guide";
import { ArrowIcon, ChatIcon, ChevronIcon, PrintIcon, ShareIcon } from "./Icons";
import { goTo, jump } from "./jump";
import { LogoCells } from "./Logo";

/* The answers live in memory, shared by the short form on Home and the page. The page also writes them behind the #
   of its own address, so a link opens the same plan. Nothing is stored or sent. */

type State = { answers: Answers; ticks: ReadonlySet<string> };
const initial: State = { answers: NO_ANSWERS, ticks: new Set() };
let state = initial;
const listeners = new Set<() => void>();
const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};
const answer = (next: Partial<Answers>) => set({ answers: { ...state.answers, ...next } });
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const usePlan = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => initial,
  );

type Option = { id: string; label: string };
const activityOptions = (activities: Pick<PlanActivity, "slug" | "name">[]): Option[] => [
  ...activities.map((a) => ({ id: a.slug, label: a.name })),
  { id: "other", label: "Something else" },
];
const countryOptions: Option[] = [
  ...COUNTRIES.map((c) => ({ id: c.id, label: c.name })),
  { id: "other", label: "Another country" },
];

function Pick({
  label,
  of,
  options,
  hint,
}: {
  label: string;
  of: keyof Answers;
  options: readonly Option[];
  hint: string;
}) {
  const id = useId();
  const value = usePlan().answers[of];
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field__select" data-empty={value === "" || undefined}>
        <select
          id={id}
          value={value}
          autoComplete="off"
          onChange={(e) => answer({ [of]: e.target.value } as Partial<Answers>)}
        >
          <option value="">{hint}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronIcon />
      </div>
    </div>
  );
}

function Choose({ legend, of, options }: { legend: string; of: "owner" | "moves"; options: readonly Option[] }) {
  const id = useId();
  const value = usePlan().answers[of];
  return (
    <fieldset className="field">
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o.id} className="chip">
            <input
              type="radio"
              name={id}
              value={o.id}
              checked={value === o.id}
              onChange={() => answer({ [of]: o.id } as Partial<Answers>)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const ASK = {
  owner: "Who will own the company?",
  activity: "What will it do?",
  country: "Where is your company registered?",
  moves: "Who moves here from abroad?",
};

/**
 * The form on Home: the same questions as menus, and a button that opens the plan. The menus have no names on purpose:
 * where the script does not run, the button opens the page and sends no answers to the server.
 */
export function PlanShort({ activities }: { activities: Pick<PlanActivity, "slug" | "name">[] }) {
  const { answers } = usePlan();
  const router = useRouter();
  return (
    <form
      className="est est--short"
      action={asset("/setup-plan")}
      method="get"
      aria-label="Your setup plan"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/setup-plan#${toHash(answers, new Set())}`);
      }}
    >
      <Pick label={ASK.owner} of="owner" options={OWNERS} hint="Choose the owner" />
      <Pick label={ASK.activity} of="activity" options={activityOptions(activities)} hint="Choose an activity" />
      {(answers.owner === "" || answers.owner === "company") && (
        <Pick label={ASK.country} of="country" options={countryOptions} hint="Choose a country" />
      )}
      <Pick label={ASK.moves} of="moves" options={MOVES} hint="Choose who" />
      <div className="est__send">
        <button className="btn btn--blue btn--lg" type="submit">
          Show my plan
          <ArrowIcon />
        </button>
        <p>
          It opens on the next page. Only want a price? Ask for a <Link href="/cost-estimate">cost estimate</Link>.
        </p>
      </div>
    </form>
  );
}

function PaperLine({ paper, on }: { paper: Paper; on: boolean }) {
  return (
    <li>
      <label className="tickable">
        <input
          type="checkbox"
          checked={on}
          onChange={() => {
            const ticks = new Set(state.ticks);
            if (!ticks.delete(paper.id)) ticks.add(paper.id);
            set({ ticks });
          }}
        />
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

function Sheet({ plan, ticks }: { plan: PlanOf; ticks: ReadonlySet<string> }) {
  const all = plan.papers.flatMap((g) => g.items);
  const here = all.filter((p) => ticks.has(p.id)).length;
  return (
    <>
      <h2 id="plan-h">{plan.title}</h2>
      <p className="muted">
        {plan.own
          ? "This follows from your answers. We check it for your case before you spend anything."
          : "This is the usual plan. Answer the questions and it becomes yours."}
      </p>
      {plan.first && (
        <p className="tool__first">
          <strong>Know this first.</strong> <Inline text={plan.first} />
        </p>
      )}
      <dl className="tool__facts">
        {plan.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <h3>The steps</h3>
      <ol className="steps">
        {plan.steps.map((s) => (
          <li key={s.title}>
            <div>
              <h4>{s.title}</h4>
              <p>
                <Inline text={s.text} />
              </p>
              {s.bodies && s.bodies.length > 0 && (
                <dl className="tool__bodies">
                  {s.bodies.map((b) => (
                    <div key={b.who + b.what}>
                      <dt>{b.who}</dt>
                      <dd>
                        <Inline text={b.what} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {s.logos && <LogoCells ids={s.logos} />}
            </div>
          </li>
        ))}
      </ol>

      <div className="tool__line">
        <h3>The papers</h3>
        <p aria-live="polite">{here ? `You have ${here} of ${all.length}` : "Tick what you have"}</p>
      </div>
      {plan.papers.map((g) => (
        <div className="tool__group" key={g.title}>
          <h4>{g.title}</h4>
          <ul className="tickables">
            {g.items.map((p) => (
              <PaperLine key={p.id} paper={p} on={ticks.has(p.id)} />
            ))}
          </ul>
        </div>
      ))}

      <h3>What usually holds it up</h3>
      <ul className="bullets">
        {plan.delays.map((d) => (
          <li key={d}>
            <Inline text={d} />
          </li>
        ))}
      </ul>
      <p>
        <Link className="more" href={plan.more.href}>
          {plan.more.label}
          <ArrowIcon />
        </Link>
      </p>
      <p className="small-note">{independenceLine} General information, not legal advice.</p>
    </>
  );
}

/** For someone who is none of the owners MISA lists. No plan, but the ways other people take. */
function NoRoute() {
  const ways = [
    {
      owner: "company",
      title: "Through a company abroad",
      text: "You own or open a company in another country, and that company owns the Saudi one. Most people go this way.",
    },
    {
      owner: "residency",
      title: "With Premium Residency",
      text: "Holders register in their own name. You have to meet the conditions of one of its types.",
    },
    {
      owner: "startup",
      title: "As a startup founder",
      text: "With a support letter from a Saudi university or an accredited incubator, for a new product or technology.",
    },
  ] as const;
  return (
    <>
      <h2 id="plan-h">We have found no published route for you yet</h2>
      <p className="muted">
        The Ministry of Investment lists who can register, and a person abroad without a company is not on that list.
        Write to us before you spend anything. These are the ways that do exist:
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
              onClick={() => {
                answer({ owner: w.owner });
                requestAnimationFrame(() => goTo("plan-h"));
              }}
            >
              See this plan<span className="visually-hidden">: {w.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The answers, in the words of the cost estimate. */
function toEstimate(a: Answers, activities: PlanActivity[]) {
  setEstimate({
    owner: { company: OWNER[0], residency: OWNER[1], startup: OWNER[1], gcc: OWNER[2], none: OWNER[4], "": "" }[
      a.owner
    ],
    activity: activities.find((x) => x.slug === a.activity)?.name ?? (a.activity ? OTHER_ACTIVITY : ""),
    visas: a.moves === "nobody" ? VISAS[0] : a.moves ? VISAS[1] : "",
    form: a.owner === "gcc" || a.owner === "startup" ? FORM[0] : "",
  });
}

/** The address of this page with the answers and ticks behind the #. */
const address = () => {
  const hash = toHash(state.answers, state.ticks);
  return window.location.origin + window.location.pathname + (hash ? `#${hash}` : "");
};

export function PlanTool({ activities }: { activities: PlanActivity[] }) {
  const { answers, ticks } = usePlan();
  const [ready, setReady] = useState(false);
  const [said, setSaid] = useState("");
  const plan = makePlan(answers, activities, new Date().toISOString().slice(0, 10));

  // A link brings its plan along.
  useEffect(() => {
    const read = () => {
      // Only answers count: "#main", from the skip link, must not wipe them.
      if (window.location.hash.includes("=")) set(fromHash(window.location.hash, activities));
      else if (window.location.hash) window.history.replaceState(null, "", address());
    };
    read();
    setReady(true);
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [activities]);

  useEffect(() => {
    if (!ready) return;
    const to = address();
    if (to !== window.location.href) window.history.replaceState(null, "", to);
  }, [ready, answers, ticks]);

  const share = async () => {
    const url = address();
    try {
      if (navigator.share) await navigator.share({ title: plan?.title ?? "Setup plan", url });
      else {
        await navigator.clipboard.writeText(url);
        setSaid("The link is copied. It opens this same plan.");
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        setSaid("That did not work here. Copy the address of this page instead.");
    }
  };

  return (
    <div className="wrap tool">
      <form className="est tool__ask" onSubmit={(e) => e.preventDefault()} aria-label="Your answers">
        <noscript>
          <p className="tool__lead">
            JavaScript is off in this browser, so the plan cannot follow your answers. It shows the usual case.
          </p>
        </noscript>
        <Choose legend={ASK.owner} of="owner" options={OWNERS} />
        <Pick label={ASK.activity} of="activity" options={activityOptions(activities)} hint="Choose an activity" />
        {(answers.owner === "" || answers.owner === "company") && (
          <Pick label={ASK.country} of="country" options={countryOptions} hint="Choose a country" />
        )}
        <Choose legend={ASK.moves} of="moves" options={MOVES} />
        <a className="btn btn--blue btn--lg tool__jump" href="#plan-h" onClick={jump}>
          {plan?.own ? "See my plan" : "See the plan"}
        </a>
      </form>

      <article className="tool__sheet" aria-labelledby="plan-h">
        <p className="tool__brand">
          <img src={asset("/mark.svg")} alt="" width={27} height={24} />
          Wasl Arabia <span>Setup plan</span>
        </p>
        {plan ? <Sheet plan={plan} ticks={ticks} /> : <NoRoute />}
      </article>

      <div className="tool__do">
        <a
          className="btn btn--wa btn--lg"
          target="_blank"
          rel="noopener"
          href={whatsappLink(planMessage(answers, plan, ticks, activities, ready ? address() : ""))}
          onClick={(e) => {
            e.currentTarget.href = whatsappLink(planMessage(answers, plan, ticks, activities, address()));
          }}
        >
          <ChatIcon />
          Ask us to check it
        </a>
        {plan && (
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
        )}
        <p role="status" className="tool__said">
          {said}
        </p>
        <p className="tool__note">
          Nothing you choose here is sent to us. The link to this page holds your answers, so anyone you give it to
          sees the same plan. Next: the{" "}
          <Link href="/cost-estimate" onClick={() => toEstimate(answers, activities)}>
            cost estimate
          </Link>
          , with your answers filled in.
        </p>
      </div>
    </div>
  );
}
