"use client";

import { useMemo } from "react";
import { useSubscription } from "./use-subscription";

export interface HistoryPoint {
  label: string;
  dht: number | null;
  camera: number | null;
  humidity: number | null;
}

export interface DayHistory {
  day: number;
  points: HistoryPoint[];
}

type TempEntry = { dht_temperature?: number; camera_temperature?: number };
type HumEntry = { humidity?: number };
type Listing<T> = Record<string, Record<string, T> | null> | Array<Record<string, T> | null>;

function days<T>(node: Listing<T> | null | undefined): Array<[number, Record<string, T>]> {
  if (!node) return [];
  const entries = Array.isArray(node) ? node.map((v, i) => [String(i), v] as const) : Object.entries(node);
  return entries
    .filter(([, v]) => v && Number(entries[0]?.[0]) >= 0)
    .map(([k, v]) => [Number(k), v as Record<string, T>] as [number, Record<string, T>])
    .filter(([k]) => k >= 1)
    .sort((a, b) => a[0] - b[0]);
}

/** The per-day charts the original site kept under manual_edit_line_graph. */
export function useCycleHistory() {
  const temps = useSubscription<Listing<TempEntry>>("manual_edit_line_graph/temperatures");
  const hums = useSubscription<Listing<HumEntry>>("manual_edit_line_graph/humidity");

  const history = useMemo<DayHistory[]>(() => {
    const humByDay = new Map(days(hums));
    return days(temps).map(([day, entries]) => ({
      day,
      points: Object.entries(entries).map(([label, e]) => ({
        label,
        dht: e.dht_temperature ?? null,
        camera: e.camera_temperature ?? null,
        humidity: humByDay.get(day)?.[label]?.humidity ?? null,
      })),
    }));
  }, [temps, hums]);

  return { history, loading: temps === undefined || hums === undefined };
}
