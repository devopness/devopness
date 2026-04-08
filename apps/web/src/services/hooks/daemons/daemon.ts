import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = ([
  daemonId,
]: [
  number,
  string,
]) => devopnessApi.daemons.getDaemon(daemonId)

export const useDaemon = (
  daemonId?: number,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error } = useSWR<Awaited<ReturnType<typeof fetcher>>>(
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
    daemonData: SdkModels.DaemonEnvironmentCreate & {
      environmentId?: number
    },
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    const { environmentId, ...daemonCreateData } = daemonData
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.daemons.addEnvironmentDaemon(
          environmentId,
          daemonCreateData
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    daemonData: Omit<SdkModels.DaemonUpdate, 'id' | 'application_id'> & {
      id?: SdkModels.DaemonUpdate['id']
      application_id?: SdkModels.DaemonUpdate['application_id'] | null
    },
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    const { id: daemonId, application_id, ...daemonUpdateData } = daemonData
    if (!isDefined(daemonId)) return

    apiMutate(
      () =>
        devopnessApi.daemons.updateDaemon(daemonId, {
          id: daemonId,
          /**
           * TODO: remove 'application_id' type override after SDK/API is updated
           *
           * @see {SdkModels.VirtualHostUpdate['application_id']}
           */
          application_id: application_id as number,
          ...daemonUpdateData,
        }),
      callbackSuccess,
      callbackError
    )
  }

  return {
    error: error,
    isError: !!error,
    isLoading: daemonId && !error && !data,
    daemon: data?.data,
    data: data?.data,
    isCreating: isMutating,
    isUpdating: isMutating,
    isMutating,
    create,
    update,
  }
}
