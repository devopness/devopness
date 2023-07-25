import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (
  cloudProviderService: string
): Promise<ApiResponse<SdkModels.CloudProviderService>> => {
  return devopnessApi.static.cloudProviderServices.getStaticCloudProviderService(
    cloudProviderService
  )
}

function useServerOptions(
  cloudProviderService: string,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.CloudProviderService>
  >(
    cloudProviderService
      ? [
          cloudProviderService,
          `cloud-provider-options/${cloudProviderService}`,
        ]
      : undefined,
    fetcher,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
    }
  )
  return {
    serverOptions: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useServerOptions
