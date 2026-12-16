"use client";

import { useEffect, useState } from "react";
import { getBackend, type CapturedImage } from "@/lib/data";

/** The training images the Pi stores in images_for_AI, oldest day first. */
export function useCapturedImages() {
  const [images, setImages] = useState<CapturedImage[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    getBackend()
      .then((backend) => backend.listCapturedImages())
      .then((list) => {
        if (cancelled) return;
        setImages(list);
        setState("ready");
      })
      .catch((error) => {
        console.error("Error fetching image URLs:", error);
        if (!cancelled) setState("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { images, state };
}
