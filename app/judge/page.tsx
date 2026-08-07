import type { Metadata } from "next";
import Link from "next/link";
import { project } from "@/content/project";
import { experimentalGroups } from "@/content/methods";
import { ExperimentGroupTable } from "@/components/ExperimentGroupTable";
import { ResearchStatusBadge } from "@/components/ResearchStatusBadge";
import { Species } from "@/components/Species";
import { LastUpdated } from "@/components/LastUpdated";
import { siteUrl } from "@/lib/utils";
import { renderWithSpecies } from "@/lib/species";

export const metadata: Metadata = {
  title: "Judge View",
  description: "Concise, printable summary of the project.",
  alternates: { canonical: "/judge" },
};

export default function JudgePage() {
  const confirmedGroups = experimentalGroups.filter((g) => g.status === "confirmed");

  return (
    <div className="mx-auto max-w-[820px] px-5 py-10 sm:px-8 print:max-w-none print:px-0">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-serif text-3xl text-ocean-950">{project.titleDisplay}</h1>
        <ResearchStatusBadge status={project.status} />
      </div>
      <LastUpdated date={project.lastUpdated} className="mt-1 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">1. Problem &amp; research question</h2>
        <p className="mt-1 leading-relaxed">{project.oneLineDescription}</p>
        <p className="mt-2 font-serif text-lg leading-snug text-ocean-950">
          &ldquo;{renderWithSpecies(project.researchQuestion.text)}&rdquo;
        </p>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">2. Hypothesis</h2>
        <p className="mt-1 leading-relaxed">{renderWithSpecies(project.hypothesis.text)}</p>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">3. Design criteria</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5 leading-relaxed">
          <li>Capture oil at the water interface (lignin-chitosan adsorption).</li>
          <li>
            Keep immobilized <Species>Bacillus subtilis</Species> viable through synthesis and crosslinking.
          </li>
          <li>Allow magnetic recovery of the loaded carrier (iron nanoparticles).</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">4. Experimental groups and controls</h2>
        <div className="mt-2">
          <ExperimentGroupTable groups={confirmedGroups} />
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">5. Primary result / current status</h2>
        <p className="mt-1 leading-relaxed">
          No verified results yet. {project.statusNote}
        </p>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">6. Novelty</h2>
        <p className="mt-1 leading-relaxed">{project.noveltyClaim}</p>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-signal-coral">7. Limitations</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5 leading-relaxed">
          <li>
            Strain-specific: not every <Species>B. subtilis</Species> strain degrades diesel or crude oil.
          </li>
          <li>Chitosan and iron oxide may inhibit spore germination or growth -- not yet tested.</li>
          <li>UV-Vis absorbance alone cannot distinguish adsorption from biodegradation.</li>
          <li>Laboratory conditions do not reproduce field conditions.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">8. Project development</h2>
        <p className="mt-1 leading-relaxed">
          Designed and conducted independently by the research team; see <Link href="/about">/about</Link>{" "}
          for motivation and future direction.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">9. Next experiment</h2>
        <p className="mt-1 leading-relaxed">
          Complete synthesis and characterization (SEM/FTIR/VSM/zeta potential/swellability), then run the
          four-group UV-Vis oil-removal comparison to test the core adsorption-vs-biodegradation question.
        </p>
      </section>

      <section className="mt-6 border-t border-ocean-800/15 pt-4">
        <h2 className="font-mono text-xs uppercase tracking-wide text-marine-600">Links</h2>
        <ul className="mt-1 space-y-1 font-mono text-sm">
          <li>
            Full site: <span className="text-marine-600">{siteUrl}</span>
          </li>
          <li>
            Research: <Link href="/research" className="text-marine-600 underline-offset-2 hover:underline">{siteUrl}/research</Link>
          </li>
          <li>
            References: <Link href="/references" className="text-marine-600 underline-offset-2 hover:underline">{siteUrl}/references</Link>
          </li>
          <li>
            Data/downloads: <Link href="/downloads" className="text-marine-600 underline-offset-2 hover:underline">{siteUrl}/downloads</Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
