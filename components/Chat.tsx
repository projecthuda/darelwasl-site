import { asset } from "@/lib/deploy";
import { FileIcon } from "./Icons";

/** A short example of how it goes on WhatsApp: a question, the answer, the checklist. */
export function Chat() {
  return (
    <figure className="chat">
      <p className="chat__head">
        <img src={asset("/mark-light.svg")} alt="" width={30} height={27} />
        <span>
          <strong>Wasl Arabia</strong>
          Your adviser
        </span>
      </p>
      <div className="chat__msgs">
        <div className="bubble bubble--out">
          <p>Hello, we’re a foreign company and want to open a trading business in Jeddah.</p>
        </div>
        <div className="bubble bubble--in">
          <p>
            Trading has extra conditions for foreign owners, so I check yours first. When suits you for a 15 to 30
            minute call?
          </p>
        </div>
        <div className="bubble bubble--in bubble--plain">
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
          <p>Here is what we need from you, and what we file for you.</p>
        </div>
      </div>
      <figcaption>An example conversation. Yours depends on your activity and ownership.</figcaption>
    </figure>
  );
}
