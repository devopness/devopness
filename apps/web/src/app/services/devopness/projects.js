import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  getProjects: (...others) => handleApiResponse(
    devopnessApi.projects.listProjects(),
    ...others
  ),
  fetchProjectById: (projectId, others) => handleApiResponse(
    devopnessApi.projects.getProject(projectId),
    ...others
  ),
  addProject: (project, ...others) => handleApiResponse(
    devopnessApi.projects.addProject(project),
    ...others
  ),
  updateProject: (projectId, project, ...others) => handleApiResponse(
    devopnessApi.projects.updateProject(projectId, project),
    ...others
  )
}
