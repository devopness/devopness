import { useState } from 'react'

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

  const { data, error, isValidating, mutate } = useSWR(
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

  return {
    data: data?.data as SdkModels.NetworkRule,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving: isMutating,
    remove,
  }
}

export default useNetworkRule
