import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'
import { useHandleApiMutate } from '../handleApiMutate'
import { useVariables } from './variableList'
import { useNotifications } from 'src/hooks/notification'

const fetcher = async (variableId: number) =>
  await devopnessApi.variables.getVariable(variableId)

function useVariable(variableId?: number, options: SWRConfiguration = {}) {
  const { add, isSubmitting } = useVariables(undefined)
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
    variableUpdate: SdkModels.VariableUpdate,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<void>) => void
  ) => {
    variableId &&
      apiMutate(
        () => devopnessApi.variables.updateVariable(variableId, variableUpdate),
        callbackSuccess,
        callbackError || callbackErrorDefault
      )
  }

  return {
    variable: data,
    data: data?.data,
    isValidating,
    isError: error,
    mutate,
    remove,
    add,
    update,
    isRemoving: isMutating,
    isSubmitting: isSubmitting || isMutating,
    isLoading: Boolean(variableId) && !error && !data,
    isUpdating: isMutating,
  }
}

export { useVariable }
