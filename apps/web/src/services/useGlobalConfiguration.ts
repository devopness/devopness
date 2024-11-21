import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import { useSWRConfig } from 'swr'

import devopnessApi from './devopness/api'
import { useProfile } from 'src/app/redux/profile'
import {
  hasRefreshCookie,
  deleteCookies,
  cookieHandler,
  getCookie,
  setCookie,
  COOKIE_REFRESH_KEY,
} from 'src/helpers/cookie'
import { useEventListener } from 'src/hooks/useEventListener'
import { useAuth } from 'src/redux/auth'
import { resetState } from 'src/redux/constants'
import { users } from 'src/services/devopness'

const refreshHandler = async () => {
  const options: SdkModels.UserRefreshToken = {
    refresh_token: getCookie(COOKIE_REFRESH_KEY),
  }
  const promise = await users.newRefreshToken(options)

  return promise
}

const setNewApiAccessToken = (newApiAccessToken: string): void => {
  devopnessApi.accessToken = newApiAccessToken
}

const timeout = (cb: Function) => {
  setTimeout(() => {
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
  const { dispatchEvent: dispatchEventPaymentRequired } = useEventListener(
    '@devopness-402-API-Error'
  )
  const { dispatchEvent: dispatchEventUnauthorized } = useEventListener(
    '@devopness-403-API-Error'
  )
  const { dispatchEvent: dispatchEventNotFound } = useEventListener(
    '@devopness-404-API-Error'
  )
  const { dispatchEvent: dispatchEventServerError } = useEventListener(
    '@devopness-500-API-Error'
  )
  const { profile } = useProfile()
  const { cache, mutate } = useSWRConfig()
  const callCache = cache as CacheHook

  useEffect(() => {
    if (!profile.data?.id) {
      callCache.clear()
    }
  }, [
    !!profile.data?.id,
  ])

  const clearGlobalCache = () => mutate(() => true, undefined, false)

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
      (useSWRNext) => (key, fetcher, config) => {
        const accessToken = getCookie('access_token')
        setNewApiAccessToken(accessToken)
        const swr = useSWRNext(key, fetcher, config)
        return swr
      },
    ],
    onError: ({ status, message }) => {
      switch (status) {
        case 402:
          return dispatchEventPaymentRequired({ message })
        case 403:
          return dispatchEventUnauthorized()
        case 404:
          return dispatchEventNotFound()
        case 500:
          return dispatchEventServerError()
        default:
          break
      }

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

      const isUnauthenticated = status === 401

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
