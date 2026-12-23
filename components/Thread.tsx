"use client";

import type { Step } from "@/content/types";
import { asset } from "@/lib/deploy";
import { sentence, useDraft, type Draft } from "@/lib/message";
import { CheckIcon, FileIcon } from "./Icons";

/** The adviser's first answer follows what the visitor picked in the form above. */
function firstReply({ who, stage }: Draft) {
  if (stage.startsWith("Licensed"))
    return "You already have your registration, so we start at activation: National Address, ZATCA and the portals, in the right order.";
  if (stage.startsWith("Operating"))
    return "We can take over the renewals and the government portals. I’ll ask which ones you use and what is due next.";
  switch (who) {
    case "investor":
    case "company":
      return "A foreign-owned business takes the foreign investor route: investment registration with MISA first, then your commercial registration. Some activities have extra conditions, so I check yours on the first call.";
    case "entrepreneur":
      return "Founders may use the entrepreneur route. It asks for your business model and supporting documents before registration, so I check the fit on the first call.";
    case "gcc":
      return "As a GCC national you skip the foreign investment steps and go straight to commercial registration. I confirm what your activity needs on the first call.";
    case "unsure":
      return "No problem. Your route depends on who owns the company and what it will do, so I start with those two questions.";
  }
}

const In = ({ children, plain }: { children: React.ReactNode; plain?: boolean }) => (
  <div className={plain ? "bubble bubble--in bubble--plain" : "bubble bubble--in"}>{children}</div>
);
const Out = ({ children }: { children: React.ReactNode }) => <div className="bubble bubble--out">{children}</div>;

const FileRow = ({ name }: { name: string }) => (
  <span className="file">
    <FileIcon />
    {name}
  </span>
);

/**
 * One example conversation from the first message to an open company, cut into
 * the four steps of an engagement. It opens with the visitor's own sentence.
 */
export function Thread({ steps }: { steps: Step[] }) {
  const draft = useDraft();
  const parts = [
    <>
      <Out>
        <p>{sentence(draft)}</p>
      </Out>
      <In>
        <p>Hello, and thank you for your message.</p>
        <p>{firstReply(draft)}</p>
      </In>
      <In>
        <p>When suits you for a 15 to 30 minute call?</p>
      </In>
    </>,
    <>
      <In plain>
        <span className="doc">
          <img
            src={asset("/img/checklist-page.webp")}
            alt="The first page of a printed company setup checklist"
            width={760}
            height={560}
            loading="lazy"
            decoding="async"
          />
          <span className="doc__name">
            <FileIcon />
            Your company setup checklist
          </span>
        </span>
        <p>
          Here is your checklist: what we need from you, and what we file for you. Please read it before you spend
          anything.
        </p>
      </In>
      <Out>
        <p>That’s clear, thank you.</p>
      </Out>
    </>,
    <>
      <Out>
        <FileRow name="Certificate of incorporation" />
        <FileRow name="Passport copies" />
      </Out>
      <In>
        <p>Received. If anything is missing I tell you before we file, not after.</p>
      </In>
      <In>
        <p>Your commercial registration is issued. Activation is next.</p>
      </In>
    </>,
    <>
      <In>
        <ul className="ticks">
          {["National Address", "ZATCA", "GOSI", "Government portals"].map((x) => (
            <li key={x}>
              <CheckIcon />
              {x}
            </li>
          ))}
        </ul>
        <p>All confirmed. You’re ready to trade.</p>
      </In>
      <Out>
        <p>Can you look after the renewals too?</p>
      </Out>
      <In>
        <p>Yes. I put every deadline in one calendar and remind you before each is due.</p>
      </In>
    </>,
  ];

  return (
    <ol className="thread">
      {steps.map((s, i) => (
        <li key={s.title} className="thread__row">
          <div className="thread__step">
            <h3>{s.title}</h3>
            <p>{s.detail}</p>
          </div>
          <div className="thread__chat">
            {i === 0 && (
              <p className="thread__head">
                <img src={asset("/mark-light.svg")} alt="" width={30} height={27} />
                <span>
                  <strong>Dar El Wasl</strong>
                  Your adviser
                </span>
              </p>
            )}
            <div className="thread__msgs">{parts[i]}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}
