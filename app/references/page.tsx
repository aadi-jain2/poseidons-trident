import type { Metadata } from "next";
import { references } from "@/content/references";
import { ReferencesExplorer } from "@/components/ReferencesExplorer";
import { LastUpdated } from "@/components/LastUpdated";
import { project } from "@/content/project";

export const metadata: Metadata = {
  title: "References",
  description: "Searchable, filterable IEEE bibliography with DOI links.",
  alternates: { canonical: "/references" },
};

export default function ReferencesPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">References</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">Bibliography</h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />
      <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-ink">
        These 14 references are the only citations used on this site, verified against
        website-handoff/04_SCIENTIFIC_EVIDENCE.md. Five additional links cited in the project&apos;s own
        rough draft have not yet been independently verified and are logged in CONTENT_REQUIRED.md rather
        than cited here.
      </p>

      <div className="mt-8">
        <ReferencesExplorer references={references} />
      </div>
    </div>
  );
}
