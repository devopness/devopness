import type { Dispatch, SetStateAction } from 'react'
import { useState, useEffect } from 'react'

type Response<T> = [T, Dispatch<SetStateAction<T>>]

function usePersistedLocalStorage<T>(
  key: string,
  initialValue: T
): Response<T> {
  const [
    state,
    setState,
  ] = useState(() => {
    const storageValue = localStorage.getItem(key)

    if (storageValue) {
      return JSON.parse(storageValue)
    }
    return initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [
    key,
    state,
  ])

  return [
    state,
    setState,
  ]
}

export default usePersistedLocalStorage
