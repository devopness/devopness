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
  addDeployment: (applicationId: number, applicationToDeploy: SdkModels.ExtraBodyParams, ...others: any) => handleApiResponse(
    devopnessApi.applications.deployApplication(applicationId, applicationToDeploy),
    ...others
  ),
  fetchDeploymentStepLog: (deploymentId: number, deploymentStepId: number, ...others: any) => handleApiResponse(
    devopnessApi.logs.getDeploymentStepLog(deploymentId, deploymentStepId),
    ...others
  )
}
