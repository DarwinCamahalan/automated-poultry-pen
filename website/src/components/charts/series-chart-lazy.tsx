"use client";

import { Suspense, lazy } from "react";
import { useInView } from "@/hooks/use-in-view";
import type { SeriesChartProps } from "./types";

/**
 * Recharts is ~400 kB of the bundle and nothing on first paint needs it: the
 * charts sit below the dials on the dashboard, and on the charts page only the
 * first row or two is on screen. Putting it behind `lazy` keeps it on its own
 * chunk, and waiting for the chart's own box to come near the viewport keeps
 * that chunk off the initial load altogether on a phone.
 *
 * Import the charts through this wrapper, never `series-chart` directly.
 */
const Chart = lazy(() => import("./series-chart").then((m) => ({ default: m.SeriesChart })));

export function SeriesChart(props: SeriesChartProps) {
  const height = props.height ?? 300;
  const { ref, seen } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} style={{ minHeight: height }}>
      {seen ? (
        <Suspense fallback={<ChartPlaceholder height={height} label={props.ariaLabel} />}>
          <Chart {...props} />
        </Suspense>
      ) : (
        <ChartPlaceholder height={height} label={props.ariaLabel} />
      )}
    </div>
  );
}

/** Same box the chart will occupy, so nothing shifts when it arrives. */
function ChartPlaceholder({ height, label }: { height: number; label: string }) {
  return (
    <div
      className="animate-pulse rounded-md bg-surface-2"
      style={{ height }}
      role="status"
      aria-label={`${label}, loading`}
    />
  );
}
