import { useEffect } from 'react'

import { useAuth as useClerkAuth, useUser } from '@clerk/clerk-react'

import { setCookie } from 'src/helpers/cookie'
import devopnessApi from 'src/services/devopness/api'

export function ClerkAuthHandler() {
  const { isSignedIn, getToken, isLoaded, signOut } = useClerkAuth()
  useEffect(() => {
    if (!isLoaded) return

    if (!isSignedIn) return

    getToken().then((token) => {
      if (token) {
        devopnessApi.accessToken = token
      }
    })
  }, [
    isLoaded,
    isSignedIn,
    getToken,
  ])

  return null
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
