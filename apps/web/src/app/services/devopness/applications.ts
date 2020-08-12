import devopnessApi, { handleApiResponse } from '../../../app/services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addApplication: (projectId: number, application: SdkModels.ApplicationCreate, ...others: any) => {
    return handleApiResponse(
      devopnessApi.projects.applications.addApplicationToProject(projectId, application),
      ...others
    )
  },
  updateApplication: (application: SdkModels.Application, ...others: any) => {
    return handleApiResponse(
      devopnessApi.applications.updateApplication(application.id, application),
      ...others
    )
  },
  fetchApplications: (projectId: number, ...others: any) => handleApiResponse(
    devopnessApi.projects.applications.listProjectApplications(projectId),
    ...others
  ),
  fetchApplication: (applicationId: number, ...others: any) => handleApiResponse(
    devopnessApi.applications.getApplication(applicationId),
    ...others
  ),
  deleteApplication: (applicationId: number, ...others: any) => handleApiResponse(
    devopnessApi.applications.deleteApplication(applicationId),
    ...others
  ),
  fetchStaticFrameworks: (...others: any) => handleApiResponse(
    devopnessApi.static.listLanguageRuntimes(),
    ...others
  ),
}
