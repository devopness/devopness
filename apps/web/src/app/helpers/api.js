import { of, from } from 'rxjs'
import { catchError, map, switchMap } from 'rxjs/operators'
import { navigate } from '@reach/router'
import { DevopnessApiClient } from '@devopness/sdk-js'

import { getCookie } from 'app/helpers/cookie'
import { request, hasRefreshCookie, refreshHandler, deleteCookies } from 'app/helpers/request'
import { setIsLogged } from 'app/redux/auth/constants'

const BASE_URL = process.env.API_BASE_URL
const devopnessApi = new DevopnessApiClient({ baseURL: BASE_URL })

export const errorControll = (error, callbackSuccess, callbackError, promise, url, options) => {
  switch (error.status) {
    case 401:
      if (!hasRefreshCookie()) {
        return of(callbackError(error), setIsLogged(false))
      } else {
        return refreshHandler()
          .pipe(
            switchMap(() => {
              if (promise) {
                return handleApiResponse(promise, callbackSuccess, callbackError)
              } else {
                return apiRequest(
                  url,
                  options,
                  callbackSuccess,
                  () => {
                    callbackError(error)
                    setIsLogged(false)
                  }
                )
              }
            }),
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
        catchError(error => errorControll(error, callbackSuccess, callbackError, promise))
      )
  }
}

export const apiRequest = (url, options, callbackSuccess, callbackError) => {
  setApiAccessToken(getCookie('access_token'))
  return request(url, options)
    .pipe(
      map(callbackSuccess),
      catchError(error => errorControll(error, callbackSuccess, callbackError, null, url, options)),
    )
}

export default {
  signUp: (body, ...others) => handleApiResponse(
    devopnessApi.users.addUser(body),
    ...others
  ),
  login: (body, callbackSuccess, callbackError) => handleApiResponse(
    devopnessApi.users.login({ email: body.email, password: body.password }),
    (response) => {
      if (response && response.data) {
        setApiAccessToken(response.data.access_token)
      }
      return callbackSuccess(response)
    },
    callbackError
  ),
  logout: (...others) => handleApiResponse(
    devopnessApi.users.logout(),
    ...others
  ),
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
  fetchEnvironmentsByProjectId: (projectId, ...others) => apiRequest(
    `/projects/${projectId}/environments`,
    {},
    ...others
  ),
  fetchEnvironmentById: (environmentId, ...others) => apiRequest(
    `/environments/${environmentId}`,
    { method: 'GET' },
    ...others
  ),
  createEnvironment: (projectId, body, ...others) => apiRequest(
    `/projects/${projectId}/environments`,
    { method: 'POST', body },
    ...others
  ),
  updateEnvironment: (body, ...others) => apiRequest(
    `/environments/${body.id}`,
    { method: 'PUT', body },
    ...others
  ),
  deleteEnvironmentById: (environmentId, ...others) => apiRequest(
    `/environments/${environmentId}`,
    { method: 'DELETE' },
    ...others
  ),
  setServerLinkedToTheEnvironment: (environmentId, body, ...others) => apiRequest(
    `/environments/${environmentId}/servers/replace-linked-servers`,
    { method: 'POST', body },
    ...others
  ),
  createServer: (projectId, body, ...others) => apiRequest(
    `/projects/${projectId}/servers`,
    { method: 'POST', body },
    ...others
  ),
  getServersById: (projectId, ...others) => apiRequest(
    `/projects/${projectId}/servers`,
    {},
    ...others
  ),
  getServerPendingCommands: (body, ...others) => apiRequest(
    `/servers/${body.id}/commands`,
    {},
    ...others
  ),
  getMyProfile: (...others) => handleApiResponse(
    devopnessApi.users.getUser('me'),
    ...others
  ),
  getServerDetails: (body, ...others) => apiRequest(
    `/servers/${body.id}`,
    {},
    ...others
  ),
  fetchSSHKeys: (projectId, ...others) => apiRequest(
    `/projects/${projectId}/ssh-keys`,
    {},
    ...others
  ),
  addSSHKeys: (projectId, body, ...others) => apiRequest(
    `/projects/${projectId}/ssh-keys`,
    { method: 'POST', body },
    ...others
  ),
  deleteSSHKeys: (keyId, ...others) => apiRequest(
    `/ssh-keys/${keyId}`,
    { method: 'DELETE' },
    ...others
  ),
  upsertApplication: (projectId, body, ...others) => apiRequest(
    body.id ? `/applications/${body.id}` : `/projects/${projectId}/applications/`,
    { method: body.id ? 'PUT' : 'POST', body },
    ...others
  ),
  deleteApplication: (keyId, ...others) => apiRequest(
    `/applications/${keyId}`,
    { method: 'DELETE' },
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
  fetchDeploymentsByProjectId: (projectId, ...others) => apiRequest(
    `/projects/${projectId}/deployments`,
    {},
    ...others
  ),
  fetchDeploymentsByAppId: (appId, ...others) =>
    apiRequest(
      `/applications/${appId}/deployments`,
      {},
      ...others
    ),
  fetchDeployment: (deploymentId, ...others) =>
    apiRequest(
      `/deployments/${deploymentId}`,
      {},
      ...others
    ),
  addDeployment: (appId, body, ...others) => {
    return apiRequest(
      `/applications/${appId}/deployments`,
      { method: 'POST', body },
      ...others
    )
  },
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
  fetchRepositories: (providerName, ...others) => apiRequest(
    `/source-providers/${providerName}/repositories`,
    {},
    ...others
  ),
  fetchRepository: ({ providerName, repositoryInfo }, ...others) => apiRequest(
    `/source-providers/${providerName}/repositories/${repositoryInfo}`,
    {},
    ...others
  ),
  linkSocialProvider: (providerId, code, ...others) => apiRequest(
    `/social-accounts/`,
    { method: 'POST', body: { provider: providerId, callback_code: code } },
    ...others
  ),
  fetchApplications: (projectId, ...others) => apiRequest(
    `/projects/${projectId}/applications`,
    {},
    ...others
  ),
  fetchApplication: (applicationId, ...others) => apiRequest(
    `/applications/${applicationId}`,
    {},
    ...others
  ),
  fetchProcessesByProjectId: (projectId, ...others) => apiRequest(
    `/projects/${projectId}/processes`,
    {},
    ...others
  ),
  addProcess: (projectId, body, ...others) => apiRequest(
    `/projects/${projectId}/processes`,
    { method: 'POST', body },
    ...others
  ),
  deleteProcess: (processId, ...others) => apiRequest(
    `/processes/${processId}`,
    { method: 'DELETE' },
    ...others
  ),
  fetchNetworRuleskByProjectId: (projectId, ...others) => apiRequest(
    `/projects/${projectId}/network-rules`,
    {},
    ...others
  ),
  addNetworkRule: (projectId, body, ...others) => apiRequest(
    `/projects/${projectId}/network-rules`,
    { method: 'POST', body },
    ...others
  ),
  deleteNetworkRule: (ruleId, ...others) => apiRequest(
    `/network-rules/${ruleId}`,
    { method: 'DELETE' },
    ...others
  ),
  fetchStaticFrameworks: (...others) => apiRequest(
    `/static/language-runtimes`,
    {},
    ...others,
  ),
  refreshToken: (options, ...others) => handleApiResponse(
    devopnessApi.users.refreshToken(options),
    ...others
  )
}
