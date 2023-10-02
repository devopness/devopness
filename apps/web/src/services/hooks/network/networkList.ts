import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'
import { useHandleApiMutate } from '../handleApiMutate'
import type { OptionProps } from 'src/components/Forms'

const fetcher = async (
  environmentId: number,
  page: number | undefined,
  perPage: number | undefined,
  includeDefaultNetwork: boolean | undefined,
  providerName: string | undefined,
  regionName: string | undefined
) =>
  devopnessApi.environments.networks.listEnvironmentNetworks(
    environmentId,
    page,
    perPage,
    includeDefaultNetwork,
    providerName,
    regionName
  )

function useNetworks(
  environmentId: number | null | undefined,
  page?: number | null,
  perPage?: number | null,
  includeDefaultNetwork?: boolean | null,
  providerName?: string | null,
  regionName?: string | null,
  fetchMode:
    | 'environment'
    | 'provider'
    | 'region'
    | 'provider-region' = 'environment',
  options: SWRConfiguration = {}
) {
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
    ApiResponse<SdkModels.NetworkRelation[]>
  >(
    handleFetchMode()
      ? [
          environmentId,
          page,
          perPage,
          includeDefaultNetwork,
          providerName,
          regionName,
          `/environments/${environmentId}?page=${page}`,
        ]
      : null,
    fetcher,
    options
  )
  const { apiMutate, isMutating } = useHandleApiMutate()

  const networkOptions: OptionProps<SdkModels.NetworkRelation>[] =
    data?.data.map((network) => ({
      value: { ...network },
      label: network.name,
    })) || []

  const add = async (
    environmentId: number,
    network: SdkModels.NetworkEnvironmentCreate,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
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
    data: data,
    isLoading: !error && !data,
    isError: error,
    isSubmitting: isMutating,
    isValidating,
    add,
    networkAsFormOptions: networkOptions,
  }
}

export { useNetworks }
