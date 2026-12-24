"use client";

import Link from "next/link";
import { useId } from "react";
import { business } from "@/content/site";
import {
  CITY,
  answered,
  estimateMessage,
  FORM,
  HELP,
  OTHER_ACTIVITY,
  OWNER,
  setEstimate,
  START,
  useEstimate,
  VISAS,
  type Estimate,
} from "@/lib/estimate";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, ChevronIcon } from "./Icons";

type Key = "owner" | "activity" | "form" | "city" | "visas" | "start";

/** A question answered from a menu. */
function Pick({
  label,
  name,
  options,
  hint,
  required,
}: {
  label: string;
  name: Key;
  options: readonly string[];
  hint: string;
  required?: boolean;
}) {
  const id = useId();
  const value = useEstimate()[name];
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field__select" data-empty={value === "" || undefined}>
        <select
          id={id}
          value={value}
          onChange={(e) => setEstimate({ [name]: e.target.value } as Partial<Estimate>)}
          autoComplete="off"
          required={required}
        >
          <option value="">{hint}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronIcon />
      </div>
    </div>
  );
}

/** A question whose answers all stay in view. Pressing the chosen one again clears it. */
function Choose({
  legend,
  name,
  options,
  required,
}: {
  legend: string;
  name: Key;
  options: readonly string[];
  required?: boolean;
}) {
  const id = useId();
  const value = useEstimate()[name];
  return (
    <fieldset className="field">
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o} className="chip">
            <input
              type="radio"
              name={`${id}-${name}`}
              checked={value === o}
              required={required}
              onChange={() => setEstimate({ [name]: o } as Partial<Estimate>)}
              onClick={() => value === o && setEstimate({ [name]: "" } as Partial<Estimate>)}
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function OtherActivity() {
  const id = useId();
  const e = useEstimate();
  if (e.activity !== OTHER_ACTIVITY) return null;
  return (
    <div className="field">
      <label htmlFor={id}>Your activity, in a few words</label>
      <input
        id={id}
        className="field__text"
        type="text"
        value={e.activityText}
        maxLength={120}
        autoComplete="off"
        placeholder="Interior design studio"
        onChange={(x) => setEstimate({ activityText: x.target.value })}
      />
    </div>
  );
}

const open = (e: React.FormEvent<HTMLFormElement>, estimate: Estimate) => {
  e.preventDefault();
  window.open(whatsappLink(estimateMessage(estimate)), "_blank", "noopener");
};

/** Without JavaScript the form still opens WhatsApp, with the questions to fill in there. */
const formProps = { action: `https://wa.me/${business.whatsappNumber}`, method: "get", target: "_blank" } as const;

/** The short form on Home: the four answers that move the cost most. */
export function EstimateShort({ activities }: { activities: string[] }) {
  const e = useEstimate();
  const id = useId();
  return (
    <form className="est est--short" {...formProps} onSubmit={(x) => open(x, e)} aria-label="Get a cost estimate">
      <input type="hidden" name="text" value={estimateMessage(e)} />
      <Pick label="Who will own the company?" name="owner" options={OWNER} hint="Choose the owners" required />
      <Pick
        label="What will it do?"
        name="activity"
        options={[...activities, OTHER_ACTIVITY]}
        hint="Choose an activity"
        required
      />
      <OtherActivity />
      <Pick label="Where will it be?" name="city" options={CITY} hint="Choose a city" />
      <Pick label="Visas in the first year" name="visas" options={VISAS} hint="Choose a number" />
      <div className="est__send">
        <button className="btn btn--wa btn--lg" type="submit" aria-describedby={`${id}-n`}>
          <ChatIcon />
          Get my estimate
        </button>
        <p id={`${id}-n`}>
          Opens WhatsApp with your answers filled in. Nothing is sent until you press send there.{" "}
          <Link href="/cost-estimate">See all the questions</Link>.
        </p>
      </div>
    </form>
  );
}

/** The full form: four questions in view, the rest one tap away, and beside them the message they write. */
export function EstimateForm({ activities }: { activities: string[] }) {
  const e = useEstimate();
  const id = useId();
  const toggle = (h: string) => setEstimate({ help: HELP.filter((x) => (x === h) !== e.help.includes(x)) });
  return (
    <form className="est est--full" {...formProps} onSubmit={(x) => open(x, e)} aria-label="Cost estimate">
      <div className="est__fields">
        <Choose legend="Who will own the company?" name="owner" options={OWNER} required />
        <Pick
          label="What will the company do?"
          name="activity"
          options={[...activities, OTHER_ACTIVITY]}
          hint="Choose an activity"
          required
        />
        <OtherActivity />
        <Choose legend="Where will it be based?" name="city" options={CITY} />
        <Choose legend="How many work visas in the first year?" name="visas" options={VISAS} />
        <details className="est__more">
          <summary>Add more detail (optional)</summary>
          <div>
            <Choose legend="Which legal form?" name="form" options={FORM} />
            <fieldset className="field">
              <legend>What do you need help with?</legend>
              <div className="chips">
                {HELP.map((h) => (
                  <label key={h} className="chip chip--box">
                    <input type="checkbox" checked={e.help.includes(h)} onChange={() => toggle(h)} />
                    <span>{h}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <Choose legend="When do you want to start?" name="start" options={START} />
            <div className="field">
              <label htmlFor={`${id}-name`}>Your name (optional)</label>
              <input
                id={`${id}-name`}
                className="field__text"
                type="text"
                value={e.name}
                maxLength={80}
                autoComplete="name"
                onChange={(x) => setEstimate({ name: x.target.value })}
              />
            </div>
          </div>
        </details>
      </div>
      <div className="est__side">
        <h2>Your message</h2>
        <div className="est__msg" aria-live="polite">
          {answered(e) ? (
            estimateMessage(e)
              .split("\n")
              .filter(Boolean)
              .map((l) => <p key={l}>{l}</p>)
          ) : (
            <p className="est__empty">It writes itself as you answer.</p>
          )}
        </div>
        <input type="hidden" name="text" value={estimateMessage(e)} />
        <button className="btn btn--wa btn--lg" type="submit" aria-describedby={`${id}-n`}>
          <ChatIcon />
          Send it on WhatsApp
        </button>
        <p id={`${id}-n`} className="est__note">
          WhatsApp opens with this message. Nothing is stored here, and nothing is sent until you press send there.
        </p>
      </div>
    </form>
  );
}

/** From a column of the what's-included table to the form, with that package already ticked. */
export function PlanEstimate({ help, name }: { help: readonly string[]; name: string }) {
  return (
    <Link className="btn btn--blue" href="/cost-estimate" onClick={() => setEstimate({ help: [...help] })}>
      Estimate<span className="visually-hidden"> for {name}</span>
    </Link>
  );
}
