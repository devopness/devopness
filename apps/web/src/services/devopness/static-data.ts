import devopnessApi, { handleApiResponse } from './api'

export default {
  listApplicationOptions: (...others: Function[]) => handleApiResponse(
    devopnessApi.static.listApplicationOptions(),
    ...others
  ),
  listCronJobOptions: (...others: Function[]) => handleApiResponse(
    devopnessApi.static.listCronJobOptions(),
    ...others
  ),
  listEnvironmentOptions: (...others: Function[]) => handleApiResponse(
    devopnessApi.static.listEnvironmentOptions(),
    ...others
  ),
}
