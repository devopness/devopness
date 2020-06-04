import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchDeploymentsByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.deployments.listProjectDeployments(projectId),
    ...others
  ),
  fetchDeploymentsByAppId: (applicationId, ...others) => handleApiResponse(
    devopnessApi.applications.listApplicationDeployments(applicationId),
    ...others
  ),
  fetchDeployment: (deploymentId, ...others) => handleApiResponse(
    devopnessApi.deployments.getDeployment(deploymentId),
    ...others
  ),
  addDeployment: (applicationId, applicationToDeploy, ...others) => handleApiResponse(
    devopnessApi.applications.deployApplication(applicationId, applicationToDeploy),
    ...others
  ),
}
