import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  getProjects: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.listProjects(),
    ...others
  ),
  fetchProjectById: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.getProject(projectId),
    ...others
  ),
  addProject: (project: SdkModels.ProjectCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.addProject(project),
    ...others
  ),
  updateProject: (projectId: number, project: SdkModels.ProjectUpdate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.updateProject(projectId, project),
    ...others
  )
}
