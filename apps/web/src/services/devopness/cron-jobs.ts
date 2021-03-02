import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchCronJobsByProjectId: (projectId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.projects.cronjobs.listProjectCronJobs(projectId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  fetchListEnvironmentCronJobs: (environmentId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.environments.cronjobs.listEnvironmentCronJobs(environmentId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  fetchCronJobsById: (cronJobId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.cronjobs.getCronJob(cronJobId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  addCronJobs: (projectId: number, cronJobCreate: SdkModels.CronJobCreate, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.projects.cronjobs.addCronJobToProject(projectId, cronJobCreate),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  updateCronJob: (cronJobId: number, cronJobUpdate: SdkModels.CronJobUpdate, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.cronjobs.updateCronJob(cronJobId, cronJobUpdate),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  deleteCronJobs: (cronJobId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.cronjobs.deleteCronJob(cronJobId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
}
