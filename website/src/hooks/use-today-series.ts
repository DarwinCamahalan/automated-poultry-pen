"use client";

import { useEffect, useState } from "react";
import { getBackend } from "@/lib/data";

export interface TodayPoint {
  label: string;
  dht?: number;
  camera?: number;
  humidity?: number;
}

type TempNode = Record<string, { dht_temperature?: number; camera_temperature?: number }>;
type HumidityNode = Record<string, { dht_humidity?: number }>;

const HOUR_MS = 60 * 60 * 1000;
const RESET_AFTER_HOUR = 9;

function stamp(date = new Date()): string {
  const h = date.getHours();
  return `${h % 12 || 12}:${String(date.getMinutes()).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

/** Minutes since midnight for "9:15 PM" so labels sort in time order. */
function minutesOf(label: string): number {
  const m = label.match(/(\d+):(\d+)\s([AP]M)/);
  if (!m) return Number.MAX_SAFE_INTEGER;
  return ((Number(m[1]) % 12) + (m[3] === "PM" ? 12 : 0)) * 60 + Number(m[2]);
}

/**
 * Today's readings, logged by the page itself into line_chart and line_chart_humidity as in the
 * original site. A reading is logged when the page opens and then once an hour. The old entries
 * are cleared once per day, after 9 AM, using a date marker in line_chart_meta.
 */
export function useTodaySeries() {
  const [points, setPoints] = useState<TodayPoint[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const refresh = async () => {
      const backend = await getBackend();
      const [temps, hums] = await Promise.all([
        backend.read<TempNode>("line_chart"),
        backend.read<HumidityNode>("line_chart_humidity"),
      ]);
      if (cancelled) return;
      const labels = new Set([...Object.keys(temps ?? {}), ...Object.keys(hums ?? {})]);
      const next = [...labels]
        .filter((label) => /\d+:\d+\s[AP]M/.test(label))
        .sort((a, b) => minutesOf(a) - minutesOf(b))
        .map((label) => ({
          label,
          dht: temps?.[label]?.dht_temperature,
          camera: temps?.[label]?.camera_temperature,
          humidity: hums?.[label]?.dht_humidity,
        }));
      setPoints(next);
      setReady(true);
    };

    const resetIfNewDay = async () => {
      const backend = await getBackend();
      const today = new Date().toLocaleDateString();
      const marker = await backend.read<string>("line_chart_meta/date");
      if (marker !== today && new Date().getHours() >= RESET_AFTER_HOUR) {
        await Promise.all([
          backend.write("line_chart", null),
          backend.write("line_chart_humidity", null),
          backend.write("line_chart_meta/date", today),
        ]);
      }
    };

    const logReading = async () => {
      const backend = await getBackend();
      const [camera, dht] = await Promise.all([
        backend.read<number>("camera_sensor/roomTemp"),
        backend.read<{ temperature?: number; humidity?: number }>("dht_sensor"),
      ]);
      const label = stamp();
      const writes: Promise<void>[] = [];
      if (camera !== null && dht?.temperature != null) {
        writes.push(
          backend.write(`line_chart/${label}/camera_temperature`, Math.round(camera)),
          backend.write(`line_chart/${label}/dht_temperature`, dht.temperature),
        );
      }
      if (dht?.humidity != null) writes.push(backend.write(`line_chart_humidity/${label}/dht_humidity`, dht.humidity));
      await Promise.all(writes);
    };

    /**
     * Nothing is written to the database unless a live sensor is actually reporting. The pen's
     * Raspberry Pi stopped after 2023, so dht_sensor no longer exists; without this guard the
     * page still cleared line_chart once a day and moved the marker in line_chart_meta, which
     * is writing to a record nobody is adding to any more.
     */
    const sensorReporting = async () => {
      const backend = await getBackend();
      const dht = await backend.read<{ temperature?: number; humidity?: number }>("dht_sensor");
      return dht?.temperature != null || dht?.humidity != null;
    };

    const cycle = async () => {
      try {
        if (await sensorReporting()) {
          await resetIfNewDay();
          await logReading();
        }
        await refresh();
      } catch (error) {
        console.error("Error updating today's chart:", error);
        if (!cancelled) setReady(true);
      }
    };

    cycle();
    const id = window.setInterval(cycle, HOUR_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  return { points, ready };
}
