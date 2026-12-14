import type { Dispatch, SetStateAction } from 'react'
import { useEffect, useState } from 'react'

type Response<T> = [T, Dispatch<SetStateAction<T>>]

function readStoredValue<T>(key: string, initialValue: T): T {
  const storageValue = localStorage.getItem(key)

  if (!storageValue) {
    return initialValue
  }

  try {
    return JSON.parse(storageValue)
  } catch {
    // A value that is not JSON, from a corrupted write or another app on the same
    // origin, must not break the first render; the effect writes the initial value.
    return initialValue
  }
}

function usePersistedLocalStorage<T>(
  key: string,
  initialValue: T
): Response<T> {
  const [state, setState] = useState(() => readStoredValue(key, initialValue))

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState]
}

export default usePersistedLocalStorage
