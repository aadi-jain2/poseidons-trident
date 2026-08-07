import Link from "next/link";
import { getReferenceById } from "@/content/references";

/**
 * Inline IEEE-style citation, e.g. "[13]". Links to the full entry on
 * /references rather than hiding citations on a separate, disconnected
 * page.
 */
export function Citation({ refId, note }: { refId: string; note?: string }) {
  const reference = getReferenceById(refId);
  if (!reference) {
    return (
      <span className="font-mono text-xs font-semibold text-signal-coral" title="Unresolved reference id">
        [?]
      </span>
    );
  }
  return (
    <Link
      href={`/references#${reference.id}`}
      className="font-mono text-[0.85em] font-semibold text-marine-600 underline-offset-2 hover:underline"
      title={note ?? `${reference.authors}, "${reference.title}," ${reference.venue}, ${reference.year}.`}
    >
      [{reference.ieeeNumber}]
    </Link>
  );
}

export function CitationList({ citations }: { citations: Array<{ refId: string; note?: string }> }) {
  if (citations.length === 0) return null;
  return (
    <span className="inline-flex gap-1">
      {citations.map((c) => (
        <Citation key={c.refId} refId={c.refId} note={c.note} />
      ))}
    </span>
  );
}
