import { DevopnessApiClient, ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { of, from, Observable } from 'rxjs'
import { catchError, map, switchMap } from 'rxjs/operators'
import { navigate } from '@reach/router'

import { users } from '../../services/devopness'

import {
  hasRefreshCookie,
  deleteCookies,
  cookieHandler,
  getCookie,
  COOKIE_REFRESH_KEY
} from '../../helpers/cookie'

import { setIsLogged } from '../../redux/auth/constants'

const BASE_URL = process.env.API_BASE_URL

const devopnessApi = new DevopnessApiClient({ baseURL: BASE_URL })

export default devopnessApi

const setApiAccessToken = (newToken: string) => {
  devopnessApi.accessToken = newToken
}

const refreshHandler = () => {
  const options: SdkModels.UserRefreshTokenCreate = {
    refresh_token: getCookie(COOKIE_REFRESH_KEY)
  }

  const promise = users.refreshToken(options)

  return from(promise)
    .pipe(
      map(item => cookieHandler(item.data))
    )
}

export interface HandleApiResponseOptions<T> {
  handleResponse: (response: ApiResponse<T>) => ApiResponse<T> | T
}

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
    return from(promise())
      .pipe(
        map((response: ApiResponse<T>) => {
          return callbackSuccess(options.handleResponse(response))
        }),
        catchError((error: SdkExceptions.ApiError<T>) => {
          return errorControl(error, promise, callbackSuccess, callbackError, options)
        })
      )
  }
}

function errorControl<T>(
  error: SdkExceptions.ApiError<T>,
  promise: () => Promise<ApiResponse<T>>,
  callbackSuccess: Function,
  callbackError: Function,
  options: HandleApiResponseOptions<T> = {
    handleResponse: (response: ApiResponse<T>) => response?.data
  }
): Observable<any> {
  switch (error.status) {
    case 401:
      if (!hasRefreshCookie()) {
        deleteCookies()

        return of(
          callbackError(error),
          setIsLogged(false)
        )
      } else {
        return refreshHandler()
          .pipe(
            switchMap(() => handleApiResponse(promise, callbackSuccess, callbackError, options)),
            catchError((error: SdkExceptions.ApiError<T>) => {
              // NOTE: if fail to refresh token, logout user
              deleteCookies()
              return of(
                callbackError(error),
                setIsLogged(false)
              )
            }),
          )
      }
    case 403:
      return of(callbackError(error))
    case 404:
      navigate('/404')
      return of()
    default:
      return of(callbackError(error))
  }
}

export {
  setApiAccessToken,
  handleApiResponse,
  refreshHandler,
}
