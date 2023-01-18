import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  getProjects: (...others: Function[]) =>
    handleApiResponse(() => devopnessApi.projects.listProjects(), ...others),
  fetchProjectById: (projectId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.projects.getProject(projectId),
      ...others
    ),
  addProject: (project: SdkModels.ProjectCreate, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.projects.addProject(project),
      ...others
    ),
}
