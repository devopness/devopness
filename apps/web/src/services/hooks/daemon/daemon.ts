import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (daemonId: number) =>
  devopnessApi.daemons.getDaemon(daemonId)

export const useDaemon = (
  daemonId?: number,
  options: SWRConfiguration = {}
) => {
  const [isCreating, setIsCreating] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const { data, error } = useSWR<ApiResponse<SdkModels.Daemon>>(
    daemonId ? [daemonId, `daemons/${daemonId}`] : undefined,
    fetcher,
    options
  )

  const create = async (
    environmentId: number,
    daemonData: SdkModels.DaemonEnvironmentCreate,
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: Error) => void
  ) => {
    setIsCreating(true)

    try {
      const response =
        await devopnessApi.environments.daemons.addEnvironmentDaemon(
          environmentId,
          daemonData
        )

      setIsCreating(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsCreating(false)

      return callbackError && callbackError(err as Error)
    }
  }

  const update = async (
    daemonId: number,
    daemonData: SdkModels.DaemonUpdate,
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: Error) => void
  ) => {
    setIsUpdating(true)

    try {
      const response = await devopnessApi.daemons.updateDaemon(
        daemonId,
        daemonData
      )

      setIsUpdating(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsUpdating(false)

      return callbackError && callbackError(err as Error)
    }
  }

  return {
    error: error,
    isError: !!error,
    isLoading: daemonId && !error && !data,
    daemon: data?.data,
    actionId: data?.actionId,
    isCreating,
    isUpdating,
    create,
    update,
  }
}
