import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

import { apiRequest } from 'app/helpers/api'

export default {
  fetchEnvironmentsByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.environments.listProjectEnvironments(projectId),
    ...others
  ),
  addEnvironment: (projectId, environment, ...others) => handleApiResponse(
    devopnessApi.projects.environments.addEnvironmentToProject(projectId, environment),
    ...others
  ),
  setServerLinkedToTheEnvironment: (environmentId, serverIdList, ...others) => handleApiResponse(
    devopnessApi.environments.servers.replaceLinkedServers(environmentId, serverIdList),
    ...others
  ),
  deleteEnvironmentById: (environmentId, ...others) => handleApiResponse(
    devopnessApi.environments.deleteEnvironment(environmentId),
    ...others
  ),
  fetchEnvironmentById: (environmentId, ...others) => apiRequest(
    `/environments/${environmentId}`,
    { method: 'GET' },
    ...others
  ),
  updateEnvironment: (body, ...others) => apiRequest(
    `/environments/${body.id}`,
    { method: 'PUT', body },
    ...others
  ),
}
