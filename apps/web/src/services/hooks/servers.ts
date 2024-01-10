import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.servers.listEnvironmentServers(environmentId, page)

export default function useServers(
  environmentId: number | undefined,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.ServerRelation[]>
  >(
    page && environmentId
      ? [
          environmentId,
          page,
          `${environmentId}/servers/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )
  const { apiMutate, isMutating } = useHandleApiMutate()

  const add = async (
    data: SdkModels.ServerEnvironmentCreate,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    if (environmentId)
      apiMutate(
        () =>
          devopnessApi.environments.servers.addEnvironmentServer(
            environmentId,
            data
          ),
        callbackSuccess,
        callbackError
      )
  }

  return {
    servers: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isSubmitting: isMutating,
    add,
  }
}
