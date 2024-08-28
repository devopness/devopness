import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (networkRuleId: number) =>
  devopnessApi.networkRules.getNetworkRule(networkRuleId)

function useNetworkRule(
  networkRuleId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    networkRuleId
      ? [
          networkRuleId,
          `/cronjob/${networkRuleId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: networkRuleId } = data
    apiMutate(
      () => devopnessApi.networkRules.deleteNetworkRule(networkRuleId),
      callbackSuccess,
      callbackError
    )
  }
  const add = async (
    environmentId: number,
    data: SdkModels.NetworkRuleEnvironmentCreate,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.networkRules.addEnvironmentNetworkRule
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.environments.networkRules.addEnvironmentNetworkRule(
          environmentId,
          data
        ),
      callbackSuccess,
      callbackError
    )
  }
  const update = async (
    networkRuleId: number,
    data: SdkModels.NetworkRuleUpdate,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    apiMutate(
      () => devopnessApi.networkRules.updateNetworkRule(networkRuleId, data),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data as SdkModels.NetworkRule,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isValidating,
    isRemoving: isMutating,
    isSubmitting: isMutating,
    remove,
    add,
    update,
  }
}

export default useNetworkRule
