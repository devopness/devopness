import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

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
  fetchEnvironmentById: (environmentId, ...others) => handleApiResponse(
    devopnessApi.environments.getEnvironment(environmentId),
    ...others
  ),
  updateEnvironment: (environmentId, environment, ...others) => handleApiResponse(
    devopnessApi.environments.updateEnvironment(environmentId, environment),
    ...others
  ),
}
