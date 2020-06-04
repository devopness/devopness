import { of } from 'rxjs'
import { catchError, map, switchMap } from 'rxjs/operators'
import { navigate } from '@reach/router'

import { setApiAccessToken, refreshHandler } from 'app/services/devopness/api'

import { getCookie } from 'app/helpers/cookie'
import { request, hasRefreshCookie, deleteCookies } from 'app/helpers/request'
import { setIsLogged } from 'app/redux/auth/constants'

export const errorControl = (error, callbackSuccess, callbackError, url, options) => {
  switch (error.status) {
    case 401:
      if (!hasRefreshCookie()) {
        return of(callbackError(error), setIsLogged(false))
      } else {
        return refreshHandler()
          .pipe(
            switchMap(() => apiRequest(
              url,
              options,
              callbackSuccess,
              () => {
                callbackError(error)
                setIsLogged(false)
              }
            )),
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

export const apiRequest = (url, options, callbackSuccess, callbackError) => {
  setApiAccessToken(getCookie('access_token'))
  return request(url, options)
    .pipe(
      map(callbackSuccess),
      catchError(error => errorControl(error, callbackSuccess, callbackError, url, options)),
    )
}

export default {
  getProjects: (...others) => apiRequest(
    '/projects',
    {},
    ...others
  ),
  upsertProject: (body, ...others) => apiRequest(
    `/projects/${body.id ? body.id : ''}`,
    { method: body.id ? 'PUT' : 'POST', body },
    ...others
  ),
  fetchTasksByProjectId: (projectId, ...others) =>
    apiRequest(
      `/projects/${projectId}/tasks`,
      {},
      ...others
    ),
  fetchProjectById: (projectId, others) => apiRequest(
    `/projects/${projectId}`,
    {},
    ...others
  ),
  addTasks: (projectId, body, ...others) => apiRequest(
    `/projects/${projectId}/tasks`,
    { method: 'POST', body },
    ...others
  ),
  deleteTasks: (keyId, ...others) => apiRequest(
    `/tasks/${keyId}`,
    { method: 'DELETE' },
    ...others
  ),
  getActions: (...others) => apiRequest(
    `/actions`,
    {},
    ...others
  ),
  getProviderUrl: (providerId, ...others) => apiRequest(
    `/social-accounts/${providerId}/status`,
    {},
    ...others
  ),
  linkSocialProvider: (providerId, code, ...others) => apiRequest(
    `/social-accounts/`,
    { method: 'POST', body: { provider: providerId, callback_code: code } },
    ...others
  ),
}
