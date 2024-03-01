import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

const fetcher = async (
  _key: string,
  environmentId: number,
  page?: number,
  perPage?: number,
  includeDefaultNetwork?: boolean,
  providerName?: string,
  regionName?: string
) =>
  devopnessApi.environments.networks.listEnvironmentNetworks(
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
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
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
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchMode()
      ? [
          `/environments/${environmentId}/networks?page=${page}`,
          environmentId,
          page,
          perPage,
          includeDefaultNetwork,
          providerName,
          regionName,
        ]
      : null,
    fetcher,
    options
  )
  const { apiMutate, isMutating } = useHandleApiMutate()

  const add = async (
    environmentId: number,
    network: SdkModels.NetworkEnvironmentCreate,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.networks.addEnvironmentNetwork
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.environments.networks.addEnvironmentNetwork(
          environmentId,
          network
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isSubmitting: isMutating,
    isValidating,
    add,
  }
}

export { useNetworks }
