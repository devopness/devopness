import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addApplication: (projectId: number, application: SdkModels.ApplicationCreate, ...others: Function[]) => {
    return handleApiResponse(
      () => devopnessApi.projects.applications.addApplicationToProject(projectId, application),
      ...others
    )
  },
  updateApplication: (application: SdkModels.ApplicationUpdate, ...others: Function[]) => {
    return handleApiResponse(
      () => devopnessApi.applications.updateApplication(application.id, application),
      ...others
    )
  },
  fetchApplications: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.applications.listProjectApplications(projectId),
    ...others
  ),
  fetchApplication: (applicationId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.applications.getApplication(applicationId),
    ...others
  ),
  deleteApplication: (applicationId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.applications.deleteApplication(applicationId),
    ...others
  ),
  listApplicationScripts: (applicationId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.applications.listApplicationScripts(applicationId),
    ...others
  ),
  addScriptToApplication: (
    applicationId: number,
    applicationScriptCreate: SdkModels.ScriptCreate,
    ...others: Function[]
  ) => handleApiResponse(
    () => devopnessApi.applications.addScriptToApplication(applicationId, applicationScriptCreate),
    ...others
  ),
  deleteScript: (scriptId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.scripts.deleteScript(scriptId),
    ...others
  ),
}
