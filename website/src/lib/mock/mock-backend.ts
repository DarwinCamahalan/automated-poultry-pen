import type { Backend, CapturedImage } from "../data/types";
import { buildHistory, HOURS } from "./history";
import { currentScenario, SCENARIOS } from "./scenarios";
import { thermalFrame } from "./thermal";

const DAY = 6;
const HISTORY_DAYS = 14;

type Listener = (value: unknown) => void;

/** In-memory stand-in for Firebase. Nothing is sent over the network. */
export function createMockBackend(): Backend {
  const scenario = SCENARIOS[currentScenario()];
  const history = buildHistory(HISTORY_DAYS);
  const start = new Date();
  start.setDate(start.getDate() - (DAY - 1));

  const today: Record<string, unknown> = {};
  const todayHumidity: Record<string, unknown> = {};
  const nowHour = Math.max(1, Math.min(HOURS.length, new Date().getHours() - 7));
  HOURS.slice(0, Math.max(nowHour, 8)).forEach((label) => {
    const t = (history.temperatures[DAY] as Record<string, { dht_temperature: number; camera_temperature: number }>)[label];
    const h = (history.humidity[DAY] as Record<string, { humidity: number }>)[label];
    today[label] = { dht_temperature: t.dht_temperature, camera_temperature: t.camera_temperature };
    todayHumidity[label] = { dht_humidity: h.humidity };
  });

  const store: Record<string, unknown> = {
    dht_sensor: { temperature: scenario.temperature, humidity: scenario.humidity },
    camera_sensor: { bodyTemp: scenario.bodyTemp, roomTemp: scenario.temperature - 0.7 },
    day_tracker: { daysLeft: DAY, startDate: start.toISOString().slice(0, 10) },
    bulb_status: { status: scenario.bulb },
    fan_status: { status: scenario.fan },
    motor_status: { status: scenario.motor },
    image_color: { color: 1 },
    line_chart: today,
    line_chart_humidity: todayHumidity,
    line_chart_meta: { date: new Date().toLocaleDateString() },
    manual_edit_line_graph: history,
  };

  const listeners = new Map<string, Set<Listener>>();
  const get = (path: string) =>
    path.split("/").filter(Boolean).reduce<unknown>((o, k) => (o == null ? o : (o as Record<string, unknown>)[k]), store) ?? null;
  const emit = (path: string) => {
    listeners.forEach((set, p) => {
      if (p.startsWith(path) || path.startsWith(p)) set.forEach((cb) => cb(get(p)));
    });
  };
  const put = (path: string, value: unknown) => {
    const keys = path.split("/").filter(Boolean);
    let node = store as Record<string, unknown>;
    keys.slice(0, -1).forEach((k) => (node = (node[k] = node[k] ?? {}) as Record<string, unknown>));
    if (value === null) delete node[keys[keys.length - 1]];
    else node[keys[keys.length - 1]] = value;
    emit(path);
  };

  // A little life: readings drift around the scenario values.
  if (typeof window !== "undefined") {
    let tick = 0;
    window.setInterval(() => {
      tick++;
      const jitter = (n: number, amp: number) => Math.round((n + Math.sin(tick / 2) * amp) * 10) / 10;
      put("dht_sensor", { temperature: jitter(scenario.temperature, 0.2), humidity: Math.round(jitter(scenario.humidity, 1)) });
      put("camera_sensor", { bodyTemp: jitter(scenario.bodyTemp, 0.15), roomTemp: jitter(scenario.temperature - 0.7, 0.2) });
    }, 3000);
  }

  const palette = () => ((get("image_color/color") as number) ?? 1);
  const images: CapturedImage[] = Array.from({ length: 28 }, (_, i) => {
    const day = Math.floor(i / 4) + 1;
    const time = ["9:00 AM", "12:00 PM", "3:00 PM", "6:00 PM"][i % 4];
    return { url: "", fileName: `Day ${day} - ${time}.jpg`, day, time };
  });

  return {
    subscribe(path, onData) {
      if (!listeners.has(path)) listeners.set(path, new Set());
      const cb = onData as Listener;
      listeners.get(path)!.add(cb);
      window.setTimeout(() => cb(get(path)), 20);
      return () => listeners.get(path)?.delete(cb);
    },
    async read<T>(path: string) {
      return get(path) as T | null;
    },
    async write(path, value) {
      put(path, value);
    },
    onConnection(onChange) {
      window.setTimeout(() => onChange(true), 20);
      return () => {};
    },
    async latestImageUrl() {
      return thermalFrame(palette(), Math.floor(Date.now() / 4000));
    },
    async listCapturedImages() {
      // The gallery paints 12 of these at a time and the frames are drawn here
      // in the browser, so each one is only rendered the first time something
      // actually reads its url. Drawing all 28 up front was the slowest thing
      // on the page.
      return images.map((image, i) => {
        const entry = { ...image } as CapturedImage;
        let url: string | undefined;
        Object.defineProperty(entry, "url", {
          enumerable: true,
          get: () => (url ??= thermalFrame((i % 4) + 1 === 4 ? 3 : 1, i * 2, 16)),
        });
        return entry;
      });
    },
  };
}
