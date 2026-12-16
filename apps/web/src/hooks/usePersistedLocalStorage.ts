import type { Dispatch, SetStateAction } from 'react'
import { useEffect, useState } from 'react'

type Response<T> = [T, Dispatch<SetStateAction<T>>]

function usePersistedLocalStorage<T>(
  key: string,
  initialValue: T
): Response<T> {
  const [state, setState] = useState(() => {
    const storageValue = localStorage.getItem(key)

    if (storageValue) {
      try {
        const parsed: unknown = JSON.parse(storageValue)
        // Valid JSON of another type (null, a string, an object) is as unusable as invalid JSON
        if (parsed !== null && typeof parsed === typeof initialValue) {
          return parsed as T
        }
      } catch {
        // A corrupted or foreign value must not stop the page from rendering
      }
      return initialValue
    }
    return initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState]
}

export default usePersistedLocalStorage
