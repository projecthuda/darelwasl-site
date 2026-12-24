/**
 * The visitor's first message, shared between the form that writes it and the
 * example conversation that quotes it back. It lives in memory only: nothing is stored or sent.
 */
import { useSyncExternalStore } from "react";

export const WHO = [
  { id: "investor", text: "I’m a foreign investor" },
  { id: "company", text: "we’re a foreign company" },
  { id: "entrepreneur", text: "I’m an entrepreneur" },
  { id: "gcc", text: "I’m a GCC national" },
  { id: "unsure", text: "I don’t know my route" },
] as const;

export const STAGE = [
  "Ready to start now.",
  "Planning for later.",
  "Registered, need activation.",
  "Operating, need PRO/GRO help.",
] as const;

export type WhoId = (typeof WHO)[number]["id"];
export type Draft = { who: WhoId; kind: string; stage: (typeof STAGE)[number] | "" };

const initial: Draft = { who: "investor", kind: "", stage: "" };
let draft = initial;
const listeners = new Set<() => void>();

export function setDraft(next: Partial<Draft>) {
  draft = { ...draft, ...next };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useDraft = () =>
  useSyncExternalStore(
    subscribe,
    () => draft,
    () => initial,
  );

export function sentence({ who, kind, stage }: Draft) {
  const whoText = WHO.find((w) => w.id === who)!.text;
  const k = kind.trim().replace(/\s+/g, " ");
  return `Hello, ${whoText} and want to set up ${k ? `a ${k} business` : "a business"} in Saudi Arabia.${stage && ` ${stage}`}`;
}
