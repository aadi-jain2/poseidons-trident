export function LimitationCallout({ children, title = "Limitation" }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="border-l-2 border-signal-coral bg-signal-coral/5 px-4 py-3">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-signal-coral">{title}</p>
      <div className="mt-1 text-[0.95rem] leading-relaxed text-ink">{children}</div>
    </div>
  );
}
