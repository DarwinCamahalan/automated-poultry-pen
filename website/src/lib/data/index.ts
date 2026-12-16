import type { Backend } from "./types";

let cached: Promise<Backend> | null = null;

/** Resolves the data backend once. Client-side only. */
export function getBackend(): Promise<Backend> {
  if (!cached) {
    cached =
      process.env.NEXT_PUBLIC_DATA_SOURCE === "mock"
        ? import("../mock/mock-backend").then((m) => m.createMockBackend())
        : import("./firebase-backend").then((m) => m.createFirebaseBackend());
  }
  return cached;
}

/**
 * Start resolving the backend the moment this module runs in the browser.
 * Every page imports it, so the backend's chunk is fetched alongside
 * hydration rather than waiting for the first subscription effect to ask for
 * it, which put a whole extra round trip in front of the first reading.
 */
if (typeof window !== "undefined") void getBackend();

export const isMockData = process.env.NEXT_PUBLIC_DATA_SOURCE === "mock";
export type * from "./types";
