import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'

const fetcher = async (networkId: number) =>
  devopnessApi.networks.getNetwork(networkId)

function useNetwork(
  networkId: number | null | undefined,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<ApiResponse<SdkModels.Network>>(
    networkId
      ? [
          networkId,
          `/networks/${networkId}`,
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

export { useNetwork }
