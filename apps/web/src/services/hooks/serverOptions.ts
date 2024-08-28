import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (
  cloudProviderService: string
): Promise<ApiResponse<SdkModels.CloudProviderService>> =>
  devopnessApi.static.cloudProviderServices.getStaticCloudProviderService(
    cloudProviderService
  )

function useServerOptions(
  cloudProviderService: string,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    cloudProviderService
      ? [
          cloudProviderService,
          `cloud-provider-options/${cloudProviderService}`,
        ]
      : undefined,
    fetcher,
    {
      ...options,
      revalidateIfStale: false,
      revalidateOnFocus: false,
    }
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useServerOptions
