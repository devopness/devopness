import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  subnetId,
]: [
  number,
  string,
]) => devopnessApi.subnets.getSubnet(subnetId)

function useSubnet(
  subnetId: number | null | undefined,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(subnetId), [
      subnetId,
      `/subnetId/${subnetId}`,
    ]),
    fetcher,
    options
  )

  const create = (
    {
      networkId,
      ...data
    }: { networkId?: number } & Parameters<
      typeof devopnessApi.networks.subnets.addNetworkSubnet
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.networks.subnets.addNetworkSubnet>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(networkId)) return

    apiMutate(
      () => devopnessApi.networks.subnets.addNetworkSubnet(networkId, data),
      callbackSuccess,
      callbackError
    )
  }

  const remove = (
    data: { resourceId: number },
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.subnets.deleteSubnet>>
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) =>
    apiMutate(
      () => devopnessApi.subnets.deleteSubnet(data.resourceId),
      callbackSuccess,
      callbackError
    )

  return {
    data: data?.data,
    isLoading: !error && !data,
    remove,
    create,
    isSubmitting: isMutating,
    isMutating,
    isError: !!error,
    isValidating,
    error,
  }
}

export { useSubnet }
