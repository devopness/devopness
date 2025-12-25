import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (networkId: number, page?: number, perPage?: number) =>
  devopnessApi.networks.subnets.listNetworkSubnets(networkId, page, perPage)

type UseSubnetsProps = {
  networkId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useSubnets({
  networkId,
  page,
  perPage,
  options = {},
}: UseSubnetsProps) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(networkId), [
      networkId,
      page,
      perPage,
      `/networks/${networkId}/subnets?page=${page}&perPage=${perPage}`,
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
    add,
    data: data?.data ?? [],
    isError: !!error,
    isLoading: !error && !data,
    isMutating,
    isSubmitting: isMutating,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useSubnets }
