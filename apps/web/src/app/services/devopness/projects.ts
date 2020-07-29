import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  getProjects: (...others: any) => handleApiResponse(
    devopnessApi.projects.listProjects(),
    ...others
  ),
  fetchProjectById: (projectId: number, others: any) => handleApiResponse(
    devopnessApi.projects.getProject(projectId),
    ...others
  ),
  addProject: (project: SdkModels.ProjectCreate, ...others: any) => handleApiResponse(
    devopnessApi.projects.addProject(project),
    ...others
  ),
  updateProject: (projectId: number, project: SdkModels.ProjectCreate, ...others: any) => handleApiResponse(
    devopnessApi.projects.updateProject(projectId, project),
    ...others
  )
}
