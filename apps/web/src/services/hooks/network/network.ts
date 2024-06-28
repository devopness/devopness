import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'
import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = async (networkId: number) =>
  devopnessApi.networks.getNetwork(networkId)

function useNetwork(
  networkId: number | null | undefined,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    networkId
      ? [
          networkId,
          `/networks/${networkId}`,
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
    const { resourceId: networkId } = data

    apiMutate(() => devopnessApi.networks.deleteNetwork(networkId))
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isSubmitting: isMutating,
    remove,
    isError: !!error,
    error,
    isValidating,
  }
}

export { useNetwork }
