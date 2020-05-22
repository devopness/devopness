import { of } from 'rxjs'
import { catchError, map, switchMap } from 'rxjs/operators'
import { navigate } from '@reach/router'

import { request, hasRefreshCookie, refreshHandler, deleteCookies } from 'app/helpers/request'
import { setIsLogged } from 'app/redux/auth/constants'

export const apiRequest = (url, options, callbackSuccess, callbackError) => {
  return request(url, options).pipe(
    map(callbackSuccess),
    catchError(err => {
      switch (err.status) {
        case 401:
          return !hasRefreshCookie()
            ? of(
              callbackError(err.message),
              setIsLogged(false)
            )
            : refreshHandler()
              .pipe(
                switchMap(() => {
                  return apiRequest(
                    url,
                    options,
                    callbackSuccess,
                    () => {
                      setIsLogged(false)
                      callbackError({ ...err.message, status: err.status })
                    }
                  )
                }
                ),
                catchError(err => {
                  // NOTE: if fail to refresh token, logout user
                  deleteCookies()
                  return of(
                    callbackError({ ...err.message, status: err.status }),
                    setIsLogged(false)
                  )
                }),
              )

        case 403:
          return of(callbackError({ ...err.message, status: err.status }))

        case 404:
          return navigate('/404/')

        default:
          return of(callbackError({ ...err.message, status: err.status }))
      }
    }),
  )
}

export default {
  signUp: (body, ...others) => apiRequest(
    '/users',
    { method: 'POST', body },
    ...others
  ),
  login: (body, ...others) => apiRequest(
    '/users/login',
    { method: 'POST', body },
    ...others
  ),
  logout: (...others) => apiRequest(
    '/users/logout',
    { xhrFields: { withCredentials: true } },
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
  getMyProfile: (...others) => apiRequest(
    `/users/me`,
    {},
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
  )
}
