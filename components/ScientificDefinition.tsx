export function ScientificDefinition({
  term,
  definition,
  usageNote,
}: {
  term: string;
  definition: string;
  usageNote?: string;
}) {
  return (
    <div className="border-l-2 border-marine-600/40 pl-4">
      <dt className="font-serif text-lg text-ocean-950">{term}</dt>
      <dd className="mt-1 text-[0.98rem] leading-relaxed text-muted-ink">
        {definition}
        {usageNote && <span className="mt-1 block text-sm italic text-muted-ink/90">{usageNote}</span>}
      </dd>
    </div>
  );
}

export function DefinitionList({
  items,
}: {
  items: Array<{ term: string; definition: string; usageNote?: string }>;
}) {
  return (
    <dl className="grid gap-6 sm:grid-cols-2">
      {items.map((item) => (
        <ScientificDefinition key={item.term} {...item} />
      ))}
    </dl>
  );
}
