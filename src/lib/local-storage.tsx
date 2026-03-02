// lib/local-storage-store.ts
type Listener = () => void;

export class LocalStorageStore<T> {
  private key: string;
  private defaultValue: T;
  private listeners = new Set<Listener>();

  // ✅ CACHE HERE
  private snapshot: T;

  constructor(key: string, defaultValue: T) {
    this.key = key;
    this.defaultValue = defaultValue;

    this.snapshot = this.read();

    if (typeof window !== "undefined") {
      window.addEventListener("storage", this.onStorage);
    }
  }

  private read(): T {
    if (typeof window === "undefined") return this.defaultValue;

    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : this.defaultValue;
    } catch {
      return this.defaultValue;
    }
  }

  private onStorage = (e: StorageEvent) => {
    if (e.key !== this.key) return;

    this.snapshot = this.read(); // ✅ update cache
    this.emit();
  };

  private emit() {
    this.listeners.forEach((l) => l());
  }

  // ✅ RETURNS CACHED VALUE
  getSnapshot = () => this.snapshot;

  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  set(value: T | ((prev: T) => T)) {
    if (typeof window === "undefined") return;

    const next = value instanceof Function ? value(this.snapshot) : value;

    localStorage.setItem(this.key, JSON.stringify(next));

    this.snapshot = next; // ✅ update cache
    this.emit();
  }

  remove() {
    if (typeof window === "undefined") return;

    localStorage.removeItem(this.key);
    this.snapshot = this.defaultValue; // ✅ update cache
    this.emit();
  }
}

export function createLocalStorageStore<T>(key: string, defaultValue: T) {
  return new LocalStorageStore<T>(key, defaultValue);
}
