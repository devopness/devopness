import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (networkRulesId: number) =>
  devopnessApi.networkRules.getNetworkRule(networkRulesId)

export const useNetworkRules = (
  networkRulesId: number,
  options: SWRConfiguration = {}
) => {
  const [isRemoving, setIsRemoving] = useState(false)

  const { data, error } = useSWR<ApiResponse<SdkModels.NetworkRule>>(
    networkRulesId
      ? [networkRulesId, `network-rules/${networkRulesId}`]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    networkRulesId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: Error) => void
  ) => {
    setIsRemoving(true)

    try {
      const response = await devopnessApi.networkRules.deleteNetworkRule(
        networkRulesId
      )

      setIsRemoving(true)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsRemoving(true)

      return callbackError(err as Error)
    }
  }

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    networkRules: data?.data,
    isRemoving,
    remove,
  }
}
