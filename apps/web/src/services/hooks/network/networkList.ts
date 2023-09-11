import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'
import { useHandleApiMutate } from '../handleApiMutate'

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
  const { apiMutate, isMutating } = useHandleApiMutate()

  const add = async (
    environmentId: number,
    network: SdkModels.NetworkEnvironmentCreate,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.environments.networks.addEnvironmentNetwork(
          environmentId,
          network
        ),
      callbackSuccess,
      callbackError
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

export { useNetworks }
