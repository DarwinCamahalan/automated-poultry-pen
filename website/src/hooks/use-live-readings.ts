"use client";

import { useEffect, useState } from "react";
import { useSubscription } from "./use-subscription";
import type { CameraReading, DayTracker, DhtReading, StatusNode } from "@/lib/data";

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
}

/** Everything the dashboard shows live, from the same nodes the original site read. */
export function useLiveReadings(): LiveReadings {
  const dht = useSubscription<DhtReading>("dht_sensor");
  const camera = useSubscription<CameraReading>("camera_sensor");
  const tracker = useSubscription<DayTracker>("day_tracker");
  const bulb = useSubscription<StatusNode>("bulb_status");
  const fan = useSubscription<StatusNode>("fan_status");
  const motor = useSubscription<StatusNode>("motor_status");

  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  useEffect(() => {
    if (dht === undefined && camera === undefined) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLastUpdated(Date.now());
  }, [dht, camera]);

  return {
    loading: dht === undefined || tracker === undefined,
    temperature: dht?.temperature ?? null,
    humidity: dht?.humidity ?? null,
    bodyTemp: camera ? Math.round(camera.bodyTemp * 10) / 10 : null,
    roomTemp: camera ? Math.round(camera.roomTemp * 10) / 10 : null,
    day: tracker?.daysLeft ?? null,
    startDate: tracker?.startDate ?? null,
    bulb: bulb?.status ?? null,
    fan: fan?.status ?? null,
    motor: motor?.status ?? null,
    lastUpdated,
  };
}
