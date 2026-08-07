/** Italicizes a taxonomic species name, e.g. <Species>Bacillus subtilis</Species>. */
export function Species({ children }: { children: React.ReactNode }) {
  return <em>{children}</em>;
}
