"use client";

import { useId } from "react";
import { business } from "@/content/site";
import { sentence, setDraft, STAGE, useDraft, WHO, type Draft, type WhoId } from "@/lib/message";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, ChevronIcon } from "./Icons";

/**
 * The visitor's first WhatsApp message, written as a sentence with blanks on a
 * sheet of its own. What they see is exactly what WhatsApp opens with. Without
 * JavaScript the form still opens WhatsApp, carrying the business description.
 */
export function FirstMessage() {
  const id = useId();
  const draft = useDraft();
  const empty = draft.kind.trim() === "";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.open(whatsappLink(sentence(draft)), "_blank", "noopener");
  }

  return (
    <form
      className="composer"
      action={`https://wa.me/${business.whatsappNumber}`}
      method="get"
      target="_blank"
      onSubmit={onSubmit}
      aria-label="Your first message to Dar El Wasl"
    >
      <p className="composer__text">
        Hello,{" "}
        <label className="blank">
          <span className="visually-hidden">Who you are</span>
          <span className="blank__val" aria-hidden="true">
            {WHO.find((w) => w.id === draft.who)!.text}
          </span>
          <ChevronIcon />
          <select value={draft.who} onChange={(e) => setDraft({ who: e.target.value as WhoId })}>
            {WHO.map((w) => (
              <option key={w.id} value={w.id}>
                {w.text}
              </option>
            ))}
          </select>
        </label>{" "}
        and want to set up a{" "}
        <label className="blank blank--type" data-empty={empty || undefined}>
          <span className="visually-hidden">What kind of business, for example medical equipment trading</span>
          <input
            name="text"
            type="text"
            value={draft.kind}
            onChange={(e) => setDraft({ kind: e.target.value })}
            required
            placeholder="what kind of"
            size={Math.max(11, draft.kind.length + 1)}
            maxLength={80}
            autoComplete="off"
            enterKeyHint="send"
          />
        </label>{" "}
        business in Saudi Arabia.{" "}
        <label className="blank" data-empty={draft.stage === "" || undefined}>
          <span className="visually-hidden">Where you are now</span>
          <span className="blank__val" aria-hidden="true">
            {draft.stage || "How far along are you?"}
          </span>
          <ChevronIcon />
          <select value={draft.stage} onChange={(e) => setDraft({ stage: e.target.value as Draft["stage"] })}>
            <option value="">How far along are you?</option>
            {STAGE.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </p>
      <div className="composer__send">
        <button className="btn btn--wa btn--lg" type="submit" aria-describedby={`${id}-note`}>
          <ChatIcon />
          Send this on WhatsApp
        </button>
        <p id={`${id}-note`}>
          Opens WhatsApp with this message. Nothing is sent until you press send there. We reply in English, Arabic or
          Urdu.
        </p>
      </div>
    </form>
  );
}
