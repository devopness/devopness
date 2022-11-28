import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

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
    environmentId: number,
    application: SdkModels.ApplicationProjectCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () =>
        devopnessApi.environments.applications.addEnvironmentApplication(
          environmentId,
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
}
