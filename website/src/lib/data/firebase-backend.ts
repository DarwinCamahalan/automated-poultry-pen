import { initializeApp, getApps } from "firebase/app";
import { getDatabase, onValue, ref, get, set } from "firebase/database";
import { getStorage, ref as storageRef, getDownloadURL, listAll } from "firebase/storage";
import { firebaseConfig } from "./firebase-config";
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
    latestImageUrl() {
      return getDownloadURL(storageRef(storage, "image_capture.jpg"));
    },
    /**
     * Listing the bucket still works, but Cloud Storage for Firebase stopped serving the files
     * themselves on this project's no-cost plan, so every getDownloadURL answers 402. Letting that
     * reject threw the whole list away and the page showed nothing at all. The record of what the
     * pen captured is real and worth keeping, so a file that cannot be served comes back with a
     * null url and the page says why rather than failing.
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
          return { url, fileName, day: Number(day[1]), time: time[1] };
        }),
      );
      return items
        .filter((i): i is CapturedImage => i !== null)
        .sort((a, b) => a.day - b.day || a.fileName.localeCompare(b.fileName));
    },
  };
}
