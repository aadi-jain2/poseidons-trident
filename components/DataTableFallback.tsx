/**
 * Accessible tabular alternative to a chart. Used alongside (not instead
 * of) any future chart so information is never hidden exclusively in a
 * visual-only format.
 */
export function DataTableFallback({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: Array<Array<string | number>>;
}) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <caption className="px-2 py-2 text-left font-mono text-[11px] uppercase tracking-wide text-muted-ink">
        {caption}
      </caption>
      <thead>
        <tr className="border-b border-ocean-800/20">
          {columns.map((col) => (
            <th key={col} scope="col" className="px-2 py-2 font-mono text-xs uppercase tracking-wide">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-ocean-800/10">
            {row.map((cell, j) => (
              <td key={j} className="px-2 py-2 font-mono text-xs">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
