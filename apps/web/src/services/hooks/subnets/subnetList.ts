import { type SdkExceptions, type SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  environmentId,
  page,
  perPage,
]: [
  number,
  number?,
  number?,
  string?,
]) => devopnessApi.subnets.listEnvironmentSubnets(environmentId, page, perPage)

type UseSubnetsProps = {
  environmentId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useSubnets({
  environmentId,
  page,
  perPage,
  options = {},
}: UseSubnetsProps) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      `/environments/${environmentId}/subnets?page=${page}&perPage=${perPage}`,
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
