"use client";

import { useEffect, useState } from "react";
import { getBackend } from "@/lib/data";

/** Subscribes to a Realtime Database path. Returns undefined until the first value arrives. */
export function useSubscription<T>(path: string): T | null | undefined {
  const [value, setValue] = useState<T | null | undefined>(undefined);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    getBackend().then((backend) => {
      if (cancelled) return;
      stop = backend.subscribe<T>(path, (next) => setValue(next));
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [path]);

  return value;
}
