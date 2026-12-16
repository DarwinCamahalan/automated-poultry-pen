/**
 * Thermal frames recovered from this project's own GitHub README.
 *
 * Cloud Storage for Firebase stopped serving the bucket's files on the no-cost plan, so every
 * getDownloadURL answers 402 and the pen's real captures became unreachable. They were not lost:
 * the README written when the pen was running has screenshots of the dashboard and of the Images
 * Captured page attached to it, and those attachments are still served by GitHub. The frames below
 * were cut out of two of them.
 *
 * Every picture here is a real MLX90640 capture made by the pen in May 2023, not a drawing and not
 * a stand-in. They come back at the size they appear in those screenshots, which is why the ten
 * gallery frames are small: that is all the detail that survived. The dashboard frame is the
 * full-size one, with its axes and its colour bar.
 *
 * The file names match what the bucket still lists, so a listing entry can be matched to its
 * recovered picture by name.
 */

/**
 * The frame shown on the dashboard, day 14 at 04:56 AM.
 *
 * `latest.jpg` is the other option and is far larger, 784x600 against 256x200, because it was cut
 * out of the dashboard screenshot rather than a gallery tile. It is not used: it was taken when
 * the pen was almost uniformly cool, so it reads as a blue rectangle and shows none of what the
 * camera is for. This one has the chicks in it as distinct red shapes against the bedding, which
 * is the thing worth showing, so the detail lost to its size is worth paying. It is kept beside
 * it in case a sharper frame is ever wanted over a more legible one.
 */
export const RECOVERED_LATEST = "/recovered/day-14---0456-am.jpg";

const FRAMES: Record<string, string> = {
  "Day 13 - 07:10 AM.jpg": "/recovered/day-13---0710-am.jpg",
  "Day 13 - 08:28 AM.jpg": "/recovered/day-13---0828-am.jpg",
  "Day 14 - 02:24 AM.jpg": "/recovered/day-14---0224-am.jpg",
  "Day 14 - 04:56 AM.jpg": "/recovered/day-14---0456-am.jpg",
  "Day 14 - 08:26 AM.jpg": "/recovered/day-14---0826-am.jpg",
  "Day 14 - 11:58 AM.jpg": "/recovered/day-14---1158-am.jpg",
  "Day 14 - 12:51 PM.jpg": "/recovered/day-14---1251-pm.jpg",
  "Day 14 - 12:54 PM.jpg": "/recovered/day-14---1254-pm.jpg",
  "Day 16 - 01:30 PM.jpg": "/recovered/day-16---0130-pm.jpg",
  "Day 16 - 11:25 AM.jpg": "/recovered/day-16---1125-am.jpg",
};

/** The recovered picture for a capture the bucket will not serve, or null if none survived. */
export function recoveredFrame(fileName: string): string | null {
  return FRAMES[fileName] ?? null;
}

/** How many captures have a recovered picture. */
export const RECOVERED_COUNT = Object.keys(FRAMES).length;
