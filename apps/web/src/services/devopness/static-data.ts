import devopnessApi, { handleApiResponse } from './api'

export default {
  listApplicationOptions: (...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.static.getStaticApplicationOptions(),
      ...others
    ),
  listCronJobOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.getStaticCronJobOptions(),
      ...others
    ),
  listEnvironmentOptions: (...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.static.getStaticEnvironmentOptions(),
      ...others
    ),
  listServiceOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.getStaticServiceOptions(),
      ...others
    ),
  getCloudProviderService: (serviceCode: string, ...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.static.getStaticCloudProviderService(
          serviceCode
        ),
      ...others
    ),
  listCloudProviderServiceRegions: (
    serviceCode: string,
    regionCode: string,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.static.listStaticCloudInstancesByCloudProviderServiceCodeAndRegionCode(
          serviceCode,
          regionCode
        ),
      ...others
    ),
  listPermissions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.listStaticPermissions(),
      ...others
    ),
}
