/**
 * Target ranges per day of the brooding cycle. The temperature band is the one the
 * Raspberry Pi controller uses (hardware/app.py), the humidity band is the one the
 * original website listed.
 */
export interface Range {
  min: number;
  max: number;
}

export interface Phase {
  id: "early" | "middle" | "late";
  days: string;
  temperature: Range;
  humidity: Range;
}

export const PHASES: Phase[] = [
  { id: "early", days: "1-3", temperature: { min: 33, max: 34 }, humidity: { min: 30, max: 50 } },
  { id: "middle", days: "4-7", temperature: { min: 32, max: 34 }, humidity: { min: 40, max: 70 } },
  { id: "late", days: "8-14", temperature: { min: 29, max: 31 }, humidity: { min: 50, max: 70 } },
];

/** Average body temperature thresholds read from the infrared camera. */
export const BODY_TEMPERATURE = { coldBelow: 39, heatAbove: 41 } as const;

export const CYCLE_LENGTH = 14;

export function phaseForDay(day: number): Phase {
  if (day <= 3) return PHASES[0];
  if (day <= 7) return PHASES[1];
  return PHASES[2];
}

export function inRange(value: number, range: Range): boolean {
  return value >= range.min && value <= range.max;
}
