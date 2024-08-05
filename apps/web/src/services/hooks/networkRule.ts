import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'

const fetcher = async (networkRuleId: number) =>
  devopnessApi.networkRules.getNetworkRule(networkRuleId)

function useNetworkRule(
  networkRuleId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { notifyError, notifySuccess } = useNotifications()
  const { navigate } = useLocation()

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

  const callbackSuccessDefault = (response: ApiResponse<void>) => {
    mutate()
    notifySuccess('Operation completed successfully')
    navigate('../')
  }
  const callbackErrorDefault = (response: SdkExceptions.ApiError<any>) => {
    notifyError(response.message)
  }

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: networkRuleId } = data
    apiMutate(
      () => devopnessApi.networkRules.deleteNetworkRule(networkRuleId),
      callbackSuccess || callbackSuccessDefault,
      callbackError || callbackErrorDefault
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
      callbackSuccess || callbackSuccessDefault,
      callbackError || callbackErrorDefault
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
      callbackSuccess || callbackSuccessDefault,
      callbackError || callbackErrorDefault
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
