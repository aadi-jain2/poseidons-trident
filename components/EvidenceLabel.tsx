import type { EvidenceStatus } from "@/content/types";
import { cx } from "@/lib/utils";

const marker: Record<EvidenceStatus, string> = {
  literature: "L",
  project: "P",
  proposed: "H",
  unverified: "U",
};

const label: Record<EvidenceStatus, string> = {
  literature: "Literature evidence",
  project: "Project evidence",
  proposed: "Hypothesis / proposed",
  unverified: "Unverified",
};

const colorClass: Record<EvidenceStatus, string> = {
  literature: "border-marine-600 text-marine-600",
  project: "border-lignin-500 text-lignin-700",
  proposed: "border-iron-600 text-iron-800",
  unverified: "border-signal-coral text-signal-coral",
};

/**
 * Shows the L / P / H / U evidence marker described in
 * website-handoff/03_VISUAL_DESIGN_SYSTEM.md §6. Uses shape (a bordered
 * badge with a letter) and text together, never color alone.
 */
export function EvidenceLabel({ status, className }: { status: EvidenceStatus; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-sm border px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none",
        colorClass[status],
        className,
      )}
    >
      <span aria-hidden="true">{marker[status]}</span>
      <span className="font-sans font-medium normal-case tracking-normal">{label[status]}</span>
    </span>
  );
}
