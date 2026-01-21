'use client'

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

import type { RouteParams } from 'src/constants/routes'

interface InitialStateRoutes {
  routes: {
    params: RouteParams | null
  }
}

const initialState: InitialStateRoutes = {
  routes: {
    params: null,
  },
}

interface RoutesContextType {
  routes: InitialStateRoutes['routes']
  setPath: (path: string) => void
  resetRoutes: () => void
}

const RoutesContext = createContext<RoutesContextType | undefined>(undefined)

function RoutesProvider({ children }: { children: React.ReactNode }) {
  const [
    routesState,
    setRoutesState,
  ] = useState<InitialStateRoutes>(initialState)

  const setPath = useCallback((path: string) => {
    setRoutesState((prevState) => ({
      ...prevState,
      routes: {
        ...prevState.routes,
        params: path as unknown as RouteParams,
      },
    }))
  }, [])

  const resetRoutes = useCallback(() => {
    setRoutesState(initialState)
  }, [])

  const value = useMemo(
    () => ({
      routes: routesState.routes,
      setPath,
      resetRoutes,
    }),
    [
      routesState,
      setPath,
      resetRoutes,
    ]
  )

  return (
    <RoutesContext.Provider value={value}>{children}</RoutesContext.Provider>
  )
}

const useRoutes = (): RoutesContextType => {
  const context = useContext(RoutesContext)

  if (context === undefined) {
    throw new Error('useRoutes must be used within a RoutesProvider')
  }

  return context
}

export { RoutesProvider, useRoutes }
