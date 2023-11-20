import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import path from 'path'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (serviceId: number) =>
  devopnessApi.services.getService(serviceId)

type apiMutateType = ReturnType<typeof useHandleApiMutate>['apiMutate']
type apiMutateParameters = Parameters<apiMutateType>
type ServiceActionProps = {
  serviceId: number | undefined
  environmentId: number | undefined
  callbackSuccess?: apiMutateParameters[1]
  callbackError?: apiMutateParameters[2]
}

export type ServiceActions = ReturnType<typeof useService>['serviceActions']

export default function useService(
  serviceId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    serviceId
      ? [
          serviceId,
          `/service/${serviceId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: serviceId } = data
    apiMutate(
      () => devopnessApi.services.deleteService(serviceId),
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

  const serviceActions = {
    updateStatus({
      serviceId,
      environmentId,
      callbackSuccess,
      callbackError,
    }: ServiceActionProps) {
      serviceId &&
        environmentId &&
        apiMutate(
          () =>
            devopnessApi.services.updateStatusService(serviceId, {
              environment_id: environmentId,
            }),
          callbackSuccess || callbackSuccessDefault,
          callbackError || callbackErrorDefault
        )
    },
    reload({
      serviceId,
      environmentId,
      callbackSuccess,
      callbackError,
    }: ServiceActionProps) {
      serviceId &&
        environmentId &&
        apiMutate(
          () =>
            devopnessApi.services.reloadService(serviceId, {
              environment_id: environmentId,
            }),
          callbackSuccess || callbackSuccessDefault,
          callbackError || callbackErrorDefault
        )
    },
    restart({
      serviceId,
      environmentId,
      callbackSuccess,
      callbackError,
    }: ServiceActionProps) {
      serviceId &&
        environmentId &&
        apiMutate(
          () =>
            devopnessApi.services.restartService(serviceId, {
              environment_id: environmentId,
            }),
          callbackSuccess || callbackSuccessDefault,
          callbackError || callbackErrorDefault
        )
    },
  } as const

  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isSubmitting: isMutating,
    isRemoving: isMutating,
    remove,
    mutate,
    serviceActions,
  }
}
