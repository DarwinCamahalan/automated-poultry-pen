/**
 * The console's mark, drawn in the project's own colours: the pen's #0d1117,
 * the MLX thermal pink for the comb, the bulb yellow for the beak and the ON
 * green for the live dot. Inline so it costs no request and stays sharp at any
 * resolution. Decorative: the wordmark beside it carries the name.
 *
 * The same geometry is in public/icon.svg for the browser tab.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden focusable="false" className={className}>
      <rect width="512" height="512" rx="112" fill="#0d1117" />
      <circle cx="198" cy="166" r="36" fill="#ff6384" />
      <circle cx="250" cy="146" r="33" fill="#ff6384" />
      <circle cx="298" cy="168" r="29" fill="#ff6384" />
      <circle cx="338" cy="334" r="28" fill="#ff6384" />
      <circle cx="240" cy="272" r="106" fill="#f0f3f6" />
      <path d="M338 256 L420 284 L338 312 Z" fill="#fffd58" />
      <circle cx="274" cy="246" r="19" fill="#0d1117" />
      <circle cx="402" cy="400" r="38" fill="#00de00" />
    </svg>
  );
}
