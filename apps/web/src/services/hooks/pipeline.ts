import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  pipelineId,
]: [
  number,
  string,
]) => devopnessApi.pipelines.getPipeline(pipelineId)

const usePipeline = (
  pipelineId?: number | null,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    pipelineId
      ? [
          pipelineId,
          `/pipelines/${pipelineId}/`,
        ]
      : null,
    fetcher,
    options
  )

  const create = async (
    {
      resourceType,
      resourceId,
      ...data
    }: Parameters<typeof devopnessApi.pipelines.addPipeline>[2] & {
      resourceType?: string
      resourceId?: number
    },
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.pipelines.addPipeline>>
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.addPipeline(resourceId!, resourceType!, data),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    data: Omit<
      Parameters<typeof devopnessApi.pipelines.updatePipeline>[1],
      'id'
    > &
      Partial<
        Pick<Parameters<typeof devopnessApi.pipelines.updatePipeline>[1], 'id'>
      >,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.pipelines.updatePipeline>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.updatePipeline(data.id!, {
          ...data,
          id: data.id!,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: pipelineId } = data
    apiMutate(
      () => devopnessApi.pipelines.deletePipeline(pipelineId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: !!error,
    error,
    isSubmitting: isMutating,
    mutate,
    create,
    update,
    remove,
  }
}

export { usePipeline }
export default usePipeline
