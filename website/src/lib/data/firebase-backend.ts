import { initializeApp, getApps } from "firebase/app";
import { getDatabase, onValue, ref, get, set } from "firebase/database";
import { getStorage, ref as storageRef, getDownloadURL, listAll } from "firebase/storage";
import { firebaseConfig } from "./firebase-config";
import { RECOVERED_LATEST, recoveredFrame } from "./recovered-frames";
import type { Backend, CapturedImage } from "./types";

export function createFirebaseBackend(): Backend {
  const app = getApps()[0] ?? initializeApp(firebaseConfig);
  const db = getDatabase(app);
  const storage = getStorage(app);

  return {
    subscribe(path, onData) {
      return onValue(ref(db, path), (snap) => onData(snap.val()));
    },
    async read(path) {
      return (await get(ref(db, path))).val();
    },
    write(path, value) {
      return set(ref(db, path), value);
    },
    onConnection(onChange) {
      return onValue(ref(db, ".info/connected"), (snap) => onChange(snap.val() === true));
    },
    /**
     * The live frame first. When the bucket refuses it, the dashboard falls back to the full-size
     * capture recovered from the README rather than showing an empty box, and says it is recorded.
     */
    async latestImageUrl() {
      return getDownloadURL(storageRef(storage, "image_capture.jpg")).catch(() => RECOVERED_LATEST);
    },
    /**
     * Listing the bucket still works, but Cloud Storage for Firebase stopped serving the files
     * themselves on this project's no-cost plan, so every getDownloadURL answers 402. Letting that
     * reject threw the whole list away and the page showed nothing at all. The record of what the
     * pen captured is real and worth keeping, so a file that cannot be served comes back with a
     * null url and the page says why rather than failing. Ten of them survived as attachments on
     * the project's own README and are served from the app itself, see recovered-frames.ts.
     */
    async listCapturedImages() {
      const result = await listAll(storageRef(storage, "images_for_AI"));
      const items = await Promise.all(
        result.items.map(async (item): Promise<CapturedImage | null> => {
          const fileName = decodeURIComponent(item.name).split("/").pop()!.split("?")[0];
          const day = fileName.match(/Day (\d+)/);
          const time = fileName.match(/(\d+:\d+\s[AP]M)/);
          if (!day || !time) return null;
          const url = await getDownloadURL(item).catch(() => null);
          const fallback = url ? null : recoveredFrame(fileName);
          return { url: url ?? fallback, fileName, day: Number(day[1]), time: time[1], recovered: fallback !== null };
        }),
      );
      return items
        .filter((i): i is CapturedImage => i !== null)
        /**
         * The captures that still have a picture come first, then the rest in the order the pen
         * made them. Only ten of the ninety-three survived, scattered over days 13 to 16, so
         * either chronological direction opened the gallery on pages of empty tiles. Every tile
         * still carries its own day and time, and the banner above says how many have no picture,
         * so nothing about the record is hidden by showing the ones that can be seen first.
         */
        .sort((a, b) => Number(b.url !== null) - Number(a.url !== null) || a.day - b.day || a.fileName.localeCompare(b.fileName));
    },
  };
}
