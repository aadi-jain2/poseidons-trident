import Image from "next/image";
import type { PathwayId } from "@/content/types";
import { mechanismSteps } from "@/content/mechanisms";
import { EvidenceLabel } from "./EvidenceLabel";
import { CitationList } from "./Citation";
import { Species } from "./Species";
import { cx } from "@/lib/utils";

const pathwayAccent: Record<PathwayId | "shared", string> = {
  adsorption: "border-lignin-500",
  biodegradation: "border-marine-600",
  "magnetic-recovery": "border-iron-600",
  shared: "border-ocean-800/30",
};

/**
 * Hand-drawn field-notebook sketches, one per stage, commissioned as
 * illustrative sketches for this site (not real project photography or
 * measured structure -- see ASSET_MANIFEST.md). Each keeps the hierarchical
 * carrier grammar: organisms are drawn on/within a larger bead/gel matrix,
 * never inside an individual nanoparticle.
 */
const stepImage: Record<string, string> = {
  contact: "/images/mechanism/01-contact.png",
  adsorption: "/images/mechanism/02-adsorption.png",
  "interfacial-localization": "/images/mechanism/03-interfacial-localization.png",
  "microbial-metabolism": "/images/mechanism/04-microbial-metabolism.png",
  "magnetic-separation": "/images/mechanism/05-magnetic-separation.png",
  "analysis-reuse": "/images/mechanism/06-analysis-reuse.png",
};

/**
 * The signature hero mechanism diagram. Static by default (an <ol> of
 * <details>/<summary> disclosures -- a native, JS-free, keyboard-operable
 * interactive pattern), recomposes to a single column on narrow viewports
 * via the grid, and respects prefers-reduced-motion (no motion is used here
 * at all; any future motion enhancement must be gated by that media query
 * per website-handoff/03_VISUAL_DESIGN_SYSTEM.md §10).
 *
 * The hierarchical-carrier stage explicitly draws organisms as
 * micrometre-scale rods localized on/within a larger matrix -- never inside
 * an individual nanoparticle -- per the scientific-integrity guardrails.
 * Each sketch is decorative (aria-hidden) since the adjacent <summary> and
 * expanded text already carry the full accessible content, per
 * ASSET_MANIFEST.md.
 */
export function MechanismDiagram() {
  const steps = mechanismSteps.slice().sort((a, b) => a.order - b.order);

  return (
    <figure className="w-full">
      <p className="mb-4 max-w-[70ch] text-sm leading-relaxed text-muted-ink">
        Conceptual mechanism diagram. Illustrative sketches -- they do not reproduce measured project
        structure or real project photography. Expand each stage for its evidence status and citations.
      </p>

      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.id} className="min-w-0">
            <details className={cx("group flex h-full min-w-0 flex-col border-t-4 bg-white/60 p-4", pathwayAccent[step.pathway])}>
              <summary className="flex min-h-11 cursor-pointer flex-col gap-2 font-serif text-base text-ocean-950 marker:content-none">
                <span className="flex items-center gap-3">
                  <span className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-sm border border-ocean-800/15 bg-paper-50">
                    <Image
                      src={stepImage[step.id]}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wide text-muted-ink">
                    Stage {i + 1}
                  </span>
                </span>
                <span className="leading-snug">{step.title}</span>
              </summary>
              <div className="mt-3 border-t border-ocean-800/10 pt-3">
                <div className="relative mb-3 aspect-square w-full max-w-[220px] overflow-hidden rounded-sm border border-ocean-800/15 bg-paper-50">
                  <Image
                    src={stepImage[step.id]}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wide text-muted-ink">
                  Illustrative sketch -- not project photography
                </p>
                <div className="mb-2">
                  <EvidenceLabel status={step.evidenceStatus} />
                </div>
                <p className="text-sm leading-relaxed text-ink">
                  {step.description.includes("Bacillus subtilis") ? (
                    <>
                      {step.description.split("Bacillus subtilis")[0]}
                      <Species>Bacillus subtilis</Species>
                      {step.description.split("Bacillus subtilis")[1]}
                    </>
                  ) : (
                    step.description
                  )}
                </p>
                {step.citations && step.citations.length > 0 && (
                  <div className="mt-2">
                    <CitationList citations={step.citations} />
                  </div>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>

      <figcaption className="mt-3 max-w-[70ch] text-xs text-muted-ink">
        Diagram grammar: teal = water, amber = oil/lignin, pale matrix = chitosan, graphite = iron/magnetic
        recovery, teal reaction path = biodegradation. Microorganisms are drawn at hierarchical, micrometre
        scale localized on/within the carrier matrix -- not inside individual nanoparticles. Sketches are
        AI-generated illustrations commissioned for this site; see ASSET_MANIFEST.md.
      </figcaption>
    </figure>
  );
}
