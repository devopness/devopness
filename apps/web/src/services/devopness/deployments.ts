import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDeploymentsByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.deployments.listProjectDeployments(projectId),
    ...others
  ),
  fetchDeploymentsByApplicationId: (applicationId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.applications.listApplicationDeployments(applicationId),
    ...others
  ),
  fetchDeployment: (deploymentId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.deployments.getDeployment(deploymentId),
    ...others
  ),
  addApplicationDeployment: (
    applicationId: number,
    applicationDeploymentCreate: SdkModels.DeploymentCreate,
    ...others: Function[]
  ) => handleApiResponse(
    devopnessApi.applications.deployApplication(applicationId, applicationDeploymentCreate),
    ...others
  ),
  fetchDeploymentStepLog: (deploymentId: number, deploymentStepOrder: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.logs.getDeploymentStepLog(deploymentId, deploymentStepOrder),
    ...others
  )
}
