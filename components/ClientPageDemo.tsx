"use client";

import { useEffect, useRef, useState } from "react";
import { Bar, Box, Now, STEPS } from "./ClientPage";
import { CheckIcon, FileIcon, PlusIcon } from "./Icons";

type State = "missing" | "checking" | "here";
const PAPERS = [
  { id: "chart", name: "Chart of the owners, up to real people", file: "Owners chart.pdf" },
  { id: "money", name: "Proof of where the money comes from", file: "Bank letter.pdf" },
] as const;
type Id = (typeof PAPERS)[number]["id"];
const CAME = [
  { name: "Company registration from home, certified", day: "2 Feb" },
  { name: "Financial statements for last year, certified", day: "2 Feb" },
  { name: "Passport copies of the owners", day: "3 Feb" },
];
const DOCUMENTS = [
  { name: "MISA registration", day: ["18", "Feb"] },
  { name: "Commercial registration", day: ["26", "Feb"] },
] as const;
const DATES = [
  { day: ["4", "Feb"], name: "Renew the manager’s iqama" },
  { day: ["18", "Feb"], name: "Update the MISA registration" },
  { day: ["26", "Feb"], name: "Confirm the commercial registration" },
  { day: ["30", "Apr"], name: "Tax return, with the payment" },
] as const;

/**
 * A client's page to try out. Nothing is uploaded or sent: tapping Add puts a made-up file on the page, a moment later
 * it counts as checked, and once both papers are there the company moves on.
 */
