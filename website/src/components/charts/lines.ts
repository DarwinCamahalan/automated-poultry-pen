import type { SeriesLine } from "./types";

/** Same series names and colours as the original charts. */
export const TEMPERATURE_LINES: SeriesLine[] = [
  { key: "camera", name: "MLX90640 Temperature", colour: "var(--c-mlx)" },
  { key: "dht", name: "DHT11 Temperature", colour: "var(--c-dht)" },
];

export const HUMIDITY_LINES: SeriesLine[] = [{ key: "humidity", name: "DHT Sensor Humidity", colour: "var(--c-hum)" }];
