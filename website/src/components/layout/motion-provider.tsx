"use client";

import { MotionConfig } from "motion/react";

/**
 * The `prefers-reduced-motion` block in globals.css only reaches CSS
 * animations and transitions. The dials, the alert list and the colour-map
 * notice are driven from JavaScript, so they need telling separately.
 * `reducedMotion="user"` makes every motion component here follow the same
 * system setting.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
