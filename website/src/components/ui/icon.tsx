import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The one icon system for the console: lucide (ISC licence), drawn on its own
 * 24 px grid.
 *
 * `absoluteStrokeWidth` keeps the drawn stroke at 2 px whatever box the glyph
 * sits in, so a 16 px icon beside a label and a 32 px device icon read at the
 * same weight. Before this, boxes ran 14 px to 36 px at a fixed grid stroke,
 * which rendered anywhere between 1.17 px and 2.4 px of actual line.
 *
 * Three sizes, nothing in between:
 *   sm  16  inline with small text
 *   md  20  controls, status, navigation
 *   lg  32  the device cards
 */
export const ICON_SIZES = { sm: 16, md: 20, lg: 32 } as const;
export type IconSize = keyof typeof ICON_SIZES;

export interface IconProps extends Omit<LucideProps, "size" | "ref" | "strokeWidth" | "absoluteStrokeWidth"> {
  /** The lucide glyph to draw. */
  as: LucideIcon;
  size?: IconSize;
}

/**
 * Decorative by default: icons here always sit beside their own label, so they
 * are hidden from assistive technology unless a label is passed explicitly.
 */
export function Icon({ as: Glyph, size = "md", className, ...props }: IconProps) {
  const labelled = props["aria-label"] !== undefined;
  return (
    <Glyph
      size={ICON_SIZES[size]}
      strokeWidth={2}
      absoluteStrokeWidth
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      focusable={false}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
