import { useCallback } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'

/**
 * A hook to manage tab state via URL hashes using TanStack Router.
 *
 * RATIONALE:
 * This hook was implemented during the SWR v2 migration to solve a reactivity bug.
 *
 * THE PROBLEM:
 * In SWR v1 (Production), many components used `window.location.hash` directly. This
 * worked "by accident" because SWR v1's global configuration was unstable, causing
 * frequent, wide-spread re-renders that incidentally updated the tab UI.
 *
 * In SWR v2, we stabilized the global configuration and optimized re-renders for
 * better performance. This revealed that `window.location.hash` manipulation is
 * NOT reactive in React — when a tab was clicked, the URL updated but the component
 * stayed "stale" because nothing triggered a re-render.
 *
 * THE SOLUTION:
 * By using TanStack Router's `useLocation` and `navigate` internally:
 * 1. RE-RENDERS: It forces React to re-render the component whenever the hash changes.
 * 2. STANDARDIZATION: Provides a clean `tabAnchor` / `setTabAnchor` API.
 * 3. BACK/FORWARD: Automatically handles browser navigation history.
 *
 * @param defaultTab The tab ID to use if no hash is present in the URL.
 * @returns { tabAnchor: string, setTabAnchor: (tabId: string | undefined) => void }
 */
export function useTabAnchor(defaultTab = 'details') {
  const { hash } = useLocation()
  const navigate = useNavigate()

  const tabAnchor = hash.replace('#', '') || defaultTab

  const setTabAnchor = useCallback(
    (tabId: string | undefined) => {
      navigate({ hash: tabId, replace: true })
    },
    [
      navigate,
    ]
  )

  return { tabAnchor, setTabAnchor }
}
