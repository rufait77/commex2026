import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Persist immutable state to localStorage. Reads are guarded so corrupt or
 * unavailable storage falls back to the provided initial value rather than throwing.
 */
export function useLocalStorage<T>(
  key: string,
  initial: T,
  revive: (raw: unknown) => T = (raw) => raw as T,
): [T, (next: T | ((prev: T) => T)) => void, () => void] {
  const reviveRef = useRef(revive)
  reviveRef.current = revive

  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored == null) return initial
      return reviveRef.current(JSON.parse(stored))
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage may be full or blocked — keep running with in-memory state.
    }
  }, [key, value])

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // ignore
    }
    setValue(initial)
  }, [key, initial])

  return [value, setValue, reset]
}
