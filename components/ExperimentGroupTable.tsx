import type { ExperimentalGroup } from "@/content/types";
import { cx } from "@/lib/utils";
import { renderWithSpecies } from "@/lib/species";

export function ExperimentGroupTable({ groups }: { groups: ExperimentalGroup[] }) {
  return (
    <div className="overflow-x-auto border border-ocean-800/15">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="bg-paper-100 px-4 py-2 text-left font-mono text-[11px] uppercase tracking-wide text-muted-ink">
          Table 1. Experimental groups. &ldquo;Proposed&rdquo; rows are suggested additions, not yet adopted by the project.
        </caption>
        <thead className="bg-ocean-950 text-foam-100">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-mono text-xs uppercase tracking-wide">
              Group
            </th>
            <th scope="col" className="px-4 py-2.5 font-mono text-xs uppercase tracking-wide">
              Composition
            </th>
            <th scope="col" className="px-4 py-2.5 font-mono text-xs uppercase tracking-wide">
              Purpose
            </th>
            <th scope="col" className="px-4 py-2.5 font-mono text-xs uppercase tracking-wide">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group, i) => (
            <tr key={group.id} className={cx("border-t border-ocean-800/10", i % 2 === 1 && "bg-paper-100/50")}>
              <th scope="row" className="px-4 py-3 align-top font-medium">
                {renderWithSpecies(group.label)}
              </th>
              <td className="px-4 py-3 align-top text-muted-ink">{renderWithSpecies(group.composition)}</td>
              <td className="px-4 py-3 align-top text-muted-ink">{renderWithSpecies(group.purpose)}</td>
              <td className="px-4 py-3 align-top">
                <span
                  className={cx(
                    "rounded-sm px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide",
                    group.status === "confirmed"
                      ? "border border-marine-600/50 text-marine-600"
                      : "border border-iron-600/50 text-iron-800",
                  )}
                >
                  {group.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
