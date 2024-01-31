import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (serverId: number) =>
  devopnessApi.servers.getServer(serverId)

type apiMutateType = ReturnType<typeof useHandleApiMutate>['apiMutate']
type apiMutateParameters = Parameters<apiMutateType>

export default function useServer(
  serverId?: number,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { notifyError, notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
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

  const callbackErrorDefault = (response: SdkExceptions.ApiError<any>) => {
    notifyError(response.message)
  }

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
  }
}
