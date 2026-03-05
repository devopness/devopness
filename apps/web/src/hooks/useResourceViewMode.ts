import { useState } from 'react'

export type ResourceViewMode = 'grid' | 'list'

type UseResourceViewModeOptions = {
  defaultView: ResourceViewMode
  /**
   * Optional key to persist the last selected view mode in localStorage.
   * When provided, the hook will:
   * - Read the initial value from localStorage (if valid), falling back to defaultView.
   * - Persist any changes to localStorage.
   */
  storageKey?: string
}

export function useResourceViewMode({
  defaultView,
  storageKey,
}: UseResourceViewModeOptions) {
  const [
    view,
    setViewState,
  ] = useState<ResourceViewMode>(() => {
    if (typeof window === 'undefined' || !storageKey) {
      return defaultView
    }

    try {
      const stored = window.localStorage.getItem(storageKey)
      if (stored === 'grid' || stored === 'list') {
        return stored as ResourceViewMode
      }
    } catch {
      // Ignore storage errors and fall back to default
    }

    return defaultView
  })

  const setView = (next: ResourceViewMode) => {
    setViewState(next)

    if (typeof window === 'undefined' || !storageKey) return

    try {
      window.localStorage.setItem(storageKey, next)
    } catch {
      // Ignore storage errors
    }
  }

  return { view, setView }
}
