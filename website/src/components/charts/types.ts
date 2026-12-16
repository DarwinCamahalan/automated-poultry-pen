import type { Range } from "@/lib/cycle/targets";

export type SeriesKey = "dht" | "camera" | "humidity";

export interface SeriesLine {
  key: SeriesKey;
  name: string;
  colour: string;
}

export interface Datum {
  label: string;
  dht?: number | null;
  camera?: number | null;
  humidity?: number | null;
}

export interface SeriesChartProps {
  data: Datum[];
  lines: SeriesLine[];
  unit: string;
  /** Target band for the selected day, shaded behind the lines. */
  band?: Range;
  height?: number;
  /** Compact version for the small multiples: no legend, fewer ticks. */
  compact?: boolean;
  ariaLabel: string;
}
