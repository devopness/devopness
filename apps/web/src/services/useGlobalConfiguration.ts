import { useCallback, useEffect, useMemo, useRef } from 'react'
import { getApiUnavailableOverlayDetail } from 'src/helpers/apiUnavailableOverlay'
import {
  isApiUnavailableError,
  shouldRetryAfterApiError,
} from 'src/helpers/isApiUnavailableError'
import { useEventListener } from 'src/hooks/useEventListener'
import { useAuth } from 'src/services/clerk/auth'
import type { SWRConfiguration } from 'swr'
import { useSWRConfig } from 'swr'

import devopnessApi from './devopness/api'
import {
  isApiUnavailable,
  markApiUnavailable,
} from './devopness/apiAvailability'

type UseGlobalConfig = () => SWRConfiguration

/**
 * Sets a limit on how many consecutive 401 (unauthorized) responses are allowed
 * before forcing a logout.
 *
 * This helps prevent multiple unnecessary token refresh attempts in cases where
 * the token is technically refreshed and set successfully, but the API keeps
 * responding with 401 — indicating that the token is not valid for that API.
 *
 * Example: 1st 401 → tries to refresh the token; 2nd 401 → logs the user out.
 */
const MAX_ATTEMPTS_REFRESH_TOKEN = 2

export const useGlobalConfig: UseGlobalConfig = () => {
  const { isLogged, isLoaded, getToken, logout } = useAuth()
  const { mutate } = useSWRConfig()

  /**
   * Flag to prevent multiple concurrent token refresh attempts, which can lead to race conditions.
   */
  const isRefreshingToken = useRef(false)

  /**
   * Map to track consecutive auth failures by SWR key
   */
  const authFailureCountByKey = useRef<{ [key: string]: number }>({})

  /**
   * Ref to control whether a critical logout was triggered, to avoid multiple
   */
  const isCriticalLogoutDispatched = useRef(false)

  /**
   * Refs to hold the latest values of auth state and functions, so that memoized
   * callbacks always access current values without needing them as dependencies.
   * This is critical for SWR v2, which uses useSyncExternalStore and triggers
   * synchronous re-renders when the SWRConfig value changes. Without stable
   * references, new config objects on every render cause a re-render cascade.
   */
  const getTokenRef = useRef(getToken)
  getTokenRef.current = getToken
  const isLoggedRef = useRef(isLogged)
  isLoggedRef.current = isLogged
  const isLoadedRef = useRef(isLoaded)
  isLoadedRef.current = isLoaded
  const logoutRef = useRef(logout)
  logoutRef.current = logout
  const mutateRef = useRef(mutate)
  mutateRef.current = mutate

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
  const { dispatchEvent: dispatchEventServiceUnavailable } = useEventListener(
    '@devopness-503-API-Error'
  )

  const dispatchEventPaymentRequiredRef = useRef(dispatchEventPaymentRequired)
  dispatchEventPaymentRequiredRef.current = dispatchEventPaymentRequired
  const dispatchEventUnauthorizedRef = useRef(dispatchEventUnauthorized)
  dispatchEventUnauthorizedRef.current = dispatchEventUnauthorized
  const dispatchEventNotFoundRef = useRef(dispatchEventNotFound)
  dispatchEventNotFoundRef.current = dispatchEventNotFound
  const dispatchEventServerErrorRef = useRef(dispatchEventServerError)
  dispatchEventServerErrorRef.current = dispatchEventServerError
  const dispatchEventServiceUnavailableRef = useRef(
    dispatchEventServiceUnavailable
  )
  dispatchEventServiceUnavailableRef.current = dispatchEventServiceUnavailable

  /**
   * Helper function to clear all SWR cache entries.
   *
   * Uses a predicate that matches all keys, sets data to undefined (clearing the cache),
   * and disables immediate revalidation. This is crucial during logout to prevent
   * unnecessary fetches with invalid credentials.
   */
  const clearGlobalCache = useCallback(() => {
    mutateRef.current(() => true, undefined, { revalidate: false })
    authFailureCountByKey.current = {}
  }, [])

  /**
   * Forces a full logout, clears the cache, and resets internal states.
   *
   * The `isCriticalLogoutDispatched` guard is NOT reset here — it stays `true`
   * until the user logs back in (handled by the useEffect below). This prevents
   * cascading 401 error handlers from re-triggering logout during the async
   * transition, which would cause an infinite redirect loop.
   */
  const performLogout = useCallback(async () => {
    if (isCriticalLogoutDispatched.current) {
      return
    }
    isCriticalLogoutDispatched.current = true

    // TODO: Add a notification to inform the user about the logout
    // notifyError('Your session has expired. Please log in again.')
    /*
      When the notification is triggered here a redirect occurs to the login page, which causes
      the notification to be displayed briefly before the page is reloaded and with this
      the user can't see the notification properly.
      So we need to investigate a better way to handle this notification
    */

    await logoutRef.current()
    clearGlobalCache()
  }, [clearGlobalCache])

  /**
   * Middleware to proactively update `devopnessApi.accessToken` with the latest Clerk token.
   * This runs before each SWR fetch, helping to minimize initial 401 errors
   * by ensuring the API client always has a current token.
   */
  const authMiddleware = useCallback(
    (SWRNext: any) => (key: any, fetcher: any, config: any) => {
      const wrappedFetcher = async (...args: any[]) => {
        if (!isLoadedRef.current || !isLoggedRef.current) {
          return null
        }

        const currentToken = await getTokenRef.current()

        if (!currentToken) {
          throw new Error('No authentication token available.')
        }

        devopnessApi.accessToken = currentToken

        try {
          const response = await fetcher(...args)

          // If the request was successful, reset the error count for this key
          if (key && authFailureCountByKey.current[key]) {
            authFailureCountByKey.current[key] = 0
          }

          return response
        } catch (error: any) {
          throw error
        }
      }

      return SWRNext(key, wrappedFetcher, config)
    },
    []
  )

  /**
   * Handles 401 (Unauthorized) errors by attempting to refresh the Clerk token.
   * If successful, it re-triggers the original SWR fetch. If refresh fails, it signs out the user.
   * @param key The SWR key of the fetch that resulted in a 401 error.
   */
  const refreshTokenAndHandleLogout = useCallback(
    async (key: string) => {
      if (isCriticalLogoutDispatched.current) {
        return
      }

      authFailureCountByKey.current[key] =
        (authFailureCountByKey.current[key] || 0) + 1

      if (authFailureCountByKey.current[key] >= MAX_ATTEMPTS_REFRESH_TOKEN) {
        await performLogout()
        return
      }

      if (!isRefreshingToken.current && isLoggedRef.current) {
        isRefreshingToken.current = true

        try {
          const newToken = await getTokenRef.current()

          if (newToken) {
            devopnessApi.accessToken = newToken

            mutateRef.current(key) // Re-trigger the SWR fetch that failed with 401
          } else {
            // If `getToken()` resolves but returns no token, it indicates an unexpected state. Sign out.
            await performLogout()
          }
        } catch (_) {
          // If `getToken()` throws, it indicates an unexpected state. Sign out.
          await performLogout()
        } finally {
          isRefreshingToken.current = false
        }
      }
    },
    [performLogout]
  )

  /**
   * This useEffect hook sets up a background process to proactively refresh the Clerk session token.
   *
   * The getToken() function is called every 55 seconds to ensure the token remains valid and
   * the user's session stays active, even if no API requests are being made. This prevents
   * the token from expiring and avoids a stream of 401 Unauthorized errors on subsequent requests.
   *
   * This approach complements the authMiddleware, which handles token retrieval immediately before
   * each SWR fetch, ensuring the application is always using a fresh token.
   */
  useEffect(() => {
    if (!isLoaded || !isLogged) {
      return
    }

    const renewTokenAndLogTime = async () => {
      try {
        const token = await getTokenRef.current({
          skipCache: true,
        })
        if (token) {
          devopnessApi.accessToken = token
        }
      } finally {
        // Re-schedule the next token refresh
        scheduleRenew()
      }
    }

    const scheduleRenew = () => {
      const timerId = setTimeout(renewTokenAndLogTime, 55 * 1000)
      return timerId
    }

    // Schedule the first token refresh
    const timerId = scheduleRenew()

    // Clear the timer when the component unmounts
    return () => {
      clearTimeout(timerId)
    }
  }, [isLoaded, isLogged])

  useEffect(() => {
    if (isLoaded && !isLogged) {
      clearGlobalCache()
    }

    // Reset the logout guard when the user logs back in,
    // so future 401 errors can trigger logout if needed
    if (isLoaded && isLogged) {
      isCriticalLogoutDispatched.current = false
    }
  }, [isLoaded, isLogged, clearGlobalCache])

  const onErrorRetry = useCallback(
    (
      error: any,
      _key: any,
      _config: any,
      revalidate: any,
      { retryCount }: any
    ) => {
      /**
       * Do not retry an unreachable API. Layout hooks (user, breadcrumbs, lists)
       * would otherwise keep calling a refused host and delay the overlay.
       */
      if (!shouldRetryAfterApiError(error, retryCount)) {
        return
      }

      if (error.status === 401) {
        if (isCriticalLogoutDispatched.current) {
          return
        }

        // Let the fetcher handle the refresh and retries.
        // If the fetcher failed and already forced a logout, there's no need to retry here.
        // If the fetcher just tried to refresh and returned a 401, SWR will retry.
        // To avoid loops, `MAX_ATTEMPTS_REFRESH_TOKEN` in the fetcher is key.
        // You can add a small delay here if you want to give the token time to be updated in devopnessApi.
        setTimeout(
          () =>
            revalidate({
              retryCount,
            }),
          500
        )
        return
      }

      setTimeout(
        () =>
          revalidate({
            retryCount,
          }),
        1000
      )
    },
    []
  )

  const middlewares = useMemo(() => [authMiddleware], [authMiddleware])

  const onError = useCallback(
    async (error: any, key: any) => {
      if (isCriticalLogoutDispatched.current) return

      /**
       * Connection refused and gateway errors have no useful per-route UI.
       * Raise the global overlay before the status switch, because network
       * failures often have no `status` and would fall through to `default`.
       */
      if (isApiUnavailableError(error)) {
        markApiUnavailable()
        return dispatchEventServiceUnavailableRef.current(
          getApiUnavailableOverlayDetail(error)
        )
      }

      switch (error.status) {
        case 401:
          await refreshTokenAndHandleLogout(key)
          break
        case 402:
          return dispatchEventPaymentRequiredRef.current({
            message: error.message,
          })
        case 403:
          return dispatchEventUnauthorizedRef.current()
        case 404:
          return dispatchEventNotFoundRef.current()
        case 500:
          return dispatchEventServerErrorRef.current()
        default:
          break
      }
    },
    [refreshTokenAndHandleLogout]
  )

  return useMemo(
    () => ({
      onErrorRetry,
      use: middlewares,
      onError,
      /**
       * Pause new SWR fetches while the overlay is up so navigating between
       * private routes does not hammer a dead API from breadcrumbs/user/lists.
       * The first failing request still runs; this only blocks later ones.
       */
      isPaused: isApiUnavailable,
    }),
    [onErrorRetry, middlewares, onError]
  )
}

export default useGlobalConfig
