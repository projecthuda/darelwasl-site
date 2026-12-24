import type { IncludedGroup } from "@/content/types";
import { PlanEstimate } from "./Estimate";
import { CheckIcon } from "./Icons";

/** What each way of working with us includes, line by line. */
export function IncludedTable({
  plans,
  groups,
}: {
  plans: readonly { name: string; short: string; what: string; help: readonly string[] }[];
  groups: IncludedGroup[];
}) {
  return (
    <div className="cmp-wrap">
      <table className="cmp cmp--plans">
        <caption className="visually-hidden">What each service includes</caption>
        <thead>
          <tr>
            <th className="cmp__corner" scope="col">
              What we do
            </th>
            {plans.map((p) => (
              <th key={p.name} scope="col">
                <span className="cmp__route wide">{p.name}</span>
                <span className="cmp__route narrow" aria-hidden="true">
                  {p.short}
                </span>
                <span className="cmp__who">{p.what}</span>
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.title}>
            <tr className="cmp__group">
              <th scope="rowgroup" colSpan={plans.length + 1}>
                {g.title}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.text}>
                <th scope="row">
                  <span className="cmp__step">{r.text}</span>
                  {r.note && <span className="cmp__sum">{r.note}</span>}
                </th>
                {plans.map((p, i) =>
                  i >= g.from ? (
                    <td key={p.name} className="cmp__yes">
                      <CheckIcon />
                      <span className="visually-hidden">Included</span>
                    </td>
                  ) : (
                    <td key={p.name} className="cmp__no">
                      <span aria-hidden="true">–</span>
                      <span className="visually-hidden">Not included</span>
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        ))}
        <tfoot>
          <tr>
            <th scope="row">
              <span className="cmp__step">What it costs for your case</span>
            </th>
            {plans.map((p) => (
              <td key={p.name}>
                <PlanEstimate help={p.help} name={p.name} />
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
