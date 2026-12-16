"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Flame, Info, Settings2, Snowflake, WifiOff, type LucideIcon } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import type { Alert, AlertKind, AlertLevel } from "@/lib/cycle/alerts";
import { cn } from "@/lib/utils";

const ICONS: Record<AlertKind, LucideIcon> = {
  cold: Snowflake,
  heat: Flame,
  dry: Info,
  damp: Info,
  offline: WifiOff,
  motor: Settings2,
};

const LEVEL_STYLE: Record<AlertLevel, string> = {
  danger: "border-danger/60 text-danger",
  warning: "border-warn/60 text-warn",
  info: "border-border text-brand",
};

interface AlertListProps {
  alerts: Alert[];
  /** Whether the first readings have arrived, so the all-clear line is true. */
  allClear: boolean;
}

export function AlertList({ alerts, allClear }: AlertListProps) {
  return (
    // One row's worth of height is held open from the first paint, so the line
    // that arrives with the first readings does not push the dashboard down.
    // Measured: the all-clear sentence wraps to two lines below the sm
    // breakpoint, one line above it.
    <div className="grid min-h-[66px] content-start gap-2 sm:min-h-[46px]" aria-live="polite">
      <AnimatePresence initial={false}>
        {alerts.map((alert) => {
          const Glyph = ICONS[alert.kind];
          return (
            <motion.div
              key={alert.id}
              layout
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role={alert.level === "danger" ? "alert" : "status"}
              className={cn("flex items-start gap-3 rounded-lg border border-l-4 bg-surface px-4 py-3", LEVEL_STYLE[alert.level])}
            >
              <Icon as={Glyph} className="mt-0.5" />
              <p className="min-w-0 text-sm">
                <strong className="mr-2 font-semibold">{alert.title}</strong>
                <span className="text-foreground">{alert.detail}</span>
              </p>
            </motion.div>
          );
        })}
      </AnimatePresence>
      {allClear && alerts.length === 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm">
          <Icon as={CheckCircle2} className="text-ok" />
          Temperature, humidity and body temperature are all within range.
        </div>
      )}
    </div>
  );
}
