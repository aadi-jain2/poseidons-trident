import type { FigureMetadata } from "@/content/types";

const sourceLabel: Record<FigureMetadata["source"], string> = {
  "project-generated": "Project-generated",
  "illustrative-diagram": "Illustrative diagram (conceptual, not measured project structure)",
  "literature-adapted": "Adapted from literature",
};

export function FigureCaption({ figure }: { figure: FigureMetadata }) {
  return (
    <figcaption className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-ink">
      <span className="font-mono text-xs font-semibold text-ink">Fig. {figure.figureNumber}.</span>{" "}
      {figure.caption}{" "}
      <span className="font-mono text-[11px] uppercase tracking-wide text-muted-ink/80">
        ({sourceLabel[figure.source]}
        {figure.date !== "UNVERIFIED" ? `, ${figure.date}` : ""})
      </span>
    </figcaption>
  );
}
