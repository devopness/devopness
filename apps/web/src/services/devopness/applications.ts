import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchApplications: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.applications.listProjectApplications(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchListEnvironmentApplications: (
    environmentId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.applications.listEnvironmentApplications(
          environmentId
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchApplicationById: (
    applicationId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.applications.getApplication(applicationId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addApplication: (
    projectId: number,
    application: SdkModels.ApplicationCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () =>
        devopnessApi.projects.applications.addApplicationToProject(
          projectId,
          application
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  updateApplication: (
    application: SdkModels.ApplicationUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () =>
        devopnessApi.applications.updateApplication(
          application.id,
          application
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  deleteApplication: (
    applicationId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.applications.deleteApplication(applicationId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  listApplicationScripts: (
    applicationId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.applications.listApplicationScripts(applicationId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addScriptToApplication: (
    applicationId: number,
    applicationScriptCreate: SdkModels.ScriptCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.applications.addScriptToApplication(
          applicationId,
          applicationScriptCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteScript: (
    scriptId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.scripts.deleteScript(scriptId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
