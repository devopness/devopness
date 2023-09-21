import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import type { OptionProps } from 'src/components/Forms'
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
    networkId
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

  const subnetOptions: OptionProps<SdkModels.SubnetRelation>[] =
    data?.data.map((subnet) => ({
      value: { ...subnet },
      label: subnet.name,
    })) || []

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
    subnetOptionsAsFormOptions: subnetOptions,
    add,
  }
}

export { useSubnets }
