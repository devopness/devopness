import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'
import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = async (subnetId: number) =>
  devopnessApi.subnets.getSubnet(subnetId)

function useSubnet(
  subnetId: number | null | undefined,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    subnetId
      ? [
          subnetId,
          `/subnetId/${subnetId}`,
        ]
      : null,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: subnetId } = data

    apiMutate(
      () => devopnessApi.subnets.deleteSubnet(subnetId),
      callbackSuccess,
      callbackError
    )
  }

  const add = async (
    networkId: number,
    subnet: SdkModels.SubnetNetworkCreate,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) =>
    apiMutate(
      () => devopnessApi.networks.subnets.addNetworkSubnet(networkId, subnet),
      callbackSuccess,
      callbackError
    )

  return {
    data: data?.data,
    isLoading: !error && !data,
    remove,
    add,
    isSubmitting: isMutating,
    isError: !!error,
    isValidating,
    error,
  }
}

export { useSubnet }
