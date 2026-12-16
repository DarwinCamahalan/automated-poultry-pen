"use client";

import { CalendarDays } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { CYCLE_LENGTH } from "@/lib/cycle/targets";
import { formatStartDate } from "@/lib/utils";

interface DayStripProps {
  day: number | null;
  startDate: string | null;
}

/** Start Date and Day, as on the original site, with the position in the cycle as a segmented bar. */
export function DayStrip({ day, startDate }: DayStripProps) {
  return (
    <div className="rounded-lg border border-border bg-surface px-4 py-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-muted">Day</p>
          <p className="font-mono text-4xl font-semibold leading-none tabular-nums">{day ?? "--"}</p>
        </div>
        <div className="text-right">
          <p className="flex items-center justify-end gap-1.5 text-xs text-muted">
            <Icon as={CalendarDays} size="sm" /> Start Date
          </p>
          <p className="font-medium">{startDate ? formatStartDate(startDate) : "..."}</p>
        </div>
      </div>
      <div
        className="mt-3 grid gap-0.5"
        style={{ gridTemplateColumns: `repeat(${CYCLE_LENGTH}, minmax(0, 1fr))` }}
        role="img"
        aria-label={day === null ? "Cycle progress unknown" : `Day ${day} of ${CYCLE_LENGTH}`}
      >
        {Array.from({ length: CYCLE_LENGTH }, (_, i) => (
          <span
            key={i}
            className={
              day !== null && i + 1 === day ? "h-2 rounded-[1px] bg-brand" : day !== null && i + 1 < day ? "h-2 rounded-[1px] bg-muted/60" : "h-2 rounded-[1px] bg-border"
            }
          />
        ))}
      </div>
    </div>
  );
}
