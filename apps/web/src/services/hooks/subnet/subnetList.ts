import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

const fetcher = async (subnetId: number, page: number | undefined) =>
  devopnessApi.networks.subnets.listNetworkSubnets(subnetId, page)

function useSubnets(
  networkId: number | null | undefined,
  page?: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.SubnetRelation[]>
  >(
    networkId && page
      ? [
          networkId,
          page,
          `/network/${networkId}/subnet?page=${page}`,
        ]
      : null,
    fetcher,
    options
  )
  const { apiMutate, isMutating } = useHandleApiMutate()

  const add = async (
    networkId: number,
    subnet: SdkModels.SubnetNetworkCreate
  ) => {
    apiMutate(() =>
      devopnessApi.networks.subnets.addNetworkSubnet(networkId, subnet)
    )
  }

  return {
    data: data,
    isLoading: !error && !data,
    isError: error,
    isSubmitting: isMutating,
    isValidating,
    add,
  }
}

export { useSubnets }
