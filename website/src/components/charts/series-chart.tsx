"use client";

import { useId } from "react";
import { useReducedMotion } from "motion/react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Range } from "@/lib/cycle/targets";
import { shortTime } from "@/lib/utils";
import type { Datum, SeriesChartProps, SeriesKey } from "./types";

/** Axis labels. 12 px is the floor browsers and Lighthouse treat as legible. */
const TICK = { fill: "var(--muted)", fontSize: 12 };

function domainFor(data: Datum[], keys: SeriesKey[], band?: Range): [number, number] {
  const values = data.flatMap((d) => keys.map((k) => d[k]).filter((v): v is number => typeof v === "number"));
  if (band) values.push(band.min, band.max);
  if (values.length === 0) return [0, 1];
  return [Math.floor(Math.min(...values) - 1), Math.ceil(Math.max(...values) + 1)];
}

function ChartTooltip({ active, payload, label, unit }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string; unit: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-border bg-surface px-3 py-2 text-sm shadow-lg">
      <p className="mb-1 font-mono text-xs text-muted">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2">
          <span className="size-2 rounded-full" style={{ background: p.color }} />
          <span className="text-muted">{p.name}</span>
          <span className="ml-auto pl-3 font-mono font-semibold">{p.value} {unit}</span>
        </p>
      ))}
    </div>
  );
}

export function SeriesChart({ data, lines, unit, band, height = 300, compact = false, ariaLabel }: SeriesChartProps) {
  const id = useId();
  const still = useReducedMotion();
  const domain = domainFor(data, lines.map((l) => l.key), band);

  return (
    <div role="img" aria-label={ariaLabel} style={{ height }} id={id}>
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 600, height }}>
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: compact ? -4 : -14 }}>
          <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
          {band && (
            <ReferenceArea y1={band.min} y2={band.max} fill="var(--ok)" fillOpacity={0.12} stroke="var(--ok)" strokeOpacity={0.4} strokeDasharray="4 4" ifOverflow="extendDomain" />
          )}
          <XAxis
            dataKey="label"
            tickFormatter={shortTime}
            tick={TICK}
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
            minTickGap={compact ? 28 : 18}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={domain}
            tick={TICK}
            axisLine={false}
            tickLine={false}
            width={compact ? 36 : 46}
            allowDecimals={false}
          />
          <Tooltip content={<ChartTooltip unit={unit} />} cursor={{ stroke: "var(--muted)", strokeDasharray: "3 3" }} />
          {lines.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              name={line.name}
              stroke={line.colour}
              strokeWidth={2}
              dot={compact ? false : { r: 3, strokeWidth: 0, fill: line.colour }}
              activeDot={{ r: 5 }}
              connectNulls
              isAnimationActive={!compact && !still}
              animationDuration={500}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
