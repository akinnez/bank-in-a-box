// hooks/use-local-storage.ts
"use client";

import { useSyncExternalStore, useMemo } from "react";
import { createLocalStorageStore } from "@/lib/local-storage";

export function useLocalStorage<T>(
  key: string,
  defaultValue: T
) {
  const store = useMemo(
    () => createLocalStorageStore<T>(key, defaultValue),
    [key]
  );

  const value = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    () => defaultValue
  );

  return {
    value,
    set: store.set.bind(store),
    remove: store.remove.bind(store),
  };
}
