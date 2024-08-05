import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (serviceId: number) =>
  devopnessApi.services.getService(serviceId)

function useService(
  serviceId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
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

  const create = async (
    {
      environmentId,
      ...serviceCreate
    }: Parameters<
      typeof devopnessApi.environments.services.addEnvironmentService
    >[1] & {
      environmentId?: number | undefined
    },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.services.addEnvironmentService
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.environments.services.addEnvironmentService(
          environmentId,
          serviceCreate
        ),
      callbackSuccess,
      callbackError
    )
  }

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

  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isValidating,
    isSubmitting: isMutating,
    isRemoving: isMutating,
    isMutating,
    create,
    remove,
    mutate,
  }
}

export default useService
export { useService }
