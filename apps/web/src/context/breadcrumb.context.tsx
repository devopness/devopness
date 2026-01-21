'use client'

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

import type { Route } from 'src/hooks/breadcrumb'

type BreadcrumbDataType = Omit<Route['meta'], 'placeholder'>

interface BreadcrumbStateType {
  regex: string
  meta: BreadcrumbDataType
  path: string
  isValidating: boolean
  isLoading: boolean
  isError: boolean | Error
}

const initialState: BreadcrumbStateType = {
  isLoading: false,
  isValidating: false,
  isError: false,
  regex: '',
  path: '',
  meta: {
    breadcrumbs: [],
    subcrumbs: [],
    breadcrumbsStyle: {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    },
  },
}

interface BreadcrumbContextType {
  currentBreadcrumb: BreadcrumbStateType
  setBreadcrumb: (data: Partial<BreadcrumbStateType>) => void
  setBreadcrumbLoading: (isLoading: boolean) => void
  setBreadcrumbError: (isError: boolean | Error) => void
  setBreadcrumbValidating: (isValidating: boolean) => void
}

const BreadcrumbContext = createContext<BreadcrumbContextType | undefined>(
  undefined
)

function BreadcrumbProvider({ children }: { children: React.ReactNode }) {
  const [
    breadcrumbState,
    setBreadcrumbState,
  ] = useState<BreadcrumbStateType>(initialState)

  const setBreadcrumb = useCallback((data: Partial<BreadcrumbStateType>) => {
    setBreadcrumbState((prevState) => ({
      ...prevState,
      ...data,
    }))
  }, [])

  const setBreadcrumbLoading = useCallback(
    (isLoading: boolean) => {
      setBreadcrumb({
        isLoading,
      })
    },
    [
      setBreadcrumb,
    ]
  )

  const setBreadcrumbError = useCallback(
    (isError: boolean | Error) => {
      setBreadcrumb({
        isError,
      })
    },
    [
      setBreadcrumb,
    ]
  )

  const setBreadcrumbValidating = useCallback(
    (isValidating: boolean) => {
      setBreadcrumb({
        isValidating,
      })
    },
    [
      setBreadcrumb,
    ]
  )

  const value = useMemo(
    () => ({
      currentBreadcrumb: breadcrumbState,
      setBreadcrumb,
      setBreadcrumbLoading,
      setBreadcrumbError,
      setBreadcrumbValidating,
    }),
    [
      breadcrumbState,
      setBreadcrumb,
      setBreadcrumbLoading,
      setBreadcrumbError,
      setBreadcrumbValidating,
    ]
  )

  return (
    <BreadcrumbContext.Provider value={value}>
      {children}
    </BreadcrumbContext.Provider>
  )
}

const useBreadcrumb = (): BreadcrumbContextType => {
  const context = useContext(BreadcrumbContext)

  if (context === undefined) {
    throw new Error('useBreadcrumb must be used within a BreadcrumbProvider')
  }

  return context
}

export { BreadcrumbProvider, useBreadcrumb }
export type { BreadcrumbStateType }
