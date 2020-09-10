import devopnessApi, { handleApiResponse } from './api'

export default {
  listApplicationOptions: (...others: any) => handleApiResponse(
    devopnessApi.static.listApplicationOptions(),
    ...others
  ),
  listCronJobOptions: (...others: any) => handleApiResponse(
    devopnessApi.static.listCronJobOptions(),
    ...others
  ),
  listEnvironmentOptions: (...others: any) => handleApiResponse(
    devopnessApi.static.listEnvironmentOptions(),
    ...others
  ),
}
