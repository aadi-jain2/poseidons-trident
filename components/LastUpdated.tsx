export function LastUpdated({ date, className }: { date: string; className?: string }) {
  return (
    <p className={className ?? "font-mono text-xs uppercase tracking-wide text-muted-ink"}>
      Last updated: <time dateTime={date}>{date}</time>
    </p>
  );
}
