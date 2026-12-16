/** Shapes stored in the Firebase Realtime Database by the Raspberry Pi. */
export interface DhtReading {
  temperature: number;
  humidity: number;
}

export interface CameraReading {
  /** Temperature of the centre pixel (the chick being tracked), in degrees C. */
  bodyTemp: number;
  /** Mean of the whole thermal frame, in degrees C. */
  roomTemp: number;
}

export interface DayTracker {
  /** Day of the cycle (the Pi names it daysLeft but counts days since the start). */
  daysLeft: number;
  startDate: string;
}

export interface StatusNode {
  /** "OFF", "ON", or for the motor "Opening Cover" / "Closing Cover". */
  status: string;
}

export type Unsubscribe = () => void;

export interface CapturedImage {
  /** null when the stored file itself cannot be served, see listCapturedImages. */
  url: string | null;
  fileName: string;
  day: number;
  time: string;
  /** true when url points at a copy recovered from the README rather than at the bucket. */
  recovered?: boolean;
}

/**
 * The only surface the UI talks to. A Firebase implementation is used in production,
 * and a small in-memory one when NEXT_PUBLIC_DATA_SOURCE=mock (local development).
 */
export interface Backend {
  subscribe<T = unknown>(path: string, onData: (value: T | null) => void): Unsubscribe;
  read<T = unknown>(path: string): Promise<T | null>;
  write(path: string, value: unknown): Promise<void>;
  onConnection(onChange: (connected: boolean) => void): Unsubscribe;
  /** URL of the latest thermal frame. */
  latestImageUrl(): Promise<string>;
  listCapturedImages(): Promise<CapturedImage[]>;
}
