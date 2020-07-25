import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  addApplication: (projectId, application, ...others) => {
    return handleApiResponse(
      devopnessApi.projects.applications.addApplicationToProject(projectId, application),
      ...others
    )
  },
  updateApplication: (application, ...others) => {
    return handleApiResponse(
      devopnessApi.applications.updateApplication(application.id, application),
      ...others
    )
  },
  fetchApplications: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.applications.listProjectApplications(projectId),
    ...others
  ),
  fetchApplication: (applicationId, ...others) => handleApiResponse(
    devopnessApi.applications.getApplication(applicationId),
    ...others
  ),
  deleteApplication: (applicationId, ...others) => handleApiResponse(
    devopnessApi.applications.deleteApplication(applicationId),
    ...others
  ),
  fetchStaticFrameworks: (...others) => handleApiResponse(
    devopnessApi.static.listLanguageRuntimes(),
    ...others
  ),
}
