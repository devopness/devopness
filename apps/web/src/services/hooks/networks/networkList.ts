import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  environmentId,
  page,
  perPage,
  includeDefaultNetwork,
  providerName,
  regionName,
]: [
  number,
  number?,
  number?,
  boolean?,
  string?,
  string?,
]) =>
  devopnessApi.networks.listEnvironmentNetworks(
    environmentId,
    page,
    perPage,
    includeDefaultNetwork,
    providerName,
    regionName
  )

type UseNetworksProps = {
  environmentId: number | undefined
  page?: number
  perPage?: number
  includeDefaultNetwork?: boolean | null
  providerName?: string | null
  regionName?: string | null
  fetchMode?: 'environment' | 'provider' | 'region' | 'provider-region'
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useNetworks({
  environmentId,
  page,
  perPage,
  includeDefaultNetwork,
  providerName,
  regionName,
  fetchMode = 'environment',
  options = {},
}: UseNetworksProps) {
  const handleFetchMode = () => {
    switch (fetchMode) {
      case 'environment':
        return !!environmentId
      case 'provider':
        return !!providerName
      case 'region':
        return !!regionName
      case 'provider-region':
        return !!providerName && !!regionName
    }
  }

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchMode()
      ? [
          environmentId,
          page,
          perPage,
          includeDefaultNetwork,
          providerName,
          regionName,
          `/environments/${environmentId}/networks?page=${page}`,
        ]
      : null,
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useNetworks }
