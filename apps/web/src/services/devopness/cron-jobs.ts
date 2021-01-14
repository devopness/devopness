import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchCronJobsByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.cronjobs.listProjectCronJobs(projectId),
    ...others
  ),
  fetchCronJobsById: (cronJobId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.cronjobs.getCronJob(cronJobId),
    ...others
  ),
  addCronJobs: (projectId: number, cronJobCreate: SdkModels.CronJobCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.cronjobs.addCronJobToProject(projectId, cronJobCreate),
    ...others
  ),
  updateCronJob: (cronJobId: number, cronJobUpdate: SdkModels.CronJobUpdate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.cronjobs.updateCronJob(cronJobId, cronJobUpdate),
    ...others
  ),
  deleteCronJobs: (cronJobId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.cronjobs.deleteCronJob(cronJobId),
    ...others
  ),
}
