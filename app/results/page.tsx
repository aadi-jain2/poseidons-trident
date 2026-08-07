import type { Metadata } from "next";
import { resultDatasets } from "@/content/results";
import { ResultFigure } from "@/components/ResultFigure";
import { LastUpdated } from "@/components/LastUpdated";
import { project } from "@/content/project";

export const metadata: Metadata = {
  title: "Results",
  description: "Verified results or an honest research-in-progress state -- no simulated data.",
  alternates: { canonical: "/results" },
};

export default function ResultsPage() {
  return (
    <div className="mx-auto max-w-[1020px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">Results</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">Research in progress</h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      <section className="mt-8 max-w-[70ch] border-l-2 border-signal-coral bg-signal-coral/5 p-5">
        <p className="font-mono text-[11px] uppercase tracking-wide text-signal-coral">Honest status</p>
        <p className="mt-2 leading-relaxed">
          No verified experimental results exist for this project as of this website&apos;s build. The
          project draft describes synthesis and testing entirely in future tense and is explicitly labelled
          a rough draft. This page shows the scientific questions the experiments are designed to answer,
          what will be measured, and what evidence would support or reject the hypothesis --{" "}
          <strong>not</strong> simulated or placeholder data.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">What would distinguish adsorption from biodegradation</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed">
          The current protocol relies on UV-Vis absorbance, which cannot alone distinguish adsorption from
          biodegradation. A stronger claim of biodegradation would require the nanocomposite-without-bacteria
          control to show measurably less oil loss than the full system, ideally combined with at least one
          biodegradation-specific line of evidence (oxygen consumption, CO2 production, or metabolite/peak
          changes over time) rather than absorbance alone.
        </p>
      </section>

      <section className="mt-10 space-y-6">
        {resultDatasets.map((dataset) => (
          <ResultFigure key={dataset.id} dataset={dataset} />
        ))}
      </section>
    </div>
  );
}
