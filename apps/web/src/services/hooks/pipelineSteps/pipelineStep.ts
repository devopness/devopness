import type { SdkExceptions } from '@devopness/sdk-js'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { usePipeline } from 'src/services/hooks/pipeline'
import { isDefined } from 'src/utils/type-guards'

function usePipelineStep({
  pipelineId,
  stepId,
  options = {},
}: {
  stepId: number | null | undefined
  pipelineId: Parameters<typeof usePipeline>[0]
  options?: Parameters<typeof usePipeline>[1]
}) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const shouldFetch = isDefined(pipelineId) && isDefined(stepId)
  const { data, error, isValidating } = usePipeline(pipelineId, options)

  const pipelineStep = data?.steps.find(({ id }) => id === stepId)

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
    remove,
  }
}

export { usePipelineStep }
