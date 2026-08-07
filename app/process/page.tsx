import type { Metadata } from "next";
import { processEntries } from "@/content/process";
import { ProcessEntry } from "@/components/ProcessEntry";
import { LastUpdated } from "@/components/LastUpdated";
import { project } from "@/content/project";

export const metadata: Metadata = {
  title: "Process",
  description: "Dated decisions, failures, iterations, and documentation behind the project.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">Process</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">Research log</h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      <p className="mt-6 max-w-[65ch] leading-relaxed text-muted-ink">
        This page is meant to show the actual decisions and iteration behind the project, including
        failures and redesigns -- not a frictionless success story. The source materials available for this
        build did not include dated notebook pages or process photographs, so most entries below remain
        explicit placeholders. Only one entry is populated with a real, observed change in the project&apos;s
        own draft documentation.
      </p>

      <div className="mt-10 space-y-10">
        {processEntries.map((entry) => (
          <ProcessEntry key={entry.id} entry={entry} />
        ))}
      </div>

      <div className="mt-10 border border-dashed border-ocean-800/25 bg-paper-100/40 p-5">
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Still needed</p>
        <p className="mt-2 max-w-[65ch] text-sm leading-relaxed">
          Dated notebook excerpts, synthesis/prototype/apparatus photographs, and at least one additional
          documented failed trial or design change, per website-handoff/02_SITE_CONTENT_SPEC.md §8. See
          CONTENT_REQUIRED.md.
        </p>
      </div>
    </div>
  );
}
