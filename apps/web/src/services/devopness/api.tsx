import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import { SdkExceptions, DevopnessApiClient } from '@devopness/sdk-js'
import type { Observable } from 'rxjs'
import { of, from, EMPTY } from 'rxjs'
import { catchError, map, switchMap } from 'rxjs/operators'

import { users } from '.'
import {
  hasRefreshCookie,
  deleteCookies,
  cookieHandler,
  getCookie,
  setCookie,
  COOKIE_REFRESH_KEY,
} from 'src/helpers/cookie'
import { setIsLogged } from 'src/redux/auth/constants'
import { resetState } from 'src/redux/constants'

const BASE_URL = process.env.DEVOPNESS_URL_API

const devopnessApi = new DevopnessApiClient({ baseURL: BASE_URL })

const UNAUTHENTICATED_STATUS_CODE = 401

/**
 * TODO: This behavior should be fixed with a better default callback on SDK
 * remove this custom onTokenExpired callback after DVN-15036 is completed
 * @see {@link https://devopness.atlassian.net/browse/DVN-15036 | DVN-15036}
 */
devopnessApi.onTokenExpired = () => {
  throw new SdkExceptions.ApiError({
    status: UNAUTHENTICATED_STATUS_CODE,
  })
}

const handleApiMutate = async <Success, Error>(
  fetcher: () => Promise<Success> | Promise<Error>,
  callbackSuccess?: (response: Awaited<Success> | any) => void,
  callbackError?: (response: Error) => void
) => {
  try {
    const response = await fetcher()
    return callbackSuccess && callbackSuccess(response as Awaited<Success>)
  } catch (err) {
    if (err instanceof Error) {
      return callbackError && callbackError(err as Error)
    }
  }
}

const setApiAccessToken = (newToken: string) => {
  devopnessApi.accessToken = newToken
}

const refreshHandler = () => {
  const options: SdkModels.UserRefreshToken = {
    refresh_token: getCookie(COOKIE_REFRESH_KEY),
  }
  const promise = users.refreshToken(options)

  return from(promise).pipe(map((item) => cookieHandler(item.data)))
}

interface HandleApiResponseOptions<T> {
  handleResponse: (response: ApiResponse<T>) => ApiResponse<T> | T
}

/**
 * @deprecated use `useHandleApiMutate`
 *
 * @see src/services/hooks/handleApiMutate.ts:useHandleApiMutate
 */
function handleApiResponse<T>(
  promise: () => Promise<ApiResponse<T>>,
  callbackSuccess?: Function,
  callbackError?: Function,
  options = {
    handleResponse: (response: ApiResponse<T>) => response?.data,
  } as HandleApiResponseOptions<T>
): Observable<ApiResponse<T>> {
  const accessToken = getCookie('access_token')

  setApiAccessToken(accessToken)

  // returns the result of the promise if no process callback is informed
  if (!(callbackSuccess && callbackError)) {
    return from(promise())
  } else {
    return from(promise()).pipe(
      map((response: ApiResponse<T>) =>
        callbackSuccess(options.handleResponse(response))
      ),
      catchError((error: SdkExceptions.ApiError<T>) =>
        errorControl(error, promise, callbackSuccess, callbackError, options)
      )
    )
  }
}

