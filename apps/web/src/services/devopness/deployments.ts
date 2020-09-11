import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDeploymentsByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.deployments.listProjectDeployments(projectId),
    ...others
  ),
  fetchDeploymentsByAppId: (applicationId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.applications.listApplicationDeployments(applicationId),
    ...others
  ),
  fetchDeployment: (deploymentId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.deployments.getDeployment(deploymentId),
    ...others
  ),
  addDeployment: (
    applicationId: number,
    applicationDeploymentCreate: SdkModels.ApplicationDeploymentCreate,
    ...others: Function[]
  ) => handleApiResponse(
    devopnessApi.applications.deployApplication(applicationId, applicationDeploymentCreate),
    ...others
  ),
  fetchDeploymentStepLog: (deploymentId: number, deploymentStepId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.logs.getDeploymentStepLog(deploymentId, deploymentStepId),
    ...others
  )
}
