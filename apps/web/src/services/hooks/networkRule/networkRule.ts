import { useState } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (networkRuleId: number) =>
  devopnessApi.networkRules.getNetworkRule(networkRuleId)

export const useNetworkRule = (
  networkRuleId: number,
  options: SWRConfiguration = {}
) => {
  const [
    isRemoving,
    setIsRemoving,
  ] = useState(false)
  const { notifyError } = useNotifications()
  const { data, error } = useSWR<ApiResponse<SdkModels.NetworkRule>>(
    networkRuleId
      ? [
          networkRuleId,
          `network-rules/${networkRuleId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    networkRuleId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.networkRules.deleteNetworkRule(
        networkRuleId
      )

      setIsRemoving(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsRemoving(false)

      errorCallback && errorCallback(error)
    }
  }

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    networkRule: data?.data,
    isRemoving,
    remove,
  }
}
