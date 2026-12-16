"use client";

import { useEffect, useMemo, useState } from "react";
import { useCycleHistory } from "./use-cycle-history";
import { useSubscription } from "./use-subscription";
import type { CameraReading, DayTracker, DhtReading, StatusNode } from "@/lib/data";

/** Where the temperature and humidity on screen came from. */
export type ReadingSource = "loading" | "live" | "recorded" | "none";

export interface LiveReadings {
  loading: boolean;
  temperature: number | null;
  humidity: number | null;
  bodyTemp: number | null;
  roomTemp: number | null;
  day: number | null;
  startDate: string | null;
  bulb: string | null;
  fan: string | null;
  motor: string | null;
  /** Epoch ms of the most recent sensor update seen by this page. */
  lastUpdated: number | null;
  source: ReadingSource;
  /** When source is "recorded": the day and time of the entry being shown. */
  recordedAt: { day: number; label: string } | null;
}

/**
 * Everything the dashboard shows, from the same nodes the original site read.
 *
 * The pen's Raspberry Pi stopped reporting after the build finished in 2023, so `dht_sensor`
 * no longer exists in the database while the recorded cycle under `manual_edit_line_graph`
 * does. Reading only the live node left the dashboard showing two empty dials and the word
 * "NO READING", which is accurate and useless. When the live node is absent the page falls
 * back to the last entry recorded for the current day and says so, rather than inventing a
 * figure or pretending a sensor is still reporting.
 */
export function useLiveReadings(): LiveReadings {
  const dht = useSubscription<DhtReading>("dht_sensor");
  const camera = useSubscription<CameraReading>("camera_sensor");
  const tracker = useSubscription<DayTracker>("day_tracker");
  const bulb = useSubscription<StatusNode>("bulb_status");
  const fan = useSubscription<StatusNode>("fan_status");
  const motor = useSubscription<StatusNode>("motor_status");
  const { history, loading: historyLoading } = useCycleHistory();

  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  useEffect(() => {
    if (dht === undefined && camera === undefined) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLastUpdated(Date.now());
  }, [dht, camera]);

  const day = tracker?.daysLeft ?? null;

  // The newest usable entry of the current day, or of the last day the cycle recorded. The day
  // tracker counts on from the 2023 start date and is well past the fourteen-day cycle, so the
  // current day usually has nothing recorded against it and the last recorded day is what there
  // is to show.
  const recorded = useMemo(() => {
    const onDay = day === null ? undefined : history.find((h) => h.day === day);
    const source = onDay ?? history.at(-1);
    const last = (source?.points ?? []).filter((p) => p.dht !== null || p.humidity !== null).at(-1);
    return last && source
      ? { day: source.day, label: last.label, temperature: last.dht, humidity: last.humidity }
      : null;
  }, [history, day]);

  const live = dht?.temperature != null || dht?.humidity != null;
  const settling = dht === undefined || tracker === undefined || historyLoading;

  const source: ReadingSource = settling ? "loading" : live ? "live" : recorded ? "recorded" : "none";
  const temperature = live ? (dht?.temperature ?? null) : source === "recorded" ? (recorded?.temperature ?? null) : null;
  const humidity = live ? (dht?.humidity ?? null) : source === "recorded" ? (recorded?.humidity ?? null) : null;

  return {
    loading: settling,
    temperature,
    humidity,
    bodyTemp: camera ? Math.round(camera.bodyTemp * 10) / 10 : null,
    roomTemp: camera ? Math.round(camera.roomTemp * 10) / 10 : null,
    day,
    startDate: tracker?.startDate ?? null,
    bulb: bulb?.status ?? null,
    fan: fan?.status ?? null,
    motor: motor?.status ?? null,
    lastUpdated,
    source,
    recordedAt: source === "recorded" && recorded ? { day: recorded.day, label: recorded.label } : null,
  };
}
