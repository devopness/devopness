import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  fetchCronJobsByProjectId: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.projects.cronjobs.listProjectCronJobs(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchCronJobsById: (
    cronJobId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.cronjobs.getCronJob(cronJobId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addCronJobs: (
    environmentId: number,
    cronJobCreate: SdkModels.CronJobEnvironmentCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.cronjobs.addEnvironmentCronJob(
          environmentId,
          cronJobCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateCronJob: (
    cronJobId: number,
    cronJobUpdate: SdkModels.CronJobUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.cronjobs.updateCronJob(cronJobId, cronJobUpdate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteCronJobs: (
    cronJobId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.cronjobs.deleteCronJob(cronJobId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
