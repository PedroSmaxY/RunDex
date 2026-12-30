// Persistent IndexedDB cache layer with an in-memory fallback
const DB_NAME = 'pokeroute-planner-cache';
const STORE_NAME = 'responses';
const DB_VERSION = 1;
const DEFAULT_TTL_MS = 1000 * 60 * 60 * 24 * 14; // 14 days

interface CacheRecord<T> {
  key: string;
  value: T;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheRecord<unknown>>();
let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

export async function getCached<T>(key: string): Promise<T | null> {
  const mem = memoryCache.get(key) as CacheRecord<T> | undefined;
  if (mem && mem.expiresAt > Date.now()) return mem.value;

  const db = await openDatabase();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const record = req.result as CacheRecord<T> | undefined;
        if (!record || record.expiresAt <= Date.now()) {
          resolve(null);
          return;
        }
        memoryCache.set(key, record);
        resolve(record.value);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function setCached<T>(
  key: string,
  value: T,
  ttlMs: number = DEFAULT_TTL_MS,
): Promise<void> {
  const record: CacheRecord<T> = {
    key,
    value,
    expiresAt: Date.now() + ttlMs,
  };
  memoryCache.set(key, record);

  const db = await openDatabase();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}
