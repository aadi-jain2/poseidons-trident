import { Fragment } from "react";

const SPECIES_PATTERN = /(Bacillus subtilis|B\. subtilis)/g;

/**
 * Renders a plain-text string, italicizing every occurrence of a known
 * taxonomic species name. Used wherever free-text content (from
 * `content/*.ts`) is rendered directly, so species names stay italicized
 * without every content string needing to be manually split.
 */
export function renderWithSpecies(text: string): React.ReactNode {
  const parts = text.split(SPECIES_PATTERN);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    part === "Bacillus subtilis" || part === "B. subtilis" ? (
      <em key={i}>{part}</em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
