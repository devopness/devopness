import devopnessApi, { handleApiResponse } from './api'

export default {
  listApplicationOptions: (...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.static.applicationOptions.getStaticApplicationOptions(),
      ...others
    ),
  listCronJobOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.cronJobOptions.getStaticCronJobOptions(),
      ...others
    ),
  listEnvironmentOptions: (...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.static.environmentOptions.getStaticEnvironmentOptions(),
      ...others
    ),
  listServiceOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.serviceOptions.getStaticServiceOptions(),
      ...others
    ),
  getCloudProviderService: (serviceCode: string, ...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.static.cloudProviderServices.getStaticCloudProviderService(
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
        devopnessApi.static.cloudProviderServiceInstances.listStaticCloudInstancesByCloudProviderServiceCodeAndRegionCode(
          serviceCode,
          regionCode
        ),
      ...others
    ),
  listCloudProviders: (...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.static.cloudProviderOptions.listStaticCloudProviderOptions(),
      ...others
    ),
  listPermissions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.permissions.listStaticPermissions(),
      ...others
    ),
}
