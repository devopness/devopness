import { useCallback, useEffect, useRef } from 'react'
import { useEventListener } from 'src/hooks/useEventListener'
import { useAuth } from 'src/services/clerk/auth'
import type { SWRConfiguration } from 'swr'
import { useSWRConfig } from 'swr'

import devopnessApi from './devopness/api'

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

  /**
   * Predicate function passed to SWR’s `mutate` to target all cached keys.
   *
   * SWR calls this function for each key in the cache. Since it always returns `true`,
   * it effectively selects the entire cache for mutation.
   *
   * In this case, it's used to clear all cache entries (without triggering immediate revalidation),
   * which is especially useful during logout to prevent unnecessary fetches with invalid credentials.
   */
  const shouldRevalidateAllKeysPredicate = () => true

  /**
   * This argument tells SWR not to replace the current cache with any new data.
   *
   * By setting it to `undefined`, we’re only invalidating the cache based on the predicate,
   * without updating it with new values.
   */
  const newDataToMutate = undefined

  /**
   * This argument controls whether SWR should automatically trigger a fetch (revalidation)
   * for the affected keys immediately after this `mutate` call.
   *
   * When set to `false`, it means "do NOT automatically revalidate immediately after this mutation."
   *
   * This is crucial on logout, as trying to revalidate immediately would likely result in 401 errors,
   * since the user is no longer authenticated. We're only clearing the cache, not refetching.
   */
  const disableRevalidationImmediately = false

  /**
   * Helper function to clear all SWR cache entries.
   */
  const clearGlobalCache = useCallback(() => {
    mutate(
      shouldRevalidateAllKeysPredicate,
      newDataToMutate,
      disableRevalidationImmediately
    )
    authFailureCountByKey.current = {} // Reset error counter when clearing cache
  }, [
    mutate,
    newDataToMutate,
    disableRevalidationImmediately,
  ])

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

    await logout()
    clearGlobalCache()
  }, [
    logout,
    clearGlobalCache,
  ])

  /**
   * Middleware to proactively update `devopnessApi.accessToken` with the latest Clerk token.
   * This runs before each SWR fetch, helping to minimize initial 401 errors
   * by ensuring the API client always has a current token.
   */
  const authMiddleware = useCallback(
    (SWRNext: any) => (key: any, fetcher: any, config: any) => {
      const wrappedFetcher = async (...args: any[]) => {
        if (!isLoaded || !isLogged) {
          return null
        }

        const currentToken = await getToken()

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
    [
      isLoaded,
      isLogged,
      getToken,
    ]
  )

  /**
   * Handles 401 (Unauthorized) errors by attempting to refresh the Clerk token.
   * If successful, it re-triggers the original SWR fetch. If refresh fails, it signs out the user.
   * @param key The SWR key of the fetch that resulted in a 401 error.
   */
  const refreshTokenAndHandleLogout = async (key: string) => {
    if (isCriticalLogoutDispatched.current) {
      return
    }

    authFailureCountByKey.current[key] =
      (authFailureCountByKey.current[key] || 0) + 1

    if (authFailureCountByKey.current[key] >= MAX_ATTEMPTS_REFRESH_TOKEN) {
      await performLogout()
      return
    }

    if (!isRefreshingToken.current && isLogged) {
      isRefreshingToken.current = true

      try {
        const newToken = await getToken()

        if (newToken) {
          devopnessApi.accessToken = newToken

          mutate(key) // Re-trigger the SWR fetch that failed with 401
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
  }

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
        const token = await getToken({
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
  }, [
    isLoaded,
    isLogged,
    getToken,
  ])

  useEffect(() => {
    if (isLoaded && !isLogged) {
      clearGlobalCache()
    }

    // Reset the logout guard when the user logs back in,
    // so future 401 errors can trigger logout if needed
    if (isLoaded && isLogged) {
      isCriticalLogoutDispatched.current = false
    }
  }, [
    isLoaded,
    isLogged,
    clearGlobalCache,
  ])

  return {
    onErrorRetry: (error, _key, _config, revalidate, { retryCount }) => {
      if (error.status === 404) return

      if (error.status === 401) {
        if (isCriticalLogoutDispatched.current) {
          return
        }

        // Let the fetcher handle the refresh and retries.
        // If the fetcher failed and already forced a logout, there's no need to retry here.
        // If the fetcher just tried to refresh and returned a 401, SWR will retry.
        // To avoid loops, `MAX_ATTEMPTS_REFRESH_TOKEN` in the fetcher is key.
        // You can add a small delay here if you want to give the token time to be updated in devopnessApi.
        if (retryCount >= 1) return // Allow 1 retry after an initial 401

        setTimeout(
          () =>
            revalidate({
              retryCount,
            }),
          500
        )
        return
      }

      // For other errors, retry up to 3 times with a delay
      if (retryCount >= 3) return

      setTimeout(
        () =>
          revalidate({
            retryCount,
          }),
        1000
      )
    },

    use: [
      authMiddleware,
    ],

    onError: async (error, key) => {
      if (isCriticalLogoutDispatched.current) return

      switch (error.status) {
        case 401:
          await refreshTokenAndHandleLogout(key)
          break
        case 402:
          return dispatchEventPaymentRequired({
            message: error.message,
          })
        case 403:
          return dispatchEventUnauthorized()
        case 404:
          return dispatchEventNotFound()
        case 500:
          return dispatchEventServerError()
        case 503:
          return dispatchEventServiceUnavailable()
        default:
          break
      }
    },
  }
}

export default useGlobalConfig
