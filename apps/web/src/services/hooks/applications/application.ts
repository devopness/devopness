import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

const fetcher = async (applicationId: number) =>
  devopnessApi.applications.getApplication(applicationId)

function useApplication(
  applicationId?: number,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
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
    {
      environmentId,
      ...application
    }: { environmentId?: number } & Parameters<
      typeof devopnessApi.environments.applications.addEnvironmentApplication
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.applications.addEnvironmentApplication
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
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
    data: Parameters<typeof devopnessApi.applications.updateApplication>[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.applications.updateApplication>
      >
    ) => void,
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
    isError: !!error,
    error,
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
export { useApplication }
