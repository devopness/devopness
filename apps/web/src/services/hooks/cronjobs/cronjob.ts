import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  cronJobId,
]: [
  number,
  string?,
]) => devopnessApi.cronjobs.getCronJob(cronJobId)

function useCronJob(cronJobId?: number, options: SWRConfiguration = {}) {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    cronJobId
      ? [
          cronJobId,
          `/cronjob/${cronJobId}`,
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
    const { resourceId: cronJobId } = data
    apiMutate(
      () => devopnessApi.cronjobs.deleteCronJob(cronJobId),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    data: SdkModels.CronJobUpdate,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      () => devopnessApi.cronjobs.updateCronJob(data.id, data),
      callbackSuccess,
      callbackError
    )
  }

  const create = async (
    environmentId: number | undefined,
    daemonData: SdkModels.CronJobEnvironmentCreate,
    callbackSuccess: (response: ApiResponse<SdkModels.CronJob>) => void,
    callbackError?: (error: Error) => void
  ) => {
    environmentId &&
      apiMutate(
        () =>
          devopnessApi.cronjobs.addEnvironmentCronJob(
            environmentId,
            daemonData
          ),
        callbackSuccess,
        callbackError
      )
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    update,
    isUpdating: isMutating,
    create,
    isCreating: isMutating,
    isError: !!error,
    error,
    isValidating,
    isRemoving: isMutating,
    isSubmitting: isMutating,
    remove,
    mutate,
  }
}

export { useCronJob }
