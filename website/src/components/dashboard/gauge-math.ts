export const START_ANGLE = 150;
export const SWEEP = 240;

export function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const a = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

/** Fraction (0..1) of the dial that a value occupies, clamped. */
export function fraction(value: number, min: number, max: number): number {
  return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

export function arcPath(cx: number, cy: number, r: number, fromFraction: number, toFraction: number): string {
  const start = polar(cx, cy, r, START_ANGLE + SWEEP * fromFraction);
  const end = polar(cx, cy, r, START_ANGLE + SWEEP * toFraction);
  const large = (toFraction - fromFraction) * SWEEP > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}
