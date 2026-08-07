import Link from "next/link";
import type { Metadata } from "next";
import { project, homepageOverviewClaims } from "@/content/project";
import { experimentalGroups } from "@/content/methods";
import { resultDatasets } from "@/content/results";
import { ResearchStatusBadge } from "@/components/ResearchStatusBadge";
import { EvidenceLabel } from "@/components/EvidenceLabel";
import { MechanismDiagram } from "@/components/MechanismDiagram";
import { LimitationCallout } from "@/components/LimitationCallout";
import { Species } from "@/components/Species";
import { ExperimentGroupTable } from "@/components/ExperimentGroupTable";
import { OilWaterDivider } from "@/components/OilWaterDivider";
import { renderWithSpecies } from "@/lib/species";

export const metadata: Metadata = {
  title: "Overview",
  description: project.oneLineDescription,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const confirmedGroups = experimentalGroups.filter((g) => g.status === "confirmed");

  return (
    <>
      {/* 3.1 Hero */}
      <section className="border-b border-ocean-800 bg-ocean-950 text-foam-100">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wide text-marine-400">
              Student research in environmental biotechnology
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Capturing oil is only the first step.
            </h1>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-foam-100/85">
              {project.titleDisplay} investigates a recoverable biopolymer platform that couples oil
              adsorption with immobilized microbial degradation, recovered afterward with an
              iron-associated magnetic phase.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ResearchStatusBadge status={project.status} />
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/design"
                className="min-h-11 rounded-sm bg-foam-100 px-5 py-3 text-sm font-semibold text-ocean-950 hover:bg-marine-400"
              >
                Explore the system
              </Link>
              <Link
                href="/research"
                className="min-h-11 rounded-sm border border-foam-100/40 px-5 py-3 text-sm font-semibold text-foam-100 hover:border-marine-400 hover:text-marine-400"
              >
                Read the research
              </Link>
            </div>
          </div>

          <div className="min-w-0 md:col-span-7">
            <div className="min-w-0 rounded-sm border border-ocean-800 bg-ocean-900/60 p-4 sm:p-6">
              <MechanismDiagram />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wide text-foam-100/50">
              Fig. 1. Conceptual mechanism -- adsorption, immobilized biodegradation, and magnetic recovery.
            </p>
          </div>
        </div>
      </section>

      <OilWaterDivider className="mt-2 mb-[-1.25rem]" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* 3.2 Thirty-second overview */}
        <section aria-labelledby="overview-heading" className="border-b border-ocean-800/10 py-14">
          <h2 id="overview-heading" className="font-serif text-2xl text-ocean-950">
            Three functions, tested together
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {homepageOverviewClaims.map((claim, i) => (
              <div key={claim.id} className="border-t-2 border-lignin-500/60 pt-4">
                <span className="font-mono text-xs uppercase tracking-wide text-muted-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-[0.98rem] leading-relaxed">{claim.text}</p>
                {claim.limitation && (
                  <p className="mt-2 text-sm leading-relaxed text-signal-coral">{claim.limitation}</p>
                )}
                <div className="mt-3">
                  <EvidenceLabel status={claim.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3.3 Why combine pathways */}
        <section aria-labelledby="why-heading" className="border-b border-ocean-800/10 py-14">
          <h2 id="why-heading" className="font-serif text-2xl text-ocean-950">
            Why combine pathways?
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-lignin-700">Adsorption</p>
              <p className="mt-2 max-w-[50ch] text-[0.98rem] leading-relaxed">
                Relatively rapid, but it transfers the contaminant to a recoverable solid or gel phase rather
                than destroying it. That material still has to be recovered and managed.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-marine-600">Biodegradation</p>
              <p className="mt-2 max-w-[50ch] text-[0.98rem] leading-relaxed">
                Can transform susceptible hydrocarbon compounds, but it is slower and constrained by strain
                capability, oxygen, nutrients, salinity, temperature, and survival in the contaminated
                environment.
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-[70ch] text-[0.98rem] leading-relaxed">
            The integration hypothesis: a single carrier that adsorbs oil quickly while keeping immobilized{" "}
            <Species>Bacillus subtilis</Species> viable and localized near the captured hydrocarbon could
            combine the speed of adsorption with the transformation potential of biodegradation, then be
            removed from the water using its iron-associated magnetic phase.
          </p>
        </section>

        {/* 3.6 Research question */}
        <section aria-labelledby="rq-heading" className="border-b border-ocean-800/10 py-14">
          <h2 id="rq-heading" className="font-serif text-2xl text-ocean-950">
            Research question
          </h2>
          <blockquote className="mt-6 max-w-[65ch] border-l-2 border-marine-600 pl-5 font-serif text-xl leading-snug text-ocean-950">
            &ldquo;{renderWithSpecies(project.researchQuestion.text)}&rdquo;
          </blockquote>
          {project.researchQuestion.isWorkingForm && (
            <p className="mt-3 max-w-[65ch] font-mono text-xs uppercase tracking-wide text-signal-coral">
              Working form -- not yet confirmed as the exact approved research question. See{" "}
              CONTENT_REQUIRED.md.
            </p>
          )}
          <p className="mt-6 max-w-[65ch] text-[0.98rem] leading-relaxed text-muted-ink">
            <strong className="text-ink">Hypothesis: </strong>
            {renderWithSpecies(project.hypothesis.text)}
          </p>
        </section>

        {/* 3.7 Experiment preview */}
        <section aria-labelledby="experiment-heading" className="border-b border-ocean-800/10 py-14">
          <h2 id="experiment-heading" className="font-serif text-2xl text-ocean-950">
            Experiment preview
          </h2>
          <p className="mt-3 max-w-[65ch] text-[0.98rem] leading-relaxed text-muted-ink">
            Four confirmed groups separate the carrier&apos;s physical adsorption from the biological
            contribution of immobilized bacteria.
          </p>
          <div className="mt-6">
            <ExperimentGroupTable groups={confirmedGroups} />
          </div>
          <Link href="/methods" className="mt-4 inline-block text-sm font-medium text-marine-600 underline-offset-2 hover:underline">
            Full methods and controls →
          </Link>
        </section>

        {/* 3.8 Results preview */}
        <section aria-labelledby="results-heading" className="border-b border-ocean-800/10 bg-paper-100/40 py-14">
          <h2 id="results-heading" className="font-serif text-2xl text-ocean-950">
            Current results
          </h2>
          <p className="mt-3 max-w-[65ch] text-[0.98rem] leading-relaxed">
            No verified experimental results exist yet. Synthesis and testing are described in the project
            plan but have not been reported as complete. Below is the primary question the first
            measurements will address.
          </p>
          <div className="mt-6 max-w-[70ch]">
            {resultDatasets[0] && (
              <div className="border border-ocean-800/15 bg-white/60 p-5">
                <p className="font-serif text-lg text-ocean-950">{resultDatasets[0].question}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">{resultDatasets[0].plannedMeasurement}</p>
              </div>
            )}
          </div>
          <Link href="/results" className="mt-4 inline-block text-sm font-medium text-marine-600 underline-offset-2 hover:underline">
            See the full research-progress page →
          </Link>
        </section>

        {/* 3.9 Novelty */}
        <section aria-labelledby="novelty-heading" className="border-b border-ocean-800/10 py-14">
          <h2 id="novelty-heading" className="font-serif text-2xl text-ocean-950">
            What&apos;s actually new here
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Existing evidence</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-ink">
                <li>Lignin/chitosan magnetic materials for oil adsorption.</li>
                <li>Chitosan immobilization of hydrocarbon-degrading bacteria or spores.</li>
                <li>Selected <Species>B. subtilis</Species> strains with hydrocarbon-degrading activity.</li>
                <li>Chitosan-coated lignin nanoparticles promoting bacterial localization at an oil-water interface.</li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-marine-600">Project contribution</p>
              <p className="mt-2 text-sm leading-relaxed">{project.noveltyClaim}</p>
            </div>
          </div>
        </section>

        {/* 3.10 Limitations */}
        <section aria-labelledby="limitations-heading" className="border-b border-ocean-800/10 py-14">
          <h2 id="limitations-heading" className="font-serif text-2xl text-ocean-950">
            Limitations
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <LimitationCallout>
              Strain identity and performance may not generalize across <Species>Bacillus subtilis</Species>.
            </LimitationCallout>
            <LimitationCallout>
              Chitosan, iron oxide, or residual crosslinker may inhibit germination or growth -- not yet tested.
            </LimitationCallout>
            <LimitationCallout>
              Adsorption may reduce bioavailability if hydrocarbons become too strongly bound to the carrier.
            </LimitationCallout>
            <LimitationCallout>
              Laboratory simulated seawater does not reproduce waves, native microorganisms, or field
              conditions.
            </LimitationCallout>
          </div>
          <Link href="/design" className="mt-4 inline-block text-sm font-medium text-marine-600 underline-offset-2 hover:underline">
            Full limitations discussion →
          </Link>
        </section>

        {/* 3.11 Project development */}
        <section aria-labelledby="contribution-heading" className="py-14">
          <h2 id="contribution-heading" className="font-serif text-2xl text-ocean-950">
            Project development
          </h2>
          <p className="mt-3 max-w-[65ch] text-[0.98rem] leading-relaxed text-muted-ink">
            This project was designed and conducted independently by its research team. See{" "}
            <Link href="/about" className="text-marine-600 underline-offset-2 hover:underline">
              /about
            </Link>{" "}
            for motivation and future direction.
          </p>
          <Link href="/process" className="mt-4 inline-block text-sm font-medium text-marine-600 underline-offset-2 hover:underline">
            Research process and decisions →
          </Link>
        </section>
      </div>
    </>
  );
}
