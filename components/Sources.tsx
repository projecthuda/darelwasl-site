import type { GuideSource } from "@/content/types";
import { formatDate } from "@/lib/date";

/** Where the rules on a page come from: one line with the count and the date, which opens the list. */
export function SourceList({ reviewed, sources }: { reviewed: string; sources: GuideSource[] }) {
  return (
    <div className="source-box" id="sources">
      <details>
        <summary>
          <span>
            {sources.length} sources, checked on <time dateTime={reviewed}>{formatDate(reviewed)}</time>
          </span>
        </summary>
        <ol className="sources">
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener">
                {s.title}
              </a>
              <span>{s.publisher}</span>
            </li>
          ))}
        </ol>
      </details>
      <p className="small-note">
        Rules change, so we check yours again before you file anything. General information, not legal advice.
      </p>
    </div>
  );
}
