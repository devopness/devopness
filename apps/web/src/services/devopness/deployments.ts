import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDeploymentsByProjectId: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      // TODO: call the List project actions of a resource type and action type endpoint when available
      () => devopnessApi.projects.listProjects(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchDeployment: (
    actionId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.actions.getAction(actionId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addApplicationDeployment: (
    applicationId: number,
    applicationDeploymentCreate: SdkModels.ApplicationDeployment,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.applications.deployApplication(
          applicationId,
          applicationDeploymentCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
