import type { MethodStep } from "@/content/types";
import { EvidenceLabel } from "./EvidenceLabel";
import { renderWithSpecies } from "@/lib/species";

const phaseLabel: Record<MethodStep["phase"], string> = {
  synthesis: "Synthesis",
  immobilization: "Immobilization",
  characterization: "Characterization",
  treatment: "Treatment",
  analysis: "Analysis",
};

export function MethodFlow({ steps }: { steps: MethodStep[] }) {
  return (
    <ol className="relative border-l border-ocean-800/20 pl-6">
      {steps
        .slice()
        .sort((a, b) => a.order - b.order)
        .map((step) => (
          <li key={step.id} className="mb-8 last:mb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-marine-600 bg-paper-50"
            />
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-xs text-muted-ink">{String(step.order).padStart(2, "0")}</span>
              <span className="font-mono text-[10px] uppercase tracking-wide text-lignin-700">
                {phaseLabel[step.phase]}
              </span>
              <EvidenceLabel status={step.evidenceStatus} />
            </div>
            <h3 className="mt-1 font-serif text-lg text-ocean-950">{step.title}</h3>
            <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-ink">{renderWithSpecies(step.description)}</p>
            {step.parameters && step.parameters.length > 0 && (
              <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                {step.parameters.map((p) => (
                  <div key={p.label} className="flex gap-1.5 text-xs">
                    <dt className="font-mono uppercase tracking-wide text-muted-ink">{p.label}:</dt>
                    <dd className="font-mono text-ink">{p.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
    </ol>
  );
}
