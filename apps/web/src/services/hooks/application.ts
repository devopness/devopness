import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (applicationId: number) =>
  devopnessApi.applications.getApplication(applicationId)

function useApplication(
  applicationId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.Application>
  >(
    applicationId
      ? [
          applicationId,
          `/application/${applicationId}`,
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
    const { resourceId: applicationId } = data
    apiMutate(
      () => devopnessApi.applications.deleteApplication(applicationId),
      callbackSuccess,
      callbackError
    )
  }

  const create = async (
    environmentId: number | undefined,
    application: SdkModels.ApplicationEnvironmentCreate,
    callbackSuccess?: (response: ApiResponse<SdkModels.Application>) => void,
    callbackError?: (error: Error) => void
  ) => {
    environmentId &&
      apiMutate(
        () =>
          devopnessApi.environments.applications.addEnvironmentApplication(
            environmentId,
            application
          ),
        callbackSuccess,
        callbackError
      )
  }

  const update = async (
    data: SdkModels.ApplicationUpdate,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      () => devopnessApi.applications.updateApplication(data.id, data),
      callbackSuccess,
      callbackError
    )
  }

  return {
    application: data,
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving: isMutating,
    isSubmitting: isMutating,
    create,
    isCreating: isMutating,
    update,
    isUpdating: isMutating,
    remove,
    mutate,
  }
}

export default useApplication
