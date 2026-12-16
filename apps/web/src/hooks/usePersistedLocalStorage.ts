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
        return JSON.parse(storageValue)
      } catch {
        // A corrupted or foreign value must not stop the page from rendering
        return initialValue
      }
    }
    return initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState]
}

export default usePersistedLocalStorage