export function ClientPageDemo() {
  const [papers, setPapers] = useState<Record<Id, State>>({ chart: "missing", money: "missing" });
  /** 0: papers. 1: the ministry has approved. 2: the company is open. */
  const [ahead, setAhead] = useState(0);
  const [looking, setLooking] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const says = useRef<HTMLParagraphElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const missing = PAPERS.filter((p) => papers[p.id] !== "here");
  const here = PAPERS.filter((p) => papers[p.id] === "here");
  const checking = missing.some((p) => papers[p.id] === "checking");
  const all = missing.length === 0;
  const at = ahead === 2 ? 7 : ahead === 1 ? 4 : all ? 3 : 2;

  // The news stands at the top of the page, so go there when it changes, and leave the reader alone if it is in view.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const head = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
    const y = top.current!.getBoundingClientRect().top;
    if (y < head || y > innerHeight * 0.6) top.current!.scrollIntoView({ block: "start" });
  }, [at]);

  /** The button that was pressed goes away, so the keyboard waits at the line that says what happened. */
  const wait = () => says.current?.focus({ preventScroll: true });

  const add = (id: Id) => {
    wait();
    setPapers((p) => ({ ...p, [id]: "checking" }));
    timers.current.push(
      window.setTimeout(() => setPapers((p) => (p[id] === "checking" ? { ...p, [id]: "here" } : p)), 2200),
    );
  };
  const again = () => {
    wait();
    timers.current.forEach(clearTimeout);
    setPapers({ chart: "missing", money: "missing" });
    setAhead(0);
  };

  const hint =
    ahead === 2
      ? "Open for business. The page stays yours, and now it shows what has to be renewed."
      : ahead === 1
        ? "The ministry has approved. Open the certificate under “Your documents”."
        : all
          ? "Both papers are fine, and the company moved on by itself."
          : checking
            ? "With real papers our team looks at each one first. Here it takes two seconds."
            : here.length
              ? "One is here. Now add the other one."
              : "Try it: tap Add next to a paper. A made-up file goes in, nothing leaves your phone.";

  return (
    <div className="cp-demo" ref={top}>
      <div className="cp-demo__hint">
        <p ref={says} tabIndex={-1} aria-live="polite">
          {hint}
        </p>
        {ahead === 2 ? (
          <button type="button" className="btn btn--line btn--sm" onClick={again}>
            Start again
          </button>
        ) : (
          (all || ahead === 1) && (
            <button
              type="button"
              className="btn btn--blue btn--sm"
              onClick={() => {
                if (ahead) wait();
                setAhead(ahead + 1);
              }}
            >
              {ahead ? "Skip to opening day" : "Skip ahead"}
            </button>
          )
        )}
      </div>
      <div className="cp">
        <Bar />
        <Now at={at} title={at === 7 ? "Your company is open" : STEPS[at].name}>
          {at === 7 ? (
            <>
              Comes up next: <strong>renew the manager’s iqama</strong>, on 4 February.
            </>
          ) : (
            STEPS[at].about
          )}
        </Now>
        <div className="cp__body">
          <section className="cp__news" aria-label="A message from your adviser">
            <p>
              {ahead === 2
                ? "Good morning Arun, everything is done. You can trade from today. We keep the dates below for you and write to you before each one."
                : ahead === 1
                  ? "Good morning Arun, the ministry has registered your investment. We form the company next. The certificate is on this page."
                  : all
                    ? "Thank you Arun, both papers are fine. We are filing your registration with the ministry today."
                    : "Good morning Arun, two papers are still missing. Once they are here, we can file with the ministry."}
            </p>
            <small>From your adviser</small>
          </section>

          <div className="cp__col">
            {ahead < 2 && (
              <section>
                <div className="cp__head">
                  <h3>{all ? "All your papers are here" : "Papers we still need"}</h3>
                  <span>
                    {CAME.length + here.length} of {CAME.length + PAPERS.length} here
                  </span>
                </div>
                <div className="cp__sheet">
                  {!all && (
                    <ul className="cp__rows">
                      {missing.map((p) => (
                        <li key={p.id}>
                          <Box sent={papers[p.id] === "checking"} />
                          <p>
                            <strong>{p.name}</strong>
                            {papers[p.id] === "checking" && (
                              <>
                                <span>You sent it. We are checking it.</span>
                                <span className="cp__file">
                                  <FileIcon />
                                  {p.file}
                                </span>
                              </>
                            )}
                          </p>
                          {papers[p.id] === "missing" && (
                            <button type="button" className="cp__btn" onClick={() => add(p.id)}>
                              <PlusIcon />
                              Add<span className="visually-hidden">: {p.name}</span>
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="cp__came">
                    {[...here.map((p) => ({ name: p.name, day: "Today" })), ...CAME].map((p) => (
                      <li key={p.name}>
                        <CheckIcon />
                        {p.name} <span>{p.day}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
            {ahead > 0 && (
              <section>
                <div className="cp__head">
                  <h3>Your documents</h3>
                  <span>{ahead}</span>
                </div>
                <div className="cp__sheet">
                  <ul className="cp__rows">
                    {DOCUMENTS.slice(0, ahead)
                      .reverse()
                      .map((d) => (
                        <li key={d.name}>
                          <Day of={d.day} />
                          <p>
                            <strong>{d.name}</strong>
                            <span>PDF</span>
                          </p>
                          <button
                            type="button"
                            className="cp__btn"
                            onClick={() => {
                              setLooking(d.name);
                              dialog.current?.showModal();
                            }}
                          >
                            Open<span className="visually-hidden">: {d.name}</span>
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              </section>
            )}
          </div>

          <div className="cp__col">
            {ahead < 2 ? (
              <section>
                <div className="cp__head">
                  <h3>All the steps</h3>
                </div>
                <ol className="cp__sheet cp__way">
                  {STEPS.map((s, i) => (
                    <li
                      key={s.name}
                      data-is={i < at ? "done" : i === at ? "now" : undefined}
                      aria-current={i === at ? "step" : undefined}
                    >
                      <span aria-hidden="true">{i < at ? <CheckIcon /> : i + 1}</span>
                      <p>
                        <strong>{s.name}</strong>
                        {i < at && <span className="visually-hidden"> (done)</span>}
                        {i === at && <span>This is where we are.</span>}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : (
              <section>
                <div className="cp__head">
                  <h3>What comes up</h3>
                </div>
                <ul className="cp__sheet cp__rows">
                  {DATES.map((d) => (
                    <li key={d.name}>
                      <Day of={d.day} />
                      <p>
                        <strong>{d.name}</strong>
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="cp-dialog"
        aria-labelledby="cp-doc"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div>
          <h3 id="cp-doc">{looking}</h3>
          <p>On your own page the PDF opens here. You can save it, print it or send it to your bank.</p>
          <p>This is an example, so there is no document behind it.</p>
          <form method="dialog">
            <button className="btn btn--blue">Close</button>
          </form>
        </div>
      </dialog>
    </div>
  );
}

const Day = ({ of: [d, month] }: { of: readonly [string, string] }) => (
  <span className="cp__day">
    <b>{d}</b> {month}
  </span>
);
