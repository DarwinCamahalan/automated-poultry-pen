/** Draws a fake 32x24 MLX90640-style frame. Local development only. */
type Stop = [number, [number, number, number]];

const PALETTES: Record<number, Stop[]> = {
  // 1 seismic, 2 grey, 3 hot (reversed), 4 greens (reversed): same ids the Pi reads from image_color/color.
  1: [[0, [0, 0, 76]], [0.25, [0, 60, 220]], [0.5, [240, 240, 255]], [0.75, [255, 80, 60]], [1, [128, 0, 0]]],
  2: [[0, [10, 10, 10]], [1, [245, 245, 245]]],
  3: [[0, [255, 255, 255]], [0.4, [255, 220, 120]], [0.7, [255, 120, 0]], [1, [20, 0, 0]]],
  4: [[0, [240, 252, 236]], [0.5, [100, 190, 110]], [1, [0, 68, 27]]],
};

function colour(stops: Stop[], t: number): [number, number, number] {
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const [a, ca] = stops[i - 1];
      const [b, cb] = stops[i];
      const k = (t - a) / (b - a);
      return [0, 1, 2].map((j) => Math.round(ca[j] + (cb[j] - ca[j]) * k)) as [number, number, number];
    }
  }
  return stops[stops.length - 1][1];
}

const BLOBS: Array<[number, number, number]> = [
  [7, 9, 3.2], [15, 14, 3.6], [24, 8, 3], [22, 17, 2.6], [10, 18, 2.4],
];

/** Frames are deterministic, so the same request never needs drawing twice. */
const cache = new Map<string, string>();

export function thermalFrame(palette: number, phase: number, size = 14): string {
  const key = `${palette}:${phase}:${size}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;

  const [W, H] = [32, 24];
  // The sensor is 32x24. Paint it at that size into a pixel buffer, then let
  // the canvas blow it up in one step. Filling 768 rectangles one at a time
  // and doing it for every frame of the gallery cost more than the whole rest
  // of the page put together on a throttled phone.
  const source = document.createElement("canvas");
  source.width = W;
  source.height = H;
  const sctx = source.getContext("2d");
  if (!sctx) return "";

  const frame = sctx.createImageData(W, H);
  const stops = PALETTES[palette] ?? PALETTES[1];
  const drift = Math.sin(phase / 3) * 0.4;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let v = 0.2 + 0.03 * Math.sin((x + phase) / 5) + 0.02 * Math.cos(y / 4);
      for (const [bx, by, r] of BLOBS) {
        const d = Math.hypot(x - (bx + drift), y - by);
        v += Math.max(0, 1 - d / r) * 0.7;
      }
      const [r, g, b] = colour(stops, Math.min(1, v));
      const i = (y * W + x) * 4;
      frame.data[i] = r;
      frame.data[i + 1] = g;
      frame.data[i + 2] = b;
      frame.data[i + 3] = 255;
    }
  }
  sctx.putImageData(frame, 0, 0);

  const canvas = document.createElement("canvas");
  canvas.width = W * size;
  canvas.height = H * size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  // Nearest neighbour: the original drew hard sensor cells, not a blur.
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);

  const url = canvas.toDataURL("image/jpeg", 0.85);
  cache.set(key, url);
  return url;
}
