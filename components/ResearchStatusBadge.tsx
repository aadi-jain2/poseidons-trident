import type { ProjectStatus } from "@/content/types";
import { cx } from "@/lib/utils";

const statusLabel: Record<ProjectStatus, string> = {
  "concept-development": "Concept development",
  "experimental-planning": "Experimental planning",
  "testing-in-progress": "Testing in progress",
  "preliminary-results": "Preliminary results",
  "completed-study": "Completed study",
  "continuing-research": "Continuing research",
};

const statusDescription: Record<ProjectStatus, string> = {
  "concept-development": "Design and literature rationale only.",
  "experimental-planning": "Protocol and controls prepared; experiments not yet reported as complete.",
  "testing-in-progress": "Experiments underway; no final conclusions.",
  "preliminary-results": "Limited data; replication or validation incomplete.",
  "completed-study": "Planned experiments and analysis complete.",
  "continuing-research": "Current work extends an earlier completed phase.",
};

export function ResearchStatusBadge({
  status,
  compact = false,
}: {
  status: ProjectStatus;
  compact?: boolean;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-sm border font-mono uppercase tracking-wide",
        "border-marine-400/50 text-marine-400",
        compact ? "px-2 py-1 text-[10px]" : "px-3 py-1.5 text-xs",
      )}
      title={statusDescription[status]}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-marine-400" />
      {statusLabel[status]}
    </span>
  );
}
