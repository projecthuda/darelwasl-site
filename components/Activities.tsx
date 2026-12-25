import Link from "next/link";
import type { Activity } from "@/content/types";
import { ArrowIcon } from "./Icons";

/** Licence types and industries as two ruled lists, every line a link to its page. */
export function ActivityIndex({
  items,
  as: H = "h3",
  short = false,
}: {
  items: Activity[];
  as?: "h2" | "h3";
  /** Names only on a phone, where the full list has its own page. */
  short?: boolean;
}) {
  const groups = [
    { title: "By licence type", items: items.filter((a) => a.kind === "licence") },
    { title: "By industry", items: items.filter((a) => a.kind === "industry") },
  ];
  return (
    <div className={`index${short ? " index--short" : ""}`}>
      {groups.map((g) => (
        <div key={g.title}>
          <H>{g.title}</H>
          <ul>
            {g.items.map((a) => (
              <li key={a.slug}>
                <Link href={`/saudi/licences/${a.slug}`}>
                  <span>
                    <strong>{a.name.replace("e-", "e\u2011")}</strong>
                    <small>{a.line}</small>
                  </span>
                  <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
