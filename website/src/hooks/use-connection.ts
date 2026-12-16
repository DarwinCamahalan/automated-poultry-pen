"use client";

import { useEffect, useState } from "react";
import { getBackend } from "@/lib/data";

/** True while the browser is connected to the database. */
export function useConnection(): boolean {
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    getBackend().then((backend) => {
      if (!cancelled) stop = backend.onConnection(setConnected);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return connected;
}
