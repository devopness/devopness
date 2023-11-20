import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'
import { useNotifications } from 'src/hooks/notification'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (variableId: number) =>
  await devopnessApi.variables.getVariable(variableId)

export default function useVariable(
  variableId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.Variable>
  >(
    variableId
      ? [
          variableId,
          `/variables/${variableId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const callbackErrorDefault = (response: SdkExceptions.ApiError<void>) => {
    notifyError(response.message)
  }

  const remove = async (
    data: { resourceId: number | undefined },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<void>) => void
  ) => {
    const { resourceId: variableId } = data
    variableId &&
      apiMutate(
        () => devopnessApi.variables.deleteVariable(variableId),
        callbackSuccess,
        callbackError || callbackErrorDefault
      )
  }

  const update = async (
    data: {
      variableId: number | undefined
      variableUpdate: SdkModels.VariableUpdate
    },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<void>) => void
  ) => {
    const { variableId, variableUpdate } = data

    variableId &&
      apiMutate(
        () => devopnessApi.variables.updateVariable(variableId, variableUpdate),
        callbackSuccess,
        callbackError || callbackErrorDefault
      )
  }

  interface createVariableProps extends SdkModels.VariableApplicationCreate {
    resourceId: number | undefined
    resourceType: 'applications' | 'services' | 'application' | 'service'
  }

  const create = async (
    data: createVariableProps,
    callbackSuccess: (response: ApiResponse<SdkModels.Variable>) => void,
    callbackError?: (response: SdkExceptions.ApiError<void>) => void
  ) => {
    const { resourceId, resourceType } = data
    if (!isDefined(resourceId)) return

    const getFetcher = {
      applications: () =>
        devopnessApi.applications.addApplicationVariable(resourceId, data),
      services: () =>
        devopnessApi.services.variables.addServiceVariable(resourceId, data),
      application: () =>
        devopnessApi.applications.addApplicationVariable(resourceId, data),
      service: () =>
        devopnessApi.services.variables.addServiceVariable(resourceId, data),
    }

    apiMutate(
      getFetcher[resourceType],
      callbackSuccess,
      callbackError || callbackErrorDefault
    )
  }

  return {
    variable: data,
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
    remove,
    isRemoving: isMutating,
    isSubmitting: isMutating,
    create,
    isCreating: isMutating,
    update,
    isUpdating: isMutating,
  }
}
