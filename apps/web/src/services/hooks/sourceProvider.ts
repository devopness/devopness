import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { ApiResponse } from '@devopness/sdk-js'

const fetcher = async (sourceProviderId: number) => {
  return devopnessApi.sourceProviders.getSourceProvider(sourceProviderId)
}

const useSourceProvider = (
  sourceProviderId?: number,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating, mutate } = useSWR(
    sourceProviderId
      ? [sourceProviderId, `/source-provider/${sourceProviderId}`]
      : undefined,
    fetcher,
    options
  )

  const modify = {
    delete: async (
      sourceProviderId?: number,
      callback?: (response: ApiResponse<void>) => void
    ) => {
      if (!sourceProviderId) return
      try {
        const response =
          await devopnessApi.sourceProviders.deleteSourceProvider(
            sourceProviderId
          )
        mutate()
        return callback && callback(response)
      } catch (error) {
        throw error
      }
    },
  }

  return {
    sourceProvider: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    modify,
  }
}

export default useSourceProvider
