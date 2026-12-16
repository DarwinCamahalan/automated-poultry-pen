"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getBackend } from "@/lib/data";
import { useSubscription } from "./use-subscription";

export interface PaletteOption {
  id: number;
  label: string;
}

/** Ids match what the Pi reads from image_color/color. */
export const PALETTES: PaletteOption[] = [
  { id: 1, label: "Seismic" },
  { id: 2, label: "Grey" },
  { id: 3, label: "Hot" },
  { id: 4, label: "Green" },
];

const NOTICE_MS = 25_000;

/** Reads and changes the colour map the Pi uses when it renders the thermal image. */
export function useThermalPalette() {
  const stored = useSubscription<number>("image_color/color");
  const [changing, setChanging] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const select = useCallback(async (id: number) => {
    setChanging(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setChanging(false), NOTICE_MS);
    try {
      const backend = await getBackend();
      await backend.write("image_color/color", id);
    } catch (error) {
      console.error("Error updating colour map:", error);
      setChanging(false);
    }
  }, []);

  return { selected: stored ?? null, changing, select };
}
