import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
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
import { useNotifications } from 'src/hooks/notification'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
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
  const { notifyError } = useNotifications()
  const { setIsLogged, logout } = useAuth()
  const { data: isProjectOwner } = useIsProjectOwner()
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
  const paymentRequiredAction = () => {
    if (isProjectOwner) {
      navigate('/profile/billing')
    } else {
      notifyError(
        'Insufficient credits assigned to this project to continue with the operation'
      )
    }
  }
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
      const isPaymentRequired = status === 402
      if (isNotfound) return navigate('/404')
      if (isPaymentRequired) return paymentRequiredAction()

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
