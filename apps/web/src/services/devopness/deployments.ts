import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDeploymentsByProjectId: (projectId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.projects.deployments.listProjectDeployments(projectId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  fetchDeploymentsByApplicationId: (applicationId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.applications.listApplicationDeployments(applicationId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  fetchDeployment: (deploymentId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.deployments.getDeployment(deploymentId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  addApplicationDeployment: (
    applicationId: number,
    applicationDeploymentCreate: SdkModels.DeploymentCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) => handleApiResponse(
    () => devopnessApi.applications.deployApplication(applicationId, applicationDeploymentCreate),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  )
}
