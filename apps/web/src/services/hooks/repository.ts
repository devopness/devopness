import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  _key: string,
  repositoryName: string,
  repositoryOwner: string,
  sourceProviderId: number
) =>
  devopnessApi.sourceProviders.repositories.getSourceProviderRepository(
    repositoryName,
    repositoryOwner,
    sourceProviderId
  )

type UseRepositoryProps = {
  shouldFetch?: boolean
  sourceProviderId: number | undefined
  repositoryName: string | undefined
  repositoryOwner: string | undefined
  options?: SWRConfiguration
}

function useRepository({
  shouldFetch = true,
  sourceProviderId,
  repositoryName,
  repositoryOwner,
  options = {},
}: UseRepositoryProps) {
  const { data, error } = useSWR<Awaited<ReturnType<typeof fetcher>>>(
    () =>
      shouldFetch && sourceProviderId && repositoryName && repositoryOwner
        ? [
            `source_provider/${sourceProviderId}/repository/${repositoryName}/${repositoryOwner}`,
            repositoryName,
            repositoryOwner,
            sourceProviderId,
          ]
        : null,
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: !!error,
    error,
  }
}

export { useRepository, fetcher }
