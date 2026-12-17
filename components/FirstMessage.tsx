"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { SetupRoute, Station } from "@/content/types";
import { business } from "@/content/site";
import { sharedStations } from "@/lib/geometry";
import { routeName } from "@/lib/names";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, ChevronIcon } from "./Icons";

const WHO = [
  { id: "investor", text: "I’m a foreign investor", route: "foreign-investors" },
  { id: "company", text: "we’re a foreign company", route: "foreign-investors" },
  { id: "entrepreneur", text: "I’m an entrepreneur", route: "entrepreneur" },
  { id: "gcc", text: "I’m a GCC national", route: "gcc" },
  { id: "unsure", text: "I don’t know my route", route: null },
] as const;

const STAGE = [
  "Just exploring for now.",
  "Ready to start.",
  "Licensed, need activation.",
  "Operating, need PRO/GRO help.",
] as const;

type WhoId = (typeof WHO)[number]["id"];

/** The stops every route shares, with the route's own stops folded into one gap. */
const TRUNK = ["first-call", "checklist", "gap", "cr", "activation", "bank", "open"] as const;

/**
 * The visitor's first WhatsApp message, written as a sentence with blanks.
 * What they see is exactly what WhatsApp opens with. Without JavaScript the
 * form still opens WhatsApp, carrying the business description.
 */
export function FirstMessage({
  routes,
  stations,
  size = "hero",
}: {
  routes: SetupRoute[];
  stations: Record<string, Station>;
  size?: "hero" | "compact";
}) {
  const id = useId();
  const [who, setWho] = useState<WhoId>("investor");
  const [kind, setKind] = useState("");
  const [stage, setStage] = useState<string>(STAGE[0]);
  const [draws, setDraws] = useState(0);

  const whoItem = WHO.find((w) => w.id === who)!;
  const route = routes.find((r) => r.slug === whoItem.route);
  const line = route?.color ?? "none";
  const kindText = kind.trim().replace(/\s+/g, " ");

  const sentence = `Hello, ${whoItem.text} and want to set up ${
    kindText ? `a ${kindText} business` : "a business"
  } in Saudi Arabia. ${stage}`;

  function onWho(next: WhoId) {
    const before = WHO.find((w) => w.id === who)!.route;
    setWho(next);
    if (WHO.find((w) => w.id === next)!.route !== before) setDraws((n) => n + 1);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.open(whatsappLink(sentence), "_blank", "noopener");
  }

  const stops = route ? route.stations : TRUNK;

  return (
    <>
      <div className="wrap">
      <form
        className={`msg msg--${size}`}
        data-line={line}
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
            <select value={who} onChange={(e) => onWho(e.target.value as WhoId)}>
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

      <div className="route-band" data-line={line}>
        <div className="wrap">
          <div className="route-band__head">
            <p aria-live="polite">
              {route ? (
                <>
                  <strong>The {routeName(route)} route.</strong> {route.stations.length} stops from first call to
                  open for business.
                </>
              ) : (
                <>
                  <strong>Every route starts the same way.</strong> We confirm yours on the first call.
                </>
              )}
            </p>
            {route ? (
              <Link href={`/saudi/${route.slug}`}>The {routeName(route)} route in full</Link>
            ) : (
              <Link href="/saudi">Compare the three routes</Link>
            )}
          </div>
          <ol
            key={`${route?.slug ?? "trunk"}-${draws}`}
            className="rline"
            data-draw={draws > 0 || undefined}
            aria-label={route ? `Stops on the ${routeName(route)} route` : "Stops every route shares"}
            style={{ "--n": stops.length } as React.CSSProperties}
          >
            {stops.map((sid, i) => {
              const gap = sid === "gap";
              const shared = (sharedStations as readonly string[]).includes(sid);
              return (
                <li
                  key={sid}
                  data-kind={gap ? "gap" : shared ? "ix" : "stn"}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <span className="rline__mark" aria-hidden="true" />
                  <span className="rline__name">{gap ? "Your route's\nown stops" : stations[sid].name}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </>
  );
}
