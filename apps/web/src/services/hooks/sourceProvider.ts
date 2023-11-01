import { useCallback } from 'react'

import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

const fetcher = async (sourceProviderId: number) =>
  devopnessApi.sourceProviders.getSourceProvider(sourceProviderId)

const useSourceProvider = (
  sourceProviderId?: number,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    sourceProviderId
      ? [
          sourceProviderId,
          `/source-provider/${sourceProviderId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const removeSourceProvider = useCallback(
    async (
      sourceProviderId: number,
      callbackSuccess: () => void,
      callbackError?: (error: Error) => void
    ) => {
      handleApiMutate(
        () =>
          devopnessApi.sourceProviders.deleteSourceProvider(sourceProviderId),
        callbackSuccess,
        callbackError
      )
    },
    []
  )

  return {
    data: data?.data,
    sourceProvider: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    removeSourceProvider,
  }
}

export default useSourceProvider
export { useSourceProvider }
