import type { SdkExceptions } from '@devopness/sdk-js'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { usePipeline } from 'src/services/hooks/pipeline'
import { isDefined } from 'src/utils/type-guards'

function usePipelineStep(props?: {
  stepId: number | null | undefined
  pipelineId: Parameters<typeof usePipeline>[0]
  options?: Parameters<typeof usePipeline>[1]
}) {
  const { pipelineId, stepId, options } = {
    options: {},
    ...props,
  }
  const { apiMutate, isMutating } = useHandleApiMutate()
  const shouldFetch = isDefined(pipelineId) && isDefined(stepId)
  const { data, error, isValidating } = usePipeline(pipelineId, options)

  const pipelineStep = data?.steps.find(({ id }) => id === stepId)

  const create = async (
    {
      pipelineId,
      ...data
    }: Parameters<typeof devopnessApi.pipelines.steps.addPipelineStep>[1] & {
      pipelineId?: number
    },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.pipelines.steps.addPipelineStep>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.pipelines.steps.addPipelineStep(pipelineId!, data),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    {
      pipelineId,
      ...data
    }: Partial<
      Omit<
        Parameters<typeof devopnessApi.pipelines.steps.updatePipelineStep>[2],
        'id'
      >
    > &
      Partial<
        Pick<
          Parameters<typeof devopnessApi.pipelines.steps.updatePipelineStep>[2],
          'id'
        >
      > & {
        pipelineId?: number
      },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.pipelines.steps.updatePipelineStep>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.steps.updatePipelineStep(
          pipelineId!,
          data.id!,
          data as Required<typeof data>
        ),
      callbackSuccess,
      callbackError
    )
  }

  const remove = async (
    data: { resourceId?: number },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.pipelines.steps.unlinkStepFromPipeline>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.steps.unlinkStepFromPipeline(
          pipelineId!,
          data.resourceId!
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: pipelineStep,
    isLoading: shouldFetch && !error && !pipelineStep,
    isValidating,
    isSubmitting: isMutating,
    isError: !!error,
    error,
    create,
    update,
    remove,
  }
}

export { usePipelineStep }
