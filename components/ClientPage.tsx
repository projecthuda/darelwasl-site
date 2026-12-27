import "./client-page.css";
import { asset } from "@/lib/deploy";
import { CheckIcon } from "./Icons";
import { Photo } from "./Photo";

/* What the example of a client's page is made of, for the page visitors can try and the small one on Home. It follows
   the real one in the wasl-crm repository (components/Portal.tsx), with the same words and the same order. */

/** The invented company from the booklet. */
export const COMPANY = "Arun and Dev Pump Repair";

export const STEPS = [
  { name: "First call", about: "We talk about what the company will do, who owns it and which route fits." },
  { name: "Checklist", about: "You get a written list of the papers and steps for your case." },
  { name: "Papers certified", about: "Your papers are certified at home, and we check that nothing is missing." },
  { name: "MISA registration", about: "Your investment is registered with the Ministry of Investment (MISA)." },
  { name: "Commercial registration", about: "The company is formed and gets its commercial registration (CR)." },
  { name: "Activation", about: "National Address, tax, social insurance, the Chamber and the government portals." },
  { name: "Bank account", about: "The bank account and invoicing, so that you can trade and get paid." },
  { name: "Open", about: "The company is open and can trade." },
];

export const Bar = () => (
  <p className="cp__bar">
    <img src={asset("/mark-light.svg")} alt="" width={27} height={24} />
    Wasl Arabia <span>Example</span>
  </p>
);

/** Where the company stands: the first thing a client sees. */
export function Now({
  at,
  title,
  children,
  as: H = "h2",
}: {
  at: number;
  title: string;
  children: React.ReactNode;
  as?: "h2" | "h3";
}) {
  const open = at === STEPS.length - 1;
  return (
    <div className="cp__now">
      <Photo
        name="jeddah-night"
        sizes="(min-width: 1000px) 560px, 92vw"
        className="cp__photo"
        focus="60% 46%"
        decorative
      />
      <div className="cp__stand">
        <p>{COMPANY}</p>
        <H>{title}</H>
        <p>{children}</p>
        <p className="cp__gauge" aria-hidden="true">
          {STEPS.map((s, i) => (
            <i key={s.name} data-is={i < at || open ? "done" : i === at ? "now" : undefined} />
          ))}
        </p>
        <p className="cp__count">
          <span>
            {open ? "All" : `Step ${at + 1} of`} {STEPS.length}
            {open && " steps are done"}
          </span>
          {!open && <span>Next: {STEPS[at + 1].name}</span>}
        </p>
      </div>
    </div>
  );
}

export const Box = ({ sent }: { sent: boolean }) => (
  <span className="cp__box" data-sent={sent || undefined} aria-hidden="true">
    {sent && <CheckIcon />}
  </span>
);

/** The small one on Home: the top of the page and its papers, to look at. */
export function ClientPeek() {
  return (
    <figure className="cp-peek">
      <div className="cp">
        <Bar />
        <Now at={2} title="Papers certified" as="h3">
          Two papers are still missing.
        </Now>
        <div className="cp__sheet">
          <p className="cp__head">
            <strong>Papers we still need</strong> <span>3 of 5 here</span>
          </p>
          <ul className="cp__rows">
            <li>
              <Box sent />
              <p>
                <strong>Bank letter</strong>
                <span>You sent it. We are checking it.</span>
              </p>
            </li>
            <li>
              <Box sent={false} />
              <p>
                <strong>Chart of the owners</strong>
                <span>Take a photo or add a PDF.</span>
              </p>
            </li>
          </ul>
        </div>
      </div>
      <figcaption>Every client gets a page like this. The company on this one is made up.</figcaption>
    </figure>
  );
}
