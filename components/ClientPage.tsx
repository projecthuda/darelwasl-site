import "./client-page.css";
import { asset } from "@/lib/deploy";
import { CheckIcon } from "./Icons";
import { Photo } from "./Photo";

const Box = ({ sent = false }) => (
  <span className="cp__box" data-sent={sent || undefined} aria-hidden="true">
    {sent && <CheckIcon />}
  </span>
);

/**
 * A picture of a client's page. It follows the real one in the wasl-crm repository (components/Portal.tsx), with the
 * same words and the same order. The company is the invented one from the booklet.
 */
export function ClientPage() {
  return (
    <figure className="cp-peek">
      <figcaption>
        <strong>You can always see where your company stands.</strong> Every client gets a page like this one. The
        company on it is made up.
      </figcaption>
      <div className="cp">
        <p className="cp__bar">
          <img src={asset("/mark-light.svg")} alt="" width={27} height={24} />
          Wasl Arabia <span>Example</span>
        </p>
        <div className="cp__now">
          <Photo
            name="jeddah-night"
            sizes="(min-width: 1000px) 560px, 92vw"
            className="cp__photo"
            focus="60% 46%"
            decorative
          />
          <div className="cp__stand">
            <p>Arun and Dev Pump Repair</p>
            <h3>Papers certified</h3>
            <p>Two papers are still missing.</p>
            <p className="cp__gauge" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <i key={i} data-is={i < 2 ? "done" : i === 2 ? "now" : undefined} />
              ))}
            </p>
            <p className="cp__count">
              <span>Step 3 of 8</span>
              <span>Next: MISA registration</span>
            </p>
          </div>
        </div>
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
              <Box />
              <p>
                <strong>Chart of the owners</strong>
                <span>Take a photo or add a PDF.</span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </figure>
  );
}
