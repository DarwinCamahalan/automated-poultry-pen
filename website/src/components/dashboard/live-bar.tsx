"use client";

import { History, WifiOff } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { timeAgo } from "@/lib/utils";

interface LiveBarProps {
  connected: boolean;
  lastUpdated: number | null;
  now: number;
  /** True when the sensor values on screen come from the recorded cycle, not a live feed. */
  recorded: boolean;
  recordedAt: { day: number; label: string } | null;
}

/** Connection state and the age of the newest reading. */
export function LiveBar({ connected, lastUpdated, now, recorded, recordedAt }: LiveBarProps) {
  if (recorded) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm" role="status">
        <h1 className="sr-only">Poultry pen recorded readings</h1>
        <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-muted">
          <Icon as={History} size="sm" /> Recorded
        </span>
        <span className="font-mono text-xs text-muted">
          {recordedAt ? `day ${recordedAt.day}, ${recordedAt.label} of the recorded cycle` : "from the recorded cycle"}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 text-sm" role="status">
      <h1 className="sr-only">Poultry pen live readings</h1>
      {connected ? (
        <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-ok">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-ok" />
            <span className="relative inline-flex size-2.5 rounded-full bg-ok" />
          </span>
          Live
        </span>
      ) : (
        <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-warn">
          <Icon as={WifiOff} size="sm" /> Offline
        </span>
      )}
      <span className="font-mono text-xs text-muted">updated {timeAgo(lastUpdated, now)}</span>
    </div>
  );
}
