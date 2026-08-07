"use client";

import { useMemo, useState } from "react";
import type { Reference } from "@/content/types";
import { renderWithSpecies } from "@/lib/species";

const allKeywords = [
  "oil biodegradation",
  "b. subtilis",
  "immobilization",
  "chitosan",
  "lignin",
  "magnetic recovery",
  "biosorption",
];

export function ReferencesExplorer({ references }: { references: Reference[] }) {
  const [query, setQuery] = useState("");
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return references.filter((ref) => {
      const matchesQuery =
        q.length === 0 ||
        ref.authors.toLowerCase().includes(q) ||
        ref.title.toLowerCase().includes(q) ||
        ref.doi.toLowerCase().includes(q) ||
        ref.keywords.some((k) => k.toLowerCase().includes(q));
      const matchesKeyword = !activeKeyword || ref.keywords.includes(activeKeyword);
      return matchesQuery && matchesKeyword;
    });
  }, [references, query, activeKeyword]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <label htmlFor="reference-search" className="font-mono text-[11px] uppercase tracking-wide text-muted-ink">
            Search by author, title, keyword, or DOI
          </label>
          <input
            id="reference-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-1 min-h-11 w-full border border-ocean-800/25 bg-white px-3 py-2 text-sm"
            placeholder="e.g. Bacillus subtilis, chitosan, 10.1021..."
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter references by keyword">
        <button
          type="button"
          onClick={() => setActiveKeyword(null)}
          aria-pressed={activeKeyword === null}
          className={`min-h-11 rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wide ${
            activeKeyword === null ? "border-marine-600 bg-marine-600 text-foam-100" : "border-ocean-800/25 text-muted-ink"
          }`}
        >
          All
        </button>
        {allKeywords.map((keyword) => (
          <button
            key={keyword}
            type="button"
            onClick={() => setActiveKeyword(keyword)}
            aria-pressed={activeKeyword === keyword}
            className={`min-h-11 rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wide ${
              activeKeyword === keyword ? "border-marine-600 bg-marine-600 text-foam-100" : "border-ocean-800/25 text-muted-ink"
            }`}
          >
            {keyword}
          </button>
        ))}
      </div>

      <p className="mt-4 font-mono text-xs text-muted-ink" role="status">
        {filtered.length} of {references.length} references shown
      </p>

      <ol className="mt-4 space-y-6">
        {filtered.map((ref) => (
          <li key={ref.id} id={ref.id} className="scroll-mt-24 border-t border-ocean-800/10 pt-4 first:border-t-0 first:pt-0">
            <p className="leading-relaxed">
              <span className="font-mono font-semibold text-marine-600">[{ref.ieeeNumber}]</span>{" "}
              {ref.authors}, &ldquo;{renderWithSpecies(ref.title)},&rdquo; <em>{ref.venue}</em>
              {ref.volume ? `, vol. ${ref.volume}` : ""}
              {ref.issue ? `, no. ${ref.issue}` : ""}
              {ref.pages ? `, pp. ${ref.pages}` : ""}, {ref.year}. DOI:{" "}
              <a href={ref.url} className="text-marine-600 underline-offset-2 hover:underline">
                {ref.doi}
              </a>
              .
            </p>
            {ref.howItInformedProject && (
              <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">
                <span className="font-mono text-[11px] uppercase tracking-wide">How this source informed the project: </span>
                {renderWithSpecies(ref.howItInformedProject)}
              </p>
            )}
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {ref.keywords.map((k) => (
                <span key={k} className="rounded-sm border border-ocean-800/15 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-ink">
                  {k}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
