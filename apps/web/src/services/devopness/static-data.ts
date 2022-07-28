import devopnessApi, { handleApiResponse } from './api'

export default {
  listApplicationOptions: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.static.listApplicationOptions(),
    ...others
  ),
  listCronJobOptions: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.static.listCronJobOptions(),
    ...others
  ),
  listEnvironmentOptions: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.static.listEnvironmentOptions(),
    ...others
  ),
  listServiceOptions: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.static.listServiceOptions(),
    ...others
  ),
  listServerOptions: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.static.listServerOptions(),
    ...others
  ),
  listCloudProviders: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.static.listCloudProviders(),
    ...others
  ),
}
