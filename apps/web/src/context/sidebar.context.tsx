/**
 * Desktop sidebar shell state: width, collapse, resize drag, and mobile drawer.
 * Persists user preferences (width, collapsed rail) in localStorage and wires
 * analytics for toggle/resize interactions.
 */
import type {
  PropsWithChildren,
  PointerEvent as ReactPointerEvent,
} from 'react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useMediaQuery } from '@mui/material'
import { useLocation } from '@tanstack/react-router'
import {
  clampSidebarWidth,
  isSidebarCollapsed,
  SIDEBAR_WIDTH_COLLAPSED_PX,
  SIDEBAR_WIDTH_DEFAULT_PX,
  snapSidebarWidth,
} from 'src/constants/sidebar'
import { Analytics } from 'src/helpers/Analytics'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

const SIDEBAR_COLLAPSED_KEY = 'sidebar:collapsed'
const SIDEBAR_WIDTH_KEY = 'sidebar:width'
const SIDEBAR_EXPANDED_WIDTH_KEY = 'sidebar:expanded-width'

type SidebarContextValue = {
  isCollapsed: boolean
  isDesktop: boolean
  isMobileOpen: boolean
  isResizing: boolean
  sidebarWidth: number
  setIsMobileOpen: (open: boolean) => void
  onResizeHandlePointerDown: (event: ReactPointerEvent<HTMLElement>) => void
  toggleCollapsed: (trigger?: 'button' | 'keyboard') => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

function SidebarProvider({ children }: PropsWithChildren) {
  const isDesktop = useMediaQuery('(min-width:600px)')
  const { pathname } = useLocation()
  const [sidebarWidth, setSidebarWidth] = usePersistedLocalStorage(
    SIDEBAR_WIDTH_KEY,
    SIDEBAR_WIDTH_DEFAULT_PX
  )
  const [lastExpandedWidth, setLastExpandedWidth] = usePersistedLocalStorage(
    SIDEBAR_EXPANDED_WIDTH_KEY,
    SIDEBAR_WIDTH_DEFAULT_PX
  )
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isResizing, setIsResizing] = useState(false)

  const isCollapsed = isSidebarCollapsed(sidebarWidth)

  useEffect(() => {
    if (localStorage.getItem(SIDEBAR_WIDTH_KEY) !== null) return

    const previousCollapsed = localStorage.getItem(SIDEBAR_COLLAPSED_KEY)
    if (previousCollapsed === null) return

    let wasCollapsed: unknown
    try {
      wasCollapsed = JSON.parse(previousCollapsed)
    } catch {
      // Skip the legacy migration when the old value is corrupted
      return
    }
    if (wasCollapsed === true) {
      setSidebarWidth(SIDEBAR_WIDTH_COLLAPSED_PX)
    }
  }, [setSidebarWidth])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  const toggleCollapsed = useCallback(
    (trigger: 'button' | 'keyboard' = 'button') => {
      setSidebarWidth((current) => {
        const collapsed = isSidebarCollapsed(current)
        const next = collapsed
          ? snapSidebarWidth(lastExpandedWidth)
          : SIDEBAR_WIDTH_COLLAPSED_PX

        if (!collapsed && current > SIDEBAR_WIDTH_COLLAPSED_PX) {
          setLastExpandedWidth(current)
        }

        Analytics.trackActionEvent('Sidebar Toggled', {
          collapsed: !collapsed,
          trigger,
          width: next,
        })

        return next
      })
    },
    [lastExpandedWidth, setLastExpandedWidth, setSidebarWidth]
  )

  const onResizeHandlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      event.preventDefault()

      const handle = event.currentTarget
      handle.setPointerCapture(event.pointerId)

      const startX = event.clientX
      const startWidth = sidebarWidth

      setIsResizing(true)
      document.body.style.userSelect = 'none'
      document.body.style.cursor = 'col-resize'

      const onPointerMove = (moveEvent: PointerEvent) => {
        const next = clampSidebarWidth(startWidth + moveEvent.clientX - startX)
        setSidebarWidth(next)
      }

      const onPointerUp = (upEvent: PointerEvent) => {
        handle.releasePointerCapture(upEvent.pointerId)
        handle.removeEventListener('pointermove', onPointerMove)
        handle.removeEventListener('pointerup', onPointerUp)
        handle.removeEventListener('pointercancel', onPointerUp)
        document.body.style.removeProperty('user-select')
        document.body.style.removeProperty('cursor')
        setIsResizing(false)

        setSidebarWidth((current) => {
          const snapped = snapSidebarWidth(current)

          if (snapped > SIDEBAR_WIDTH_COLLAPSED_PX) {
            setLastExpandedWidth(snapped)
          }

          Analytics.trackActionEvent('Sidebar Resized', {
            width: snapped,
          })

          return snapped
        })
      }

      handle.addEventListener('pointermove', onPointerMove)
      handle.addEventListener('pointerup', onPointerUp)
      handle.addEventListener('pointercancel', onPointerUp)
    },
    [setLastExpandedWidth, setSidebarWidth, sidebarWidth]
  )

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (!isDesktop) return
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== 'b'
      ) {
        return
      }

      event.preventDefault()
      toggleCollapsed('keyboard')
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isDesktop, toggleCollapsed])

  const value = useMemo(
    () => ({
      isCollapsed,
      isDesktop,
      isMobileOpen,
      isResizing,
      sidebarWidth,
      setIsMobileOpen,
      onResizeHandlePointerDown,
      toggleCollapsed,
    }),
    [
      isCollapsed,
      isDesktop,
      isMobileOpen,
      isResizing,
      onResizeHandlePointerDown,
      sidebarWidth,
      toggleCollapsed,
    ]
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within SidebarProvider')
  }
  return context
}

export {
  SIDEBAR_COLLAPSED_KEY,
  SIDEBAR_EXPANDED_WIDTH_KEY,
  SIDEBAR_WIDTH_KEY,
  SidebarProvider,
  useSidebar,
}
