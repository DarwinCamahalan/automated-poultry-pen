"use client";

import { useEffect, useState } from "react";
import { getBackend } from "@/lib/data";
import { RECOVERED_LATEST } from "@/lib/data/recovered-frames";

const REFRESH_MS = 2000;

/**
 * Polls for the latest thermal frame the Pi uploaded. When the bucket will not serve it the
 * backend answers with the frame recovered from the README instead, and `recorded` says so, so
 * the panel can drop its Live badge rather than put one over a capture from 2023.
 */
export function useThermalImage() {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const recorded = url !== null && url.startsWith(RECOVERED_LATEST);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const backend = await getBackend();
        const next = await backend.latestImageUrl();
        if (cancelled) return;
        setFailed(false);
        // Download URLs are stable, so a throwaway parameter forces the browser to refetch the frame.
        setUrl(next.startsWith("http") ? `${next}${next.includes("?") ? "&" : "?"}_=${Date.now()}` : next);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    load();
    const id = window.setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  return { url, failed, recorded };
}
