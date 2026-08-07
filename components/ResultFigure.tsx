import type { ResultDataset } from "@/content/types";
import { EvidenceLabel } from "./EvidenceLabel";
import { LimitationCallout } from "./LimitationCallout";
import { DataTableFallback } from "./DataTableFallback";

export function ResultFigure({ dataset }: { dataset: ResultDataset }) {
  return (
    <article className="border border-ocean-800/15 bg-paper-100/50 p-5 sm:p-6">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-xl text-ocean-950">{dataset.question}</h3>
        <EvidenceLabel status={dataset.status === "available" ? "project" : "unverified"} />
      </header>

      {dataset.status === "pending" && (
        <div className="mt-4 border border-dashed border-ocean-800/25 bg-paper-50 p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Status: measurement not yet complete</p>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Planned measurement</dt>
              <dd className="mt-0.5 leading-relaxed">{dataset.plannedMeasurement}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">Success criterion</dt>
              <dd className="mt-0.5 leading-relaxed">{dataset.successCriterion}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-marine-600">Would support the hypothesis</dt>
              <dd className="mt-0.5 leading-relaxed">{dataset.evidenceThatWouldSupportHypothesis}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-signal-coral">Would reject the hypothesis</dt>
              <dd className="mt-0.5 leading-relaxed">{dataset.evidenceThatWouldRejectHypothesis}</dd>
            </div>
          </dl>
        </div>
      )}

      {dataset.status === "available" && dataset.figure && (
        <div className="mt-4">
          <dl className="grid gap-2 font-mono text-xs sm:grid-cols-2">
            <div><dt className="inline text-muted-ink">Variable: </dt><dd className="inline">{dataset.figure.variable} ({dataset.figure.units})</dd></div>
            <div><dt className="inline text-muted-ink">Conditions: </dt><dd className="inline">{dataset.figure.conditions}</dd></div>
            <div><dt className="inline text-muted-ink">n: </dt><dd className="inline">{dataset.figure.sampleSize}</dd></div>
            <div><dt className="inline text-muted-ink">Error bars: </dt><dd className="inline">{dataset.figure.errorBarDefinition}</dd></div>
            <div><dt className="inline text-muted-ink">Statistical method: </dt><dd className="inline">{dataset.figure.statisticalMethod}</dd></div>
          </dl>
          <p className="mt-3 text-sm leading-relaxed">{dataset.figure.factualTakeaway}</p>
          <LimitationCallout>{dataset.figure.limitation}</LimitationCallout>
          {dataset.dataPoints && dataset.dataPoints.length > 0 && (
            <div className="mt-4">
              <DataTableFallback
                caption={`Accessible data table: ${dataset.figure.title}`}
                columns={Object.keys(dataset.dataPoints[0])}
                rows={dataset.dataPoints.map((row) => Object.values(row))}
              />
            </div>
          )}
          {dataset.figure.sourceUrl && (
            <a href={dataset.figure.sourceUrl} className="mt-3 inline-block font-mono text-xs text-marine-600 underline">
              Download source data
            </a>
          )}
        </div>
      )}
    </article>
  );
}
