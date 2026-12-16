"use client";

import { motion } from "motion/react";
import { arcPath, fraction, polar, START_ANGLE, SWEEP } from "./gauge-math";
import type { Range } from "@/lib/cycle/targets";

export type GaugeTone = "ok" | "cold" | "danger" | "warn" | "idle";

const TONE_COLOUR: Record<GaugeTone, string> = {
  ok: "var(--ok)",
  cold: "var(--cold)",
  danger: "var(--danger)",
  warn: "var(--warn)",
  idle: "var(--muted)",
};

interface GaugeProps {
  value: number | null;
  min: number;
  max: number;
  /** Distance between tick marks. */
  tickStep: number;
  unit: string;
  decimals?: number;
  /** Target band, drawn as a rail outside the dial. */
  band?: Range;
  tone: GaugeTone;
  label: string;
}

const CX = 110;
const CY = 108;
const R = 76;

/** Instrument-style dial: ticks, a target rail and a needle dot. SVG only. */
export function Gauge({ value, min, max, tickStep, unit, decimals = 1, band, tone, label }: GaugeProps) {
  const t = value === null ? 0 : fraction(value, min, max);
  const colour = TONE_COLOUR[tone];
  const dot = polar(CX, CY, R, START_ANGLE + SWEEP * t);
  const ticks: number[] = [];
  for (let v = min; v <= max + 1e-9; v += tickStep) ticks.push(v);
  const low = polar(CX, CY, R + 4, START_ANGLE);
  const high = polar(CX, CY, R + 4, START_ANGLE + SWEEP);

  return (
    <div role="img" aria-label={`${label}: ${value === null ? "no reading" : `${value.toFixed(decimals)} ${unit}`}`}>
      <svg viewBox="0 0 220 168" className="mx-auto w-full max-w-[250px]">
        {ticks.map((v, i) => {
          const f = fraction(v, min, max);
          const major = i % 5 === 0;
          const a = polar(CX, CY, R - 16, START_ANGLE + SWEEP * f);
          const b = polar(CX, CY, R - (major ? 26 : 22), START_ANGLE + SWEEP * f);
          return <line key={v} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--muted)" strokeOpacity={major ? 0.9 : 0.45} strokeWidth={major ? 1.5 : 1} />;
        })}
        <path d={arcPath(CX, CY, R, 0, 1)} fill="none" stroke="var(--border)" strokeWidth={10} />
        {band && (
          <path
            d={arcPath(CX, CY, R + 11, fraction(band.min, min, max), fraction(band.max, min, max))}
            fill="none"
            stroke="var(--ok)"
            strokeWidth={4}
          />
        )}
        {value !== null && t > 0 && (
          <motion.path
            d={arcPath(CX, CY, R, 0, 1)}
            fill="none"
            stroke={colour}
            strokeWidth={10}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: t }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
          />
        )}
        {value !== null && (
          <motion.circle
            r={7}
            fill="var(--surface)"
            stroke="var(--foreground)"
            strokeWidth={2.5}
            initial={false}
            animate={{ cx: dot.x, cy: dot.y }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
          />
        )}
        <text x={low.x - 2} y={low.y + 16} textAnchor="middle" className="fill-muted font-mono text-[11px]">{min}</text>
        <text x={high.x + 2} y={high.y + 16} textAnchor="middle" className="fill-muted font-mono text-[11px]">{max}</text>
        <text x={CX} y={CY + 8} textAnchor="middle" className="fill-foreground text-[40px] font-semibold tabular-nums">
          {value === null ? "--" : value.toFixed(decimals)}
        </text>
        <text x={CX} y={CY + 30} textAnchor="middle" className="fill-muted font-mono text-[13px]">{unit}</text>
      </svg>
    </div>
  );
}
