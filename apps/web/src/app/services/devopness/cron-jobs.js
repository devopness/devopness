import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchCronJobsByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.cronjobs.listProjectCronJobs(projectId),
    ...others
  ),
  fetchCronJobsById: (cronJobId, ...others) => handleApiResponse(
    devopnessApi.cronjobs.getCronJob(cronJobId),
    ...others
  ),
  addCronJobs: (projectId, cronJobCreate, ...others) => handleApiResponse(
    devopnessApi.projects.cronjobs.addCronJobToProject(projectId, cronJobCreate),
    ...others
  ),
  deleteCronJobs: (cronJobsId, ...others) => handleApiResponse(
    devopnessApi.cronjobs.deleteCronJob(cronJobsId),
    ...others
  ),
}
