import { phaseForDay } from "../cycle/targets";

export const HOURS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM", "12:00 AM",
];

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Deterministic fake history in the same shape as manual_edit_line_graph. */
export function buildHistory(days: number) {
  const temperatures: Array<unknown> = [null];
  const humidity: Array<unknown> = [null];
  for (let day = 1; day <= days; day++) {
    const rand = rng(day * 97);
    const { temperature, humidity: hum } = phaseForDay(day);
    const midT = (temperature.min + temperature.max) / 2;
    const midH = (hum.min + hum.max) / 2;
    const t: Record<string, unknown> = {};
    const h: Record<string, unknown> = {};
    HOURS.forEach((label, i) => {
      const wave = Math.sin((i / 15) * Math.PI * 1.6 + day);
      const dht = Math.round((midT + wave * 1.1 + (rand() - 0.5) * 1.1) * 10) / 10;
      t[label] = { dht_temperature: dht, camera_temperature: Math.round((dht - 0.6 + (rand() - 0.5)) * 10) / 10 };
      h[label] = { humidity: Math.round(midH + wave * 7 + (rand() - 0.5) * 6) };
    });
    temperatures.push(t);
    humidity.push(h);
  }
  return { temperatures, humidity };
}
