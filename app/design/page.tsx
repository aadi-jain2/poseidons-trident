import type { Metadata } from "next";
import { materials } from "@/content/materials";
import { pathwaySummaries } from "@/content/mechanisms";
import { MaterialRoleCard } from "@/components/MaterialRoleCard";
import { CitationList } from "@/components/Citation";
import { LimitationCallout } from "@/components/LimitationCallout";
import { Species } from "@/components/Species";
import { LastUpdated } from "@/components/LastUpdated";
import { OilWaterDivider } from "@/components/OilWaterDivider";
import { project } from "@/content/project";

export const metadata: Metadata = {
  title: "Design",
  description: "Materials, system architecture, mechanisms, risks, and alternative designs considered.",
  alternates: { canonical: "/design" },
};

export default function DesignPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">Design</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">
        Materials, architecture, and mechanisms
      </h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Design requirements</h2>
        <ul className="mt-3 max-w-[70ch] list-disc space-y-1.5 pl-5 leading-relaxed">
          <li>Capture oil at the water interface faster than it disperses.</li>
          <li>Keep immobilized microorganisms viable through synthesis and crosslinking.</li>
          <li>Allow the loaded carrier to be removed from water without added chemical dispersants.</li>
          <li>Use bio-derived components where feasible (lignin, chitosan).</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Material-selection matrix</h2>
        <div className="mt-4 grid gap-4">
          {materials.map((m) => (
            <MaterialRoleCard key={m.id} material={m} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">System architecture</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed">
          Lignin and chitosan nanoparticles are synthesized separately, then electrostatically co-assembled.{" "}
          <Species>Bacillus subtilis</Species> spores are introduced into the chitosan solution before
          particle formation so that immobilization happens in-matrix during synthesis, rather than by
          soaking a finished carrier afterward. Iron nanoparticles are attached to the assembled composite,
          and glutaraldehyde crosslinking stabilizes the final structure.
        </p>
      </section>

      <OilWaterDivider className="mt-10" />

      <section className="mt-6 grid gap-6 sm:grid-cols-3">
        <div className="border-t-2 border-lignin-500 pt-3">
          <h3 className="font-serif text-lg text-ocean-950">{pathwaySummaries.adsorption.title}</h3>
          <p className="mt-2 text-sm leading-relaxed">{pathwaySummaries.adsorption.summary}</p>
        </div>
        <div className="border-t-2 border-marine-600 pt-3">
          <h3 className="font-serif text-lg text-ocean-950">{pathwaySummaries.biodegradation.title}</h3>
          <p className="mt-2 text-sm leading-relaxed">{pathwaySummaries.biodegradation.summary}</p>
        </div>
        <div className="border-t-2 border-iron-600 pt-3">
          <h3 className="font-serif text-lg text-ocean-950">{pathwaySummaries["magnetic-recovery"].title}</h3>
          <p className="mt-2 text-sm leading-relaxed">{pathwaySummaries["magnetic-recovery"].summary}</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Immobilization architecture</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed">
          <Species>B. subtilis</Species> spores (micrometre-scale biological units) are localized on and
          within the larger lignin-chitosan-iron carrier -- a hierarchical bead/gel-type architecture --
          rather than inside any individual approximately 20-80 nm nanoparticle, which would not be
          physically consistent with the relative size of a bacterial spore and a nanoparticle. The
          project&apos;s exact carrier dimensions and internal architecture have not yet been characterized
          by microscopy.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Compatibility risks</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <LimitationCallout>
            Chitosan can have antimicrobial behavior depending on molecular weight, degree of deacetylation,
            pH, concentration, and formulation. Compatibility with this project&apos;s strain has not been
            experimentally verified.
          </LimitationCallout>
          <LimitationCallout>
            Iron oxide materials and residual glutaraldehyde may inhibit spore germination or cell growth --
            not yet tested for this formulation.
          </LimitationCallout>
          <LimitationCallout>
            Larger or more highly cross-linked carriers may restrict oxygen, nutrient, and hydrocarbon
            diffusion <CitationList citations={[{ refId: "partovinia-2023-mass-transfer" }]} />.
          </LimitationCallout>
          <LimitationCallout>
            Adsorption may reduce bioavailability if hydrocarbons become too strongly bound to the carrier
            for the immobilized organisms to access.
          </LimitationCallout>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Alternative designs considered</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted-ink">
          [PLACEHOLDER: the project draft does not document which alternative carrier architectures,
          crosslinkers, or immobilization methods were considered and rejected before arriving at the
          current design. Confirm with the student researchers and record the reasoning here -- this is
          valuable evidence of design decision-making for both judges and admissions readers.]
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Current prototype / formulation status</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed">
          As of this website&apos;s build, the formulation is described at the design/protocol stage.
          Synthesis and characterization (SEM, FTIR, VSM, zeta potential, swellability) are planned but not
          yet reported as complete.
        </p>
      </section>
    </div>
  );
}
