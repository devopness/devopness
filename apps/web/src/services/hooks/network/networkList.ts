import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'

const fetcher = async (environmentId: number, page: number | undefined) =>
  devopnessApi.environments.networks.listEnvironmentNetworks(
    environmentId,
    page
  )

function useNetworks(
  environmentId: number | null | undefined,
  page?: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.NetworkRelation[]>
  >(
    environmentId && page
      ? [
          environmentId,
          page,
          `/environments/${environmentId}?page=${page}`,
        ]
      : null,
    fetcher,
    options
  )

  return {
    data: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export { useNetworks }
