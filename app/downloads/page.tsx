import type { Metadata } from "next";
import { downloads } from "@/content/downloads";
import { DownloadCard } from "@/components/DownloadCard";
import { LastUpdated } from "@/components/LastUpdated";
import { project } from "@/content/project";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Approved versioned files.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">Downloads</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">Approved files</h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      {downloads.length === 0 ? (
        <div className="mt-10 border border-dashed border-ocean-800/25 bg-paper-100/40 p-6">
          <p className="font-mono text-[11px] uppercase tracking-wide text-signal-coral">No approved downloads yet</p>
          <p className="mt-2 max-w-[65ch] leading-relaxed">
            The project&apos;s current draft is an internal, explicitly &ldquo;Rough draft&rdquo; document.
            It is not published here because it has not been explicitly approved for public release. Once a
            final paper, poster, one-pager, protocol summary, or dataset is approved for public sharing, it
            will appear here with its file type, version, date, size, and status.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-3">
          {downloads.map((resource) => (
            <DownloadCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}
