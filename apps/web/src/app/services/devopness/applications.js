import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

import { apiRequest } from 'app/helpers/api'

export default {
  addApplication: (projectId, application, ...others) => handleApiResponse(
    devopnessApi.projects.applications.addApplicationToProject(projectId, application),
    ...others
  ),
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
  fetchStaticFrameworks: (...others) => apiRequest(
    `/static/language-runtimes`,
    {},
    ...others,
  ),
}
