import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchEnvironmentsByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.environments.listProjectEnvironments(projectId),
    ...others
  ),
  addEnvironment: (projectId: number, environmentCreate: SdkModels.EnvironmentCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.environments.addEnvironmentToProject(projectId, environmentCreate),
    ...others
  ),
  setServerLinkedToTheEnvironment: (environmentId: number, environmentLinkItem: SdkModels.EnvironmentLinkItem, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.environments.servers.replaceLinkedServers(environmentId, environmentLinkItem),
    ...others
  ),
  deleteEnvironmentById: (environmentId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.environments.deleteEnvironment(environmentId),
    ...others
  ),
  fetchEnvironmentById: (environmentId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.environments.getEnvironment(environmentId),
    ...others
  ),
  updateEnvironment: (environmentId: number, environmentUpdate: SdkModels.EnvironmentUpdate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.environments.updateEnvironment(environmentId, environmentUpdate),
    ...others
  ),
}
