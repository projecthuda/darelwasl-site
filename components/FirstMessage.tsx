"use client";

import { useId, useState } from "react";
import { business } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, ChevronIcon } from "./Icons";

const WHO = [
  { id: "investor", text: "I’m a foreign investor" },
  { id: "company", text: "we’re a foreign company" },
  { id: "entrepreneur", text: "I’m an entrepreneur" },
  { id: "gcc", text: "I’m a GCC national" },
  { id: "unsure", text: "I don’t know my route" },
] as const;

const STAGE = [
  "Just exploring for now.",
  "Ready to start.",
  "Licensed, need activation.",
  "Operating, need PRO/GRO help.",
] as const;

type WhoId = (typeof WHO)[number]["id"];

/**
 * The visitor's first WhatsApp message, written as a sentence with blanks.
 * What they see is exactly what WhatsApp opens with. Without JavaScript the
 * form still opens WhatsApp, carrying the business description.
 */
export function FirstMessage({ size = "hero" }: { size?: "hero" | "compact" }) {
  const id = useId();
  const [who, setWho] = useState<WhoId>("investor");
  const [kind, setKind] = useState("");
  const [stage, setStage] = useState<string>(STAGE[0]);

  const whoItem = WHO.find((w) => w.id === who)!;
  const kindText = kind.trim().replace(/\s+/g, " ");

  const sentence = `Hello, ${whoItem.text} and want to set up ${
    kindText ? `a ${kindText} business` : "a business"
  } in Saudi Arabia. ${stage}`;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.open(whatsappLink(sentence), "_blank", "noopener");
  }

  return (
    <div className="wrap">
      <form
        className={`msg msg--${size}`}
        action={`https://wa.me/${business.whatsappNumber}`}
        method="get"
        target="_blank"
        onSubmit={onSubmit}
        aria-label="Your first message to Dar El Wasl"
      >
        <p className="msg__text">
          Hello,{" "}
          <label className="blank">
            <span className="visually-hidden">Who you are</span>
            <span className="blank__val" aria-hidden="true">
              {whoItem.text}
            </span>
            <ChevronIcon />
            <select value={who} onChange={(e) => setWho(e.target.value as WhoId)}>
              {WHO.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.text}
                </option>
              ))}
            </select>
          </label>{" "}
          and want to set up a{" "}
          <label className="blank blank--type" data-empty={kindText === "" || undefined}>
            <span className="visually-hidden">What kind of business, for example medical equipment trading</span>
            <input
              name="text"
              type="text"
              value={kind}
              onChange={(e) => setKind(e.target.value)}
              placeholder="what kind of"
              size={Math.max(12, kind.length + 1)}
              maxLength={80}
              autoComplete="off"
              enterKeyHint="send"
            />
          </label>{" "}
          business in Saudi Arabia.{" "}
          <label className="blank">
            <span className="visually-hidden">Where you are now</span>
            <span className="blank__val" aria-hidden="true">
              {stage}
            </span>
            <ChevronIcon />
            <select value={stage} onChange={(e) => setStage(e.target.value)}>
              {STAGE.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </p>
        <div className="msg__send">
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
    </div>
  );
}
