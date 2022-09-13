import devopnessApi, { handleApiResponse } from './api'

export default {
  listApplicationOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.listApplicationOptions(),
      ...others
    ),
  listCronJobOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.listCronJobOptions(),
      ...others
    ),
  listEnvironmentOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.listEnvironmentOptions(),
      ...others
    ),
  listServiceOptions: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.listServiceOptions(),
      ...others
    ),
  getCloudProviderService: (serviceCode: string, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.getCloudProviderService(serviceCode),
      ...others
    ),
  listCloudProviderServiceRegions: (
    serviceCode: string,
    regionCode: string,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.static.listCloudProviderServiceRegions(
          serviceCode,
          regionCode
        ),
      ...others
    ),
  listCloudProviders: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.static.listCloudProviders(),
      ...others
    ),
  listPermissions: (...others: Function[]) =>
    handleApiResponse(() => devopnessApi.static.listPermissions(), ...others),
}
