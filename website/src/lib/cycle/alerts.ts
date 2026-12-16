import { BODY_TEMPERATURE, phaseForDay } from "./targets";

export type AlertLevel = "danger" | "warning" | "info";
export type AlertKind = "cold" | "heat" | "dry" | "damp" | "offline" | "motor";

export interface Alert {
  id: string;
  kind: AlertKind;
  level: AlertLevel;
  title: string;
  detail: string;
}

export interface AlertInput {
  day: number | null;
  temperature: number | null;
  humidity: number | null;
  bodyTemp: number | null;
  connected: boolean;
  /** Motor status text, "OFF" when idle. */
  motor: string | null;
}

/** Builds the list of active cold/heat stress and humidity alerts. */
export function buildAlerts(input: AlertInput): Alert[] {
  const alerts: Alert[] = [];
  const { day, temperature, humidity, bodyTemp, connected, motor } = input;

  if (!connected) {
    alerts.push({
      id: "offline",
      kind: "offline",
      level: "warning",
      title: "Connection lost",
      detail: "Readings may be out of date until the connection returns.",
    });
  }

  if (motor && motor !== "OFF") {
    alerts.push({
      id: "motor",
      kind: "motor",
      level: "info",
      title: "Information",
      detail: `Stepper Motor is now ${motor.replace(/\.$/, "")}.`,
    });
  }

  if (bodyTemp !== null) {
    if (bodyTemp < BODY_TEMPERATURE.coldBelow) {
      alerts.push({
        id: "body-cold",
        kind: "cold",
        level: "danger",
        title: "Cold Stress",
        detail: `Average body temp is ${bodyTemp} °C, below ${BODY_TEMPERATURE.coldBelow}.`,
      });
    } else if (bodyTemp > BODY_TEMPERATURE.heatAbove) {
      alerts.push({
        id: "body-heat",
        kind: "heat",
        level: "danger",
        title: "Heat Stress",
        detail: `Average body temp is ${bodyTemp} °C, above ${BODY_TEMPERATURE.heatAbove}.`,
      });
    }
  }

  if (day !== null && temperature !== null) {
    const { temperature: band } = phaseForDay(day);
    if (temperature < band.min) {
      alerts.push({
        id: "air-cold",
        kind: "cold",
        level: "warning",
        title: "Pen temperature is low",
        detail: `${temperature} °C is below the ${band.min}-${band.max} °C target for day ${day}.`,
      });
    } else if (temperature > band.max) {
      alerts.push({
        id: "air-heat",
        kind: "heat",
        level: "warning",
        title: "Pen temperature is high",
        detail: `${temperature} °C is above the ${band.min}-${band.max} °C target for day ${day}.`,
      });
    }
  }

  if (day !== null && humidity !== null) {
    const { humidity: band } = phaseForDay(day);
    if (humidity < band.min) {
      alerts.push({
        id: "dry",
        kind: "dry",
        level: "info",
        title: "Humidity LOW",
        detail: `${humidity} % is below the ${band.min}-${band.max} % range for day ${day}.`,
      });
    } else if (humidity > band.max) {
      alerts.push({
        id: "damp",
        kind: "damp",
        level: "info",
        title: "Humidity HIGH",
        detail: `${humidity} % is above the ${band.min}-${band.max} % range for day ${day}.`,
      });
    }
  }

  return alerts;
}
