import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (networkRuleId: number) =>
  devopnessApi.networkRules.getNetworkRule(networkRuleId)

function useNetworkRule(
  networkRuleId?: number,
  options: SWRConfiguration = {}
) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { data, error, isValidating, mutate } = useSWR(
    networkRuleId ? [networkRuleId, `/cronjob/${networkRuleId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: networkRuleId } = data
    try {
      setIsRemoving(true)
      const response = await devopnessApi.networkRules.deleteNetworkRule(
        networkRuleId
      )
      setIsRemoving(false)
      mutate()
      return callbackSuccess(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<any>
      setIsRemoving(false)
      callbackError && callbackError(error)
    }
  }

  return {
    data: data?.data as SdkModels.NetworkRule,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving,
    remove,
  }
}

export default useNetworkRule
