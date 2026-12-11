// The learner's photos (a paper sketch, the finished robot), saved ONLY in
// this browser. Nothing is uploaded.
//
// Photos are too big for localStorage, where progress is saved, so they go
// into IndexedDB: the browser's own storage for bigger things. Keeping them
// apart also means a full photo store can never stop progress from saving.
// When accounts arrive (Supabase), this is the one file to change.

import { useEffect, useState } from "react";

const DATABASE = "cairo-learn";
const STORE = "photos";

/** The longest side of a saved photo, in pixels. Smaller photos keep their size. */
const MAX_SIDE = 1000;

/** Which photo of a mission: the finished robot, or a Think card's, e.g. "think-idea". */
export type PhotoSlot = "checklist" | `think-${string}`;

/** A photo's name in the store, e.g. "d1-robot-performer/think-idea". */
const photoKey = (projectId: string, slot: PhotoSlot) => `${projectId}/${slot}`;

// --- Reading and writing IndexedDB ------------------------------------------

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DATABASE, 1);
    // Runs once per browser, the first time.
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Runs one action on the store, and waits until it is really saved.
async function withStore<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(STORE, mode);
      const request = action(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error); // e.g. storage is full
    });
  } finally {
    database.close();
  }
}

// Components showing a photo, told when one changes.
const listeners = new Set<(key: string) => void>();

// --- What components use ----------------------------------------------------

/**
 * Makes a small copy of a picture, ready to save. The copy is drawn again
 * from scratch, so hidden details in the original file, such as the place
 * where it was taken, are left behind. Fails if the browser can't open the
 * picture.
 */
export async function shrinkPhoto(file: Blob): Promise<Blob> {
  // "from-image": turn the picture the way the camera was held.
  const picture = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, MAX_SIDE / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));

  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser can't draw pictures");
  // A white page first: JPEG has no see-through parts, and would turn them black.
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (copy) => (copy ? resolve(copy) : reject(new Error("The picture couldn't be copied"))),
      "image/jpeg",
      0.8,
    );
  });
}

/** Saves a photo, in place of the one before. Fails if the browser has no room. */
export async function savePhoto(projectId: string, slot: PhotoSlot, photo: Blob): Promise<void> {
  const key = photoKey(projectId, slot);
  await withStore("readwrite", (store) => store.put(photo, key));
  listeners.forEach((listener) => listener(key));
}

/** Deletes a photo for good. */
export async function removePhoto(projectId: string, slot: PhotoSlot): Promise<void> {
  const key = photoKey(projectId, slot);
  await withStore("readwrite", (store) => store.delete(key));
  listeners.forEach((listener) => listener(key));
}

/** "none" also covers a photo added on another device, or storage that is blocked. */
type PhotoState = { status: "loading" | "none" } | { status: "ready"; url: string };

/** A saved photo, as an address for <img src>. It follows every change. */
export function usePhoto(projectId: string, slot: PhotoSlot): PhotoState {
  const [photo, setPhoto] = useState<PhotoState>({ status: "loading" });

  useEffect(() => {
    const key = photoKey(projectId, slot);
    let url: string | undefined; // a temporary address for the picture in memory
    let stopped = false;

    async function load() {
      const saved = await withStore<Blob | undefined>("readonly", (store) => store.get(key)).catch(() => undefined);
      if (stopped) return;
      const before = url;
      url = saved && URL.createObjectURL(saved);
      setPhoto(url ? { status: "ready", url } : { status: "none" });
      if (before) URL.revokeObjectURL(before); // give the memory back
    }

    const onChange = (changed: string) => {
      if (changed === key) load();
    };
    load();
    listeners.add(onChange);
    return () => {
      stopped = true;
      listeners.delete(onChange);
      if (url) URL.revokeObjectURL(url);
    };
  }, [projectId, slot]);

  return photo;
}
