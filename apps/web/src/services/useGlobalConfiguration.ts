import { SWRConfiguration, useSWRConfig } from 'swr'
import { navigate } from '@reach/router'

import {
  hasRefreshCookie,
  deleteCookies,
  cookieHandler,
  getCookie,
  setCookie,
  COOKIE_REFRESH_KEY,
} from 'src/helpers/cookie'
import { users } from 'src/services/devopness'
import { SdkModels } from '@devopness/sdk-js'
import devopnessApi from './devopness/api'
import { useAuth } from 'src/redux/auth'
import { useProfile } from 'src/app/redux/profile'
import { useEffect } from 'react'
import { resetState } from 'src/redux/constants'

const refreshHandler = async () => {
  const options: SdkModels.UserRefreshTokenCreate = {
    refresh_token: getCookie(COOKIE_REFRESH_KEY),
  }
  const promise = await users.newRefreshToken(options)

  return promise
}

const setNewApiAccessToken = (newApiAccessToken: string): void => {
  devopnessApi.accessToken = newApiAccessToken
}

const timeout = (cb: Function) => {
  setTimeout(function () {
    const isRefreshingToken = !!getCookie('is_refreshing_token')
    isRefreshingToken ? timeout(cb) : cb()
  }, 1000)
}

type CacheHook = {
  clear: () => void
  delete: () => void
  get: () => void
  set: () => void
}

type UseGlobalConfig = () => SWRConfiguration
export const useGlobalConfig: UseGlobalConfig = () => {
  const { setIsLogged, logout } = useAuth()
  const { profile } = useProfile()
  const { cache, mutate } = useSWRConfig()
  const callCache = cache as CacheHook

  useEffect(() => {
    if (!profile.data?.id) {
      callCache.clear()
    }
  }, [!!profile.data?.id])

  const clearGlobalCache = () => mutate(
    () => true,
    undefined,
    false
  )

  return {
    onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
      if (error.status === 404) return
      const isRefreshingToken = !!getCookie('is_refreshing_token')
      if (error.status === 401 && isRefreshingToken && hasRefreshCookie()) {
        return timeout(() => revalidate({ retryCount }))
      }

      if (retryCount >= 20) return
      if (!hasRefreshCookie()) return

      setTimeout(() => revalidate({ retryCount }), 1000)
    },
    use: [
      (useSWRNext) => {
        return (key, fetcher, config) => {
          const accessToken = getCookie('access_token')
          setNewApiAccessToken(accessToken)
          const swr = useSWRNext(key, fetcher, config)
          return swr
        }
      },
    ],
    onError: ({ status }) => {
      const isUnauthenticated = status === 401
      const isNotfound = status === 404
      if (isNotfound) return navigate('/404')
      const setIsRefreshingToken = (isRefreshingToken: boolean) => {
        setCookie(
          'is_refreshing_token',
          isRefreshingToken ? isRefreshingToken.toString() : ''
        )
      }

      if (!hasRefreshCookie()) {
        deleteCookies()
        setIsLogged(false)
        logout()
        resetState()
        clearGlobalCache()
      }
      if (isUnauthenticated && !getCookie('is_refreshing_token')) {
        setIsRefreshingToken(true)
        refreshHandler()
          .then(({ data }) => {
            cookieHandler(data)
            setIsRefreshingToken(false)
            setCookie('is_refreshing_token', '')
          })
          .catch(() => {
            setIsRefreshingToken(false)
            deleteCookies()
            resetState()
            clearGlobalCache()
          })
      }
    },
  }
}

export default useGlobalConfig
