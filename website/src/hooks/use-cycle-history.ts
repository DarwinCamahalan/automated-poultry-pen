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
  // The database numbers the days from 1, so when Firebase decides a node looks like an array it
  // hands back a sparse one whose index 0 is a hole rather than a value. Array.prototype.map skips
  // holes, so reading the first entry off a mapped copy gave undefined and the whole cycle was
  // thrown away. Object.entries skips the holes as well but keeps every real key, for an array and
  // a plain object alike, which is the only difference that matters here.
  return Object.entries(node)
    .filter(([key, value]) => value && Number.isInteger(Number(key)) && Number(key) >= 1)
    .map(([key, value]) => [Number(key), value as Record<string, T>] as [number, Record<string, T>])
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
