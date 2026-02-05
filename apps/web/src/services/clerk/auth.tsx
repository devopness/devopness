'use client'

import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { useAuth as useClerkAuth, useUser } from '@clerk/clerk-react'
import LoadStarship from 'src/app/_components/LoadStarship'
import devopnessApi from 'src/services/devopness/api'

interface ClerkAuthHandlerProps {
  children: ReactNode
}

export function ClerkAuthHandler({ children }: ClerkAuthHandlerProps) {
  const { isSignedIn, getToken, isLoaded } = useClerkAuth()
  const [
    isAuthInitialized,
    setIsAuthInitialized,
  ] = useState(false)

  useEffect(() => {
    if (!isLoaded) return

    if (!isSignedIn) {
      setIsAuthInitialized(true)
      return
    }

    getToken().then((token) => {
      if (token) {
        devopnessApi.accessToken = token
      }
      setIsAuthInitialized(true)
    })
  }, [
    isLoaded,
    isSignedIn,
    getToken,
  ])

  if (!isAuthInitialized) {
    return <LoadStarship isFullContainer />
  }

  return <>{children}</>
}

export const useAuth = () => {
  const { signOut, isSignedIn, isLoaded, getToken } = useClerkAuth()
  const { user } = useUser()

  return {
    isLogged: !!isSignedIn,
    isLoaded,
    user,
    getToken,
    logout: signOut,
    token: devopnessApi.accessToken,
  }
}
