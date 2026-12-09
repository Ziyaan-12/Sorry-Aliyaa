import { useEffect, useState } from 'react'

/**
 * Persists React state in localStorage with safe JSON serialization.
 */
export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) {
        return JSON.parse(raw) as T
      }
    } catch {
      // Fallback gracefully when storage is unavailable or corrupted.
    }
    return initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore quota errors so UI remains responsive.
    }
  }, [key, value])

  return [value, setValue] as const
}
