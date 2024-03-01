import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, subnetId: number, page?: number) =>
  devopnessApi.networks.subnets.listNetworkSubnets(subnetId, page)

type UseSubnetsProps = {
  networkId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useSubnets({ networkId, page, options = {} }: UseSubnetsProps) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(networkId), [
      `/networks/${networkId}/subnets?page=${page}`,
      networkId,
      page,
    ]),
    fetcher,
    options
  )

  const add = async (
    networkId: number,
    subnet: SdkModels.SubnetNetworkCreate
  ) => {
    apiMutate(() =>
      devopnessApi.networks.subnets.addNetworkSubnet(networkId, subnet)
    )
  }

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isSubmitting: isMutating,
    isValidating,
    add,
  }
}

export { useSubnets }
