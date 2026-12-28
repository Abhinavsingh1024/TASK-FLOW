import { useEffect, useState } from 'react';

/**
 * Safely persists state in browser localStorage with JSON serialization,
 * optional runtime validation, and graceful fallback on missing or corrupt data.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate?: (value: unknown) => value is T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const rawItem = window.localStorage.getItem(key);
      if (rawItem === null) {
        return initialValue;
      }

      const parsed: unknown = JSON.parse(rawItem);
      if (validate && !validate(parsed)) {
        return initialValue;
      }

      return parsed as T;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage quota or private-browsing errors without crashing the UI.
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
