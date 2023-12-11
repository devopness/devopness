import type { SdkModels, ApiResponse } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import type { OptionProps } from 'src/components/Forms'

const fetcher = async (
  cloudProviderServiceCode: SdkModels.CloudProviderServiceCode
) =>
  devopnessApi.static.cloudProviderServices.getStaticCloudProviderService(
    cloudProviderServiceCode
  )

// TODO: move this hook to src/services/hooks/static, see: https://devopness.atlassian.net/browse/DVN-13217
function useStaticCloudProviderServices(
  cloudProviderServiceCode:
    | SdkModels.ServerCloudServiceCode
    | SdkModels.CloudProviderServiceCode
    | undefined,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.CloudProviderService>
  >(
    cloudProviderServiceCode
      ? [
          cloudProviderServiceCode,
          `static/cloud-providers-services`,
        ]
      : undefined,
    fetcher,
    options
  )
  const regionOptions: OptionProps[] =
    data?.data?.regions?.map(({ code, name }) => ({
      value: code,
      label: name,
    })) || []

  return {
    data: data,
    isLoading: !data && !error && isValidating,
    isError: error,
    regionAsFormOptions: regionOptions,
  }
}

export { useStaticCloudProviderServices }
