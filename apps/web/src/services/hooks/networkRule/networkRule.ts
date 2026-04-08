import { useState } from 'react'
import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  networkRuleId,
]: [
  number,
  string?,
]) => devopnessApi.networkRules.getNetworkRule(networkRuleId)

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
    errorCallback?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    try {
      setIsRemoving(true)
      const response =
        await devopnessApi.networkRules.deleteNetworkRule(networkRuleId)

      setIsRemoving(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      const error = err as SdkExceptions.ApiError<unknown>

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
