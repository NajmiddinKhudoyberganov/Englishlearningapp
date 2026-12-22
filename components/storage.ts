import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useSyncExternalStore } from 'react';

// Barcha ekranlar bitta umumiy qiymatni ko'radi va u telefonda saqlanadi.
const cache = new Map<string, unknown>();
const loading = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

function load(key: string) {
  let task = loading.get(key);
  if (!task) {
    task = AsyncStorage.getItem(key)
      .then((raw) => {
        if (raw !== null) cache.set(key, JSON.parse(raw));
      })
      .catch(() => {})
      .then(notify);
    loading.set(key, task);
  }
  return task;
}

export function useStored<T>(key: string, initial: T) {
  const value = useSyncExternalStore(subscribe, () => (cache.has(key) ? (cache.get(key) as T) : initial));

  useEffect(() => {
    load(key);
  }, [key]);

  const setValue = useCallback(
    (update: (prev: T) => T) => {
      load(key).then(() => {
        const next = update(cache.has(key) ? (cache.get(key) as T) : initial);
        cache.set(key, next);
        notify();
        AsyncStorage.setItem(key, JSON.stringify(next)).catch(() => {});
      });
    },
    [key, initial]
  );

  return [value, setValue] as const;
}
