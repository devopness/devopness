import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import path from 'path'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (serverId: number) => {
  const response = await devopnessApi.servers.getServer(serverId)
  return response
}

type apiMutateType = ReturnType<typeof useHandleApiMutate>['apiMutate']
type apiMutateParameters = Parameters<apiMutateType>
type ServerActionsArgs = [
  serverId: number | undefined,
  callbackSuccess?: apiMutateParameters[1],
  callbackError?: apiMutateParameters[2]
]

export type ServerActions = ReturnType<typeof useServer>['serverActions']

export default function useServer(
  serverId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { notifyError, notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const { data, error, isValidating } = useSWR<ApiResponse<SdkModels.Server>>(
    serverId
      ? [
          serverId,
          `server/${serverId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const add = async (
    environmentId: number,
    data: SdkModels.ServerEnvironmentCreate,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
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
  const remove = async (
    data: { resourceId: number; destroyServerDisk?: boolean },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: serverId, destroyServerDisk } = data
    apiMutate(
      () => devopnessApi.servers.deleteServer(serverId, destroyServerDisk),
      callbackSuccess,
      callbackError
    )
  }

  const callbackSuccessDefault = (response: ApiResponse<void>) => {
    navigate(path.join('/actions', String(response.actionId)))
  }
  const callbackErrorDefault = (response: SdkExceptions.ApiError<any>) => {
    notifyError(response.message)
  }

  const serverActions = {
    getServerStatus(...args: ServerActionsArgs) {
      const [
        serverId,
        callbackSuccess,
        callbackError,
      ] = args
      serverId &&
        apiMutate(
          () => devopnessApi.servers.getStatusServer(serverId),
          callbackSuccess || callbackSuccessDefault,
          callbackError || callbackErrorDefault
        )
    },
    restartServer(...args: ServerActionsArgs) {
      const [
        serverId,
        callbackSuccess,
        callbackError,
      ] = args
      serverId &&
        apiMutate(
          () => devopnessApi.servers.restartServer(serverId),
          callbackSuccess || callbackSuccessDefault,
          callbackError || callbackErrorDefault
        )
    },
    stopServer(...args: ServerActionsArgs) {
      const [
        serverId,
        callbackSuccess,
        callbackError,
      ] = args
      serverId &&
        apiMutate(
          () => devopnessApi.servers.stopServer(serverId),
          callbackSuccess || callbackSuccessDefault,
          callbackError || callbackErrorDefault
        )
    },
    startServer(...args: ServerActionsArgs) {
      const [
        serverId,
        callbackSuccess,
        callbackError,
      ] = args
      serverId &&
        apiMutate(
          () => devopnessApi.servers.startServer(serverId),
          callbackSuccess || callbackSuccessDefault,
          callbackError || callbackErrorDefault
        )
    },
  } as const

  const update = async (
    serverId: number,
    data: SdkModels.ServerUpdate,
    callbackSuccess?: apiMutateParameters[1],
    callbackError?: apiMutateParameters[2]
  ) => {
    const callbackSuccessDefault = () => {
      notifySuccess('Operation completed successfully.')
      navigate('../')
    }

    apiMutate(
      () => devopnessApi.servers.updateServer(serverId, data),
      callbackSuccessDefault || callbackSuccess,
      callbackErrorDefault || callbackError
    )
  }

  return {
    server: data,
    add,
    data: data?.data,
    isLoading: !error && !data,
    isSubmitting: isMutating,
    isValidating,
    isError: error,
    error,
    update,
    remove,
    serverActions,
  }
}
