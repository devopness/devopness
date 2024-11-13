import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { isDefined } from 'src/utils/type-guards'

type PipelineActions = {
  addPipelineAction: ReturnType<typeof usePipeline>['addPipelineAction']
}

const fetcher = (pipelineId: number) =>
  devopnessApi.pipelines.getPipeline(pipelineId)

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

  const addPipelineAction = (
    pipelineId:
      | Parameters<typeof devopnessApi.pipelines.actions.addPipelineAction>[0]
      | undefined,
    actionPipelineCreate: Parameters<
      typeof devopnessApi.pipelines.actions.addPipelineAction
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.pipelines.actions.addPipelineAction>
      >
    ) => any,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(pipelineId)) return

    apiMutate(
      () =>
        devopnessApi.pipelines.actions.addPipelineAction(
          pipelineId,
          actionPipelineCreate
        ),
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
    isUpdating: isMutating,
    isSubmitting: isMutating,
    mutate,
    update,
    remove,
    isRemoving: isMutating,
    addPipelineAction,
    isAddingPipelineAction: isMutating,
  }
}

export type { PipelineActions }
export { usePipeline }
export default usePipeline
