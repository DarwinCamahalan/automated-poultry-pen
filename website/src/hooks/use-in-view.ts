"use client";

import { useEffect, useRef, useState } from "react";

/**
 * True once the element has come within `rootMargin` of the viewport, and true
 * from then on. Used to hold heavy work back until something is about to be
 * looked at.
 *
 * Falls back to true where IntersectionObserver is missing, so nothing is ever
 * hidden by this.
 */
export function useInView<T extends Element>(rootMargin = "320px") {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (seen || !node) return;
    if (typeof IntersectionObserver === "undefined") {
      // Nothing to subscribe to: show it on the next tick rather than
      // re-rendering straight out of the effect body.
      const id = setTimeout(() => setSeen(true), 0);
      return () => clearTimeout(id);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [seen, rootMargin]);

  return { ref, seen };
}