function errorControl<T>(
  error: SdkExceptions.ApiError<T>,
  promise: () => Promise<ApiResponse<T>>,
  callbackSuccess: Function,
  callbackError: Function,
  options: HandleApiResponseOptions<T> = {
    handleResponse: (response: ApiResponse<T>) => response?.data,
  }
): Observable<any> {
  const timeoutRequest = 300
  const proceedRequest = () =>
    handleApiResponse(promise, callbackSuccess, callbackError, options)
  const getIsRefreshingToken = () => getCookie('is_refreshing_token')

  const retryGetToken = (count: number = 1): void => {
    const maxCallWait = 10
    if (count >= maxCallWait) setCookie('is_refreshing_token', '')
    if (getIsRefreshingToken()) {
      setTimeout(() => retryGetToken(count + 1), timeoutRequest)
    } else {
      proceedRequest()
    }
  }
  switch (error.status) {
    case 401:
      if (!hasRefreshCookie() && !getIsRefreshingToken()) {
        deleteCookies()
        return of(
          callbackError(error),
          resetState(),
          setIsLogged({ isLogged: false })
        )
      } else {
        if (getIsRefreshingToken()) {
          setTimeout(retryGetToken, timeoutRequest)
          return EMPTY
        } else {
          setCookie('is_refreshing_token', 'true')
        }

        return refreshHandler().pipe(
          switchMap(() => {
            setCookie('is_refreshing_token', '')
            return proceedRequest()
          }),
          catchError((error: SdkExceptions.ApiError<T>) => {
            setCookie('is_refreshing_token', '')
            deleteCookies()
            return of(
              callbackError(error),
              resetState(),
              setIsLogged({ isLogged: false })
            )
          })
        )
      }
    case 403:
      return of(
        callbackError(error),
        /**
         * Dispatches event @devopness-403-API-Error
         *
         * The recommended approach would be to use hook `useEventListener`
         * But hooks should not be called from regular JavaScript functions
         *
         * This ensures compatibility while migrating from `handleApiResponse` to `useHandleApiMutate`
         *
         * In case this event name is updated this code should be updated as well
         *
         * @see {@link https://react.dev/reference/rules/rules-of-hooks#only-call-hooks-from-react-functions | Rules of Hooks - React Docs}
         * @see src/router/templates/PrivatePage.tsx:NotFoundBanner
         * @see src/hooks/useEventListener.ts:useEventListener
         * @see src/services/hooks/handleApiMutate.ts:useHandleApiMutate
         */
        document.dispatchEvent(new CustomEvent('@devopness-403-API-Error'))
      )
    case 404:
      return of(
        callbackError(error),
        /**
         * Dispatches event @devopness-404-API-Error to enable NotFoundBanner
         *
         * The recommended approach would be to use hook `useEventListener`
         * But hooks should not be called from regular JavaScript functions
         *
         * This ensures compatibility while migrating from `handleApiResponse` to `useHandleApiMutate`
         *
         * In case this event name is updated this code should be updated as well
         *
         * @see {@link https://react.dev/reference/rules/rules-of-hooks#only-call-hooks-from-react-functions | Rules of Hooks - React Docs}
         * @see src/router/templates/PrivatePage.tsx:NotFoundBanner
         * @see src/hooks/useEventListener.ts:useEventListener
         * @see src/services/hooks/handleApiMutate.ts:useHandleApiMutate
         */
        document.dispatchEvent(new CustomEvent('@devopness-404-API-Error'))
      )
    case 402:
      return of(
        callbackError(error),
        /**
         * Dispatches event @devopness-402-API-Error to enable UpgradePlanBanner
         *
         * The recommended approach would be to use hook `useEventListener`
         * But hooks should not be called from regular JavaScript functions
         *
         * This ensures compatibility while migrating from `handleApiResponse` to `useHandleApiMutate`
         *
         * In case this event name is updated this code should be updated as well
         *
         * @see {@link https://react.dev/reference/rules/rules-of-hooks#only-call-hooks-from-react-functions | Rules of Hooks - React Docs}
         * @see src/router/templates/PrivatePage.tsx:UpgradePlanBanner
         * @see src/hooks/useEventListener.ts:useEventListener
         * @see src/services/hooks/handleApiMutate.ts:useHandleApiMutate
         */
        document.dispatchEvent(
          new CustomEvent('@devopness-402-API-Error', {
            detail: { message: error.message },
          })
        )
      )
    case 500:
      return of(
        callbackError(error),
        /**
         * Dispatches event @devopness-500-API-Error to enable ServerErrorBanner
         *
         * The recommended approach would be to use hook `useEventListener`
         * But hooks should not be called from regular JavaScript functions
         *
         * This ensures compatibility while migrating from `handleApiResponse` to `useHandleApiMutate`
         *
         * In case this event name is updated this code should be updated as well
         *
         * @see {@link https://react.dev/reference/rules/rules-of-hooks#only-call-hooks-from-react-functions | Rules of Hooks - React Docs}
         * @see src/router/templates/PrivatePage.tsx:NotFoundBanner
         * @see src/hooks/useEventListener.ts:useEventListener
         * @see src/services/hooks/handleApiMutate.ts:useHandleApiMutate
         */
        document.dispatchEvent(
          new CustomEvent('@devopness-500-API-Error', {
            detail: {
              timestamp: new Date(),
            },
          })
        )
      )
    default:
      return of(callbackError(error))
  }
}

export type { HandleApiResponseOptions }
export {
  setApiAccessToken,
  handleApiResponse,
  refreshHandler,
  handleApiMutate,
  BASE_URL,
}
export default devopnessApi
