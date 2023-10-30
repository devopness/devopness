import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (sourceProviderId: number) =>
  devopnessApi.sourceProviders.repositories.listSourceProviderRepositories(
    sourceProviderId
  )

function useRepositoriesBySourceProvider(
  sourceProviderId: number | undefined,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    sourceProviderId
      ? [
          sourceProviderId,
          `/source_providers/${sourceProviderId}/repositories`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    ...data,
    pageCount: data?.pageCount ?? 0,
    data: data?.data ?? [],
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export { useRepositoriesBySourceProvider }
