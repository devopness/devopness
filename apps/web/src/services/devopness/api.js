import { DevopnessApiClient } from '@devopness/sdk-js'

import { of, from } from 'rxjs'
import { catchError, map, switchMap } from 'rxjs/operators'
import { navigate } from '@reach/router'

import { users } from '../../services/devopness'

import { getCookie, COOKIE_REFRESH_KEY } from 'app/helpers/cookie'
import { hasRefreshCookie, deleteCookies, cookieHandler } from 'app/helpers/request'

import { setIsLogged } from 'app/redux/auth/constants'

const BASE_URL = process.env.API_BASE_URL

const devopnessApi = new DevopnessApiClient({ baseURL: BASE_URL })

export default devopnessApi

export const setApiAccessToken = (newToken) => {
  devopnessApi.accessToken = newToken
}

export const handleApiResponse = (promise, callbackSuccess, callbackError) => {
  setApiAccessToken(getCookie('access_token'))
  // returns the result of the promise if no process callback is informed
  if (!(callbackSuccess && callbackError)) {
    return from(promise)
  } else {
    return from(promise)
      .pipe(
        map(item => callbackSuccess(item.data)),
        catchError(error => errorControl(error, callbackSuccess, callbackError, promise))
      )
  }
}

export const errorControl = (error, callbackSuccess, callbackError, promise) => {
  switch (error.status) {
    case 401:
      if (!hasRefreshCookie()) {
        return of(callbackError(error), setIsLogged(false))
      } else {
        return refreshHandler()
          .pipe(
            switchMap(() => handleApiResponse(promise, callbackSuccess, callbackError)),
            catchError(error => {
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
      return navigate('/404/')

    default:
      return of(callbackError(error))
  }
}

export const refreshHandler = () => {
  const promise = users.refreshToken({ 'refresh_token': getCookie(COOKIE_REFRESH_KEY) })

  return from(promise)
    .pipe(
      map(item => cookieHandler(item.data))
    )
}
