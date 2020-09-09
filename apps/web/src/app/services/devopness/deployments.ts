import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDeploymentsByProjectId: (projectId: number, ...others: any) => handleApiResponse(
    devopnessApi.projects.deployments.listProjectDeployments(projectId),
    ...others
  ),
  fetchDeploymentsByAppId: (applicationId: number, ...others: any): SdkModels.Deployment[] => handleApiResponse(
    devopnessApi.applications.listApplicationDeployments(applicationId),
    ...others
  ),
  fetchDeployment: (deploymentId: number, ...others: any) => handleApiResponse(
    devopnessApi.deployments.getDeployment(deploymentId),
    ...others
  ),
  addDeployment: (applicationId: number, applicationDeploymentCreate: SdkModels.ApplicationDeploymentCreate, ...others: any) => handleApiResponse(
    devopnessApi.applications.deployApplication(applicationId, applicationDeploymentCreate),
    ...others
  ),
  fetchDeploymentStepLog: (deploymentId: number, deploymentStepId: number, ...others: any) => handleApiResponse(
    devopnessApi.logs.getDeploymentStepLog(deploymentId, deploymentStepId),
    ...others
  )
}
