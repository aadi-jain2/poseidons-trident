import type { Metadata } from "next";
import { methodSteps, experimentalGroups } from "@/content/methods";
import { MethodFlow } from "@/components/MethodFlow";
import { ExperimentGroupTable } from "@/components/ExperimentGroupTable";
import { LimitationCallout } from "@/components/LimitationCallout";
import { Species } from "@/components/Species";
import { LastUpdated } from "@/components/LastUpdated";
import { project } from "@/content/project";

export const metadata: Metadata = {
  title: "Methods",
  description: "Workflow, experimental groups, controls, measurements, safety, and statistics.",
  alternates: { canonical: "/methods" },
};

export default function MethodsPage() {
  return (
    <div className="mx-auto max-w-[1020px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">Methods</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">
        Experimental workflow
      </h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Plain-language overview</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed">
          Two nanoparticle populations -- one from lignin, one from chitosan -- are made separately.{" "}
          <Species>Bacillus subtilis</Species> spores are mixed into the chitosan population before it
          finishes forming, so the spores end up embedded in the matrix rather than glued on afterward. The
          lignin and chitosan populations are then combined, iron nanoparticles are attached so the whole
          thing responds to a magnet, and a chemical crosslinker locks the structure together. The finished
          material is planned to be tested against diesel oil in salt water, alongside three comparison
          groups that isolate the carrier&apos;s physical effect from the bacteria&apos;s biological effect.
        </p>
        <details className="mt-6 border border-ocean-800/15 bg-paper-100/40 p-4">
          <summary className="min-h-11 cursor-pointer font-mono text-xs uppercase tracking-wide text-marine-600">
            Show technical protocol
          </summary>
          <div className="mt-4">
            <MethodFlow steps={methodSteps} />
          </div>
        </details>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Experimental groups, variables, and controls</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted-ink">
          The project&apos;s draft confirms four groups. A scientifically informative design would typically
          also include a sterile/killed-cell control and an oil-free instrument blank (shown below as
          &ldquo;proposed&rdquo;) to more cleanly separate passive binding from living-cell activity; these
          have not yet been adopted into the project&apos;s protocol.
        </p>
        <div className="mt-5">
          <ExperimentGroupTable groups={experimentalGroups} />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Conditions and parameters</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted-ink">
          The following have not yet been confirmed in the project draft and are required before the
          protocol can be considered reproducible: biological/technical replicate counts; oil concentration;
          carrier dose; inoculum concentration; temperature, pH, salinity, agitation, and aeration;
          incubation and sampling time points; and the magnetic-separation procedure. See{" "}
          CONTENT_REQUIRED.md.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Analytical measurements</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed">
          Characterization: SEM (morphology), FTIR (functional-group analysis), VSM (magnetic behavior),
          zeta potential (electrostatic-assembly confirmation), swellability analysis (network response).
          Oil removal: UV-Vis spectroscopy against a calibration curve for diesel in simulated seawater.
        </p>
        <LimitationCallout>
          UV-Vis absorbance alone can estimate residual oil after calibration, but cannot by itself
          distinguish adsorption, emulsification, settling, scattering, or biodegradation. Stronger evidence
          for biodegradation specifically would require additional lines of evidence not yet in the
          protocol (e.g. sterile controls, oxygen consumption/CO2 production, or metabolite formation).
        </LimitationCallout>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Statistical analysis</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted-ink">
          [PLACEHOLDER: no statistical analysis plan is documented in the project draft. Confirm the
          intended test(s), significance threshold, and how replicate variability will be reported before
          publication.]
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Biosafety and waste handling</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted-ink">
          [PLACEHOLDER: confirm biosafety approval status and waste-handling procedure. This site does not
          publish protocol details that have not been confirmed as safe to share publicly.]
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Reproducibility information</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted-ink">
          Once confirmed, exact reagent sources, equipment models, and calibration procedures will be
          documented here so the protocol can be independently reproduced.
        </p>
      </section>
    </div>
  );
}
