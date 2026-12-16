/** Local-only fake sensor scenarios, picked with ?mock=ok|cold|heat. */
export type ScenarioName = "ok" | "cold" | "heat";

export interface Scenario {
  temperature: number;
  humidity: number;
  bodyTemp: number;
  bulb: "ON" | "OFF";
  fan: "ON" | "OFF";
  motor: string;
}

export const SCENARIOS: Record<ScenarioName, Scenario> = {
  ok: { temperature: 33.1, humidity: 56, bodyTemp: 40, bulb: "OFF", fan: "OFF", motor: "OFF" },
  cold: { temperature: 30.2, humidity: 38, bodyTemp: 37.8, bulb: "ON", fan: "OFF", motor: "Closing Cover" },
  heat: { temperature: 35.4, humidity: 74, bodyTemp: 42.3, bulb: "OFF", fan: "ON", motor: "Opening Cover" },
};

export function currentScenario(): ScenarioName {
  if (typeof window === "undefined") return "ok";
  const name = new URLSearchParams(window.location.search).get("mock");
  return name === "cold" || name === "heat" ? name : "ok";
}
