"use client";

import { useId, useState } from "react";
import { business } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";

const WHO = [
  { id: "foreign", label: "Foreign investor or company", line: "blue", text: "a foreign investor / foreign company" },
  { id: "entrepreneur", label: "Entrepreneur or startup", line: "orange", text: "an entrepreneur / startup founder" },
  { id: "gcc", label: "GCC national", line: "green", text: "a GCC national" },
  { id: "unsure", label: "Not sure yet", line: "none", text: "not sure which route fits" },
] as const;

const STAGE = [
  "Exploring, no documents yet",
  "Ready to start the setup",
  "Licence or CR issued, need activation",
  "Already operating, need PRO/GRO support",
] as const;

/**
 * The intake form, without a backend: it turns the answers into a WhatsApp
 * message. Nothing is sent or stored until the visitor presses send in WhatsApp.
 * Without JavaScript the form still opens WhatsApp with the activity text.
 */
export function SetupPlanner({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const id = useId();
  const [who, setWho] = useState<(typeof WHO)[number]["id"]>("foreign");
  const H = headingLevel === 2 ? "h2" : "h3";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const activity = String(data.get("text") || "").trim();
    const stage = String(data.get("stage") || "");
    const whoText = WHO.find((w) => w.id === who)!.text;
    const message = [
      `Hello ${business.name}, I'd like to set up a company in Saudi Arabia.`,
      "",
      `I am: ${whoText}`,
      `Activity: ${activity}`,
      `Where I am now: ${stage}`,
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener");
  }

  return (
    <form
      className="planner"
      action={`https://wa.me/${business.whatsappNumber}`}
      method="get"
      target="_blank"
      onSubmit={onSubmit}
      aria-labelledby={`${id}-h`}
    >
      <H id={`${id}-h`} className="planner__h">
        Plan your setup
      </H>
      <p className="planner__sub">Three answers. We reply on WhatsApp with your route and what we need from you.</p>

      <fieldset className="planner__who">
        <legend>Who is setting up the company?</legend>
        {WHO.map((w) => (
          <label key={w.id} data-line={w.line}>
            <input type="radio" name="who" value={w.id} checked={who === w.id} onChange={() => setWho(w.id)} />
            <span className="planner__dot" aria-hidden="true" />
            {w.label}
          </label>
        ))}
      </fieldset>

      <label className="planner__field">
        <span>What will the company do?</span>
        <textarea name="text" rows={2} placeholder="For example: IT consulting, or trading building materials" />
      </label>

      <label className="planner__field">
        <span>Where are you now?</span>
        <select name="stage" defaultValue={STAGE[0]}>
          {STAGE.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>

      <button type="submit" className="btn btn--primary btn--lg planner__send">
        <ChatIcon />
        Send on WhatsApp
      </button>
      <p className="planner__note">Opens WhatsApp with your answers filled in. Nothing is stored on this site.</p>
    </form>
  );
}
