import devopnessApi, { handleApiResponse } from '../../../app/services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addApplication: (projectId: number, application: SdkModels.ApplicationCreate, ...others: any) => {
    return handleApiResponse(
      devopnessApi.projects.applications.addApplicationToProject(projectId, application),
      ...others
    )
  },
  updateApplication: (application: SdkModels.ApplicationUpdate, ...others: any) => {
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
  listApplicationScripts: (applicationId: number, ...others: any) => handleApiResponse(
    devopnessApi.applications.listApplicationScripts(applicationId),
    ...others
  ),
  addScriptToApplication: (applicationId: number, applicationScriptCreate: SdkModels.ApplicationScriptCreate, ...others: any): SdkModels.ApplicationScriptCreate => handleApiResponse(
    devopnessApi.applications.addScriptToApplication(applicationId, applicationScriptCreate),
    ...others
  ),
  deleteScript: (scriptId: number, ...others: any): void => handleApiResponse(
    devopnessApi.scripts.deleteScript(scriptId),
    ...others
  ),
}
