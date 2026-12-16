"use client";

import { cn } from "@/lib/utils";

export type DayChoice = "today" | number;

interface DaySelectorProps {
  value: DayChoice;
  onChange: (value: DayChoice) => void;
  /** Days that have stored history. */
  days: number[];
  /** Current cycle day, marked on the strip. */
  currentDay: number | null;
}

const chip =
  "min-h-10 min-w-10 shrink-0 cursor-pointer rounded-md border px-3 font-mono text-sm transition-colors";

/** Pick Today (live readings) or any day of the cycle that has history. */
export function DaySelector({ value, onChange, days, currentDay }: DaySelectorProps) {
  return (
    <div role="group" aria-label="Day of the cycle" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
      <button
        type="button"
        aria-pressed={value === "today"}
        onClick={() => onChange("today")}
        className={cn(chip, "font-sans font-medium", value === "today" ? "border-brand bg-brand/15 text-brand-on-tint" : "border-border text-muted hover:text-foreground")}
      >
        Today
      </button>
      {days.map((day) => (
        <button
          key={day}
          type="button"
          aria-pressed={value === day}
          aria-label={`Day ${day}${day === currentDay ? ", current day" : ""}`}
          onClick={() => onChange(day)}
          className={cn(
            chip,
            "relative",
            value === day ? "border-brand bg-brand/15 text-brand-on-tint" : "border-border text-muted hover:text-foreground",
          )}
        >
          {day}
          {day === currentDay && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-ok" aria-hidden />}
        </button>
      ))}
    </div>
  );
}
