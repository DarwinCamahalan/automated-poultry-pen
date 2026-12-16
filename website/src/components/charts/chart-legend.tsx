import type { SeriesLine } from "./types";

export function ChartLegend({ lines, band }: { lines: SeriesLine[]; band?: string }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
      {lines.map((line) => (
        <li key={line.key} className="flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full" style={{ background: line.colour }} />
          {line.name}
        </li>
      ))}
      {band && (
        <li className="flex items-center gap-2 text-muted">
          <span className="h-3 w-5 rounded-[2px] border border-dashed border-ok/60 bg-ok/15" />
          {band}
        </li>
      )}
    </ul>
  );
}
