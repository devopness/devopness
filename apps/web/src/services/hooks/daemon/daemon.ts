import type { ApiResponse, SdkModels, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (daemonId: number) =>
  devopnessApi.daemons.getDaemon(daemonId)

export const useDaemon = (
  daemonId?: number,
  options: SWRConfiguration = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error } = useSWR<ApiResponse<SdkModels.Daemon>>(
    daemonId
      ? [
          daemonId,
          `daemons/${daemonId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const create = async (
    environmentId: number,
    daemonData: SdkModels.DaemonEnvironmentCreate,
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.environments.daemons.addEnvironmentDaemon(
          environmentId,
          daemonData
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    daemonId: number,
    daemonData: SdkModels.DaemonUpdate,
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    apiMutate(
      () => devopnessApi.daemons.updateDaemon(daemonId, daemonData),
      callbackSuccess,
      callbackError
    )
  }

  return {
    error: error,
    isError: !!error,
    isLoading: daemonId && !error && !data,
    daemon: data?.data,
    actionId: data?.actionId,
    isCreating: isMutating,
    isUpdating: isMutating,
    create,
    update,
  }
}
