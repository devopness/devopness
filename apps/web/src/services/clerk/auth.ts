import { useEffect } from 'react'
import { useAuth as useClerkAuth } from '@clerk/clerk-react'
import { useUser } from '@clerk/clerk-react'
import devopnessApi from 'src/services/devopness/api'
import { setCookie } from 'src/helpers/cookie'

export const ClerkAuthHandler = () => {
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
