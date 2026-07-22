const DB_NAME = "beagro-experience";
const STORE_NAME = "progress";
const KEY = "current";
const LOCAL_KEY = "beagro-progress";

export type Progress = {
  currentSlide: number;
  completedSlides: string[];
  quizAnswers: Record<string, number>;
};

export const defaultProgress: Progress = {
  currentSlide: 0,
  completedSlides: [],
  quizAnswers: {}
};

const openDb = (): Promise<IDBDatabase> =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });

export async function loadProgress(): Promise<Progress> {
  if (typeof window === "undefined") return defaultProgress;

  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const request = tx.objectStore(STORE_NAME).get(KEY);
      request.onsuccess = () => resolve((request.result as Progress) ?? readLocal());
      request.onerror = () => resolve(readLocal());
    });
  } catch {
    return readLocal();
  }
}

export async function saveProgress(progress: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LOCAL_KEY, JSON.stringify(progress));

  try {
    const db = await openDb();
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(progress, KEY);
  } catch {
    // LocalStorage already persisted the state as a resilient fallback.
  }
}

function readLocal(): Progress {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? { ...defaultProgress, ...JSON.parse(raw) } : defaultProgress;
  } catch {
    return defaultProgress;
  }
}
