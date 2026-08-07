import Image from "next/image";
import type { MaterialRole } from "@/content/types";
import { EvidenceLabel } from "./EvidenceLabel";
import { CitationList } from "./Citation";
import { Species } from "./Species";
import { renderWithSpecies } from "@/lib/species";

/**
 * Hand-drawn field-notebook swatch sketches, illustrative only -- not real
 * micrographs or characterization images. Only materials with a commissioned
 * sketch appear here; others fall back to text-only cards. See
 * ASSET_MANIFEST.md.
 */
const materialImage: Partial<Record<MaterialRole["id"], string>> = {
  lignin: "/images/materials/lignin-nanoparticles.png",
  chitosan: "/images/materials/chitosan-matrix.png",
  "iron-nanoparticles": "/images/materials/iron-nanoparticles.png",
};

export function MaterialRoleCard({ material }: { material: MaterialRole }) {
  const image = materialImage[material.id];

  return (
    <article className="border border-ocean-800/15 bg-paper-100/60 p-5">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-xl text-ocean-950">
          {material.isSpeciesName ? <Species>{material.name}</Species> : material.name}
        </h3>
        <EvidenceLabel status={material.evidenceStatus} />
      </header>

      {image && (
        <div className="mt-3 flex items-center gap-3">
          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-sm border border-ocean-800/15 bg-paper-50">
            <Image src={image} alt="" aria-hidden="true" fill sizes="80px" className="object-cover" />
          </div>
          <p className="font-mono text-[10px] uppercase leading-snug tracking-wide text-muted-ink">
            Illustrative sketch -- not a micrograph or characterization image
          </p>
        </div>
      )}

      <dl className="mt-3 grid gap-3 text-sm">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Intended function</dt>
          <dd className="mt-0.5 leading-relaxed">{material.intendedFunction}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Mechanism</dt>
          <dd className="mt-0.5 leading-relaxed">{material.mechanism}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">How this project uses it</dt>
          <dd className="mt-0.5 leading-relaxed">{renderWithSpecies(material.howProjectUsesIt)}</dd>
        </div>
        {material.characterization && (
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Characterization</dt>
            <dd className="mt-0.5 font-mono text-xs leading-relaxed text-muted-ink">{material.characterization}</dd>
          </div>
        )}
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-signal-coral">Unresolved risk</dt>
          <dd className="mt-0.5 leading-relaxed">{renderWithSpecies(material.unresolvedRisk)}</dd>
        </div>
        {material.literatureBasis.length > 0 && (
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Literature basis</dt>
            <dd className="mt-0.5">
              <CitationList citations={material.literatureBasis} />
            </dd>
          </div>
        )}
      </dl>
    </article>
  );
}
