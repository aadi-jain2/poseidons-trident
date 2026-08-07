import type { ProcessEntryData } from "@/content/types";
import { cx } from "@/lib/utils";

export function ProcessEntry({ entry }: { entry: ProcessEntryData }) {
  return (
    <article className={cx("border-l-2 pl-5", entry.isFailureOrRedesign ? "border-signal-coral" : "border-marine-600/40")}>
      <header className="flex flex-wrap items-baseline gap-3">
        <time className="font-mono text-xs uppercase tracking-wide text-muted-ink">{entry.date}</time>
        <span className="font-mono text-[11px] uppercase tracking-wide text-lignin-700">{entry.phase}</span>
        {entry.isFailureOrRedesign && (
          <span className="rounded-sm border border-signal-coral px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-signal-coral">
            Redesign / failure
          </span>
        )}
      </header>
      <h3 className="mt-1 font-serif text-lg text-ocean-950">{entry.question}</h3>
      <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Decision / experiment</dt>
          <dd className="mt-0.5 leading-relaxed">{entry.decisionOrExperiment}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Evidence considered</dt>
          <dd className="mt-0.5 leading-relaxed">{entry.evidenceConsidered}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Outcome</dt>
          <dd className="mt-0.5 leading-relaxed">{entry.outcome}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">What changed next</dt>
          <dd className="mt-0.5 leading-relaxed">{entry.whatChangedNext}</dd>
        </div>
      </dl>
      <p className="mt-2 text-sm text-muted-ink">
        <span className="font-mono text-[11px] uppercase tracking-wide">Student role: </span>
        {entry.studentRole}
      </p>
      {entry.photoCaption && <p className="mt-2 text-sm italic text-muted-ink">{entry.photoCaption}</p>}
    </article>
  );
}
