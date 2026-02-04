'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { getColor, getFont, iconLoader } from '@devopness/ui-react'

interface UiReactUtilitiesFunctions {
  isLoadingUtilities: boolean
  iconLoader?: typeof iconLoader
  getColor?: typeof getColor
  getFont?: typeof getFont
}

interface UiReactUtilitiesType extends UiReactUtilitiesFunctions {
  setIconLoader: (value: typeof iconLoader) => void
  setGetColor: (value: typeof getColor) => void
  setGetFont: (value: typeof getFont) => void
}

interface UiReactUtilitiesProps {
  children: React.ReactNode
}

const UiReactUtilitiesContext = createContext<UiReactUtilitiesType | undefined>(
  undefined
)

function UiReactUtilitiesProvider({ children }: UiReactUtilitiesProps) {
  const [
    isLoadingUtilities,
    setIsLoadingUtilities,
  ] = useState(true)
  const [
    iconLoaderState,
    setIconLoader,
  ] = useState<typeof iconLoader>()
  const [
    getColorState,
    setGetColor,
  ] = useState<typeof getColor>()
  const [
    getFontState,
    setGetFont,
  ] = useState<typeof getFont>()

  const contextValue: UiReactUtilitiesType = {
    isLoadingUtilities,
    iconLoader: iconLoaderState,
    getColor: getColorState,
    getFont: getFontState,
    setIconLoader,
    setGetColor,
    setGetFont,
  }

  /**
   * Effect to dynamically import and use @devopness/ui-react utilities.
   * We need this because @devopness/ui-react also relies on browser APIs
   * and cannot be used during SSR.
   */
  useEffect(() => {
    const loadUiReactUtilities = async () => {
      const {
        getColor: getColorUtility,
        getFont: getFontUtility,
        iconLoader: iconLoaderUtility,
      } = await import('@devopness/ui-react')

      setGetColor(() => getColorUtility)
      setGetFont(() => getFontUtility)
      setIconLoader(() => iconLoaderUtility)
      setIsLoadingUtilities(false)
    }

    loadUiReactUtilities()

    return () => {
      setIsLoadingUtilities(true)
    }
  }, [])

  return (
    <UiReactUtilitiesContext.Provider value={contextValue}>
      {children}
    </UiReactUtilitiesContext.Provider>
  )
}

function useUiReactUtilities(): UiReactUtilitiesType {
  const context = useContext(UiReactUtilitiesContext)

  if (!context) {
    throw new Error(
      'useUiReactUtilities must be used within a UiReactUtilitiesProvider'
    )
  }

  return context
}

export { UiReactUtilitiesProvider, useUiReactUtilities }
