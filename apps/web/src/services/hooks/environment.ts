import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'

type ApiGetEnvironmentResponse = ApiResponse<SdkModels.Environment>

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: number,
  options: SWRConfiguration = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const useSWRKey = environmentId
    ? [
        environmentId,
        `environment/${environmentId}`,
      ]
    : undefined
  const { data, error, isValidating, mutate } =
    useSWR<ApiGetEnvironmentResponse>(useSWRKey, fetcher, options)

  const update = async (
    data: SdkModels.EnvironmentUpdate,
    callbackSuccess: (response: ApiGetEnvironmentResponse) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      () => devopnessApi.environments.updateEnvironment(data.id, data),
      callbackSuccess,
      callbackError
    )
  }

  const unarchive = async (
    environmentId: number | undefined,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    if (!environmentId) return
    apiMutate(
      () => devopnessApi.environments.unarchiveEnvironment(environmentId),
      callbackSuccess,
      callbackError
    )
  }

  const archive = async (
    environmentId: number | undefined,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    if (!environmentId) return
    apiMutate(
      () => devopnessApi.environments.archiveEnvironment(environmentId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    isValidating,
    isUpdating: isMutating,
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    isSubmitting: isMutating,
    update,
    mutate,
    unarchive,
    isUnarchiving: isMutating,
    archive,
    isArchiving: isMutating,
  }
}

export default useEnvironment
