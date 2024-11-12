import { useCallback } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { isDefined } from 'src/utils/type-guards'

interface AddStepDataProps extends SdkModels.StepPipelineCreate {
  pipelineId: number
}

type DeleteStepParams = {
  resourceId: number
  subResourceId: number
}

type Modify = {
  update: (
    pipeline: SdkModels.PipelineUpdate,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => any
  addStep: (
    pipelineStepCreate: AddStepDataProps,
    callbackSuccess: (
      response: ApiResponse<SdkModels.StepPipelineCreate>
    ) => void,
    callbackError?: (error: Error) => void
  ) => any
  deleteStep: (
    deleteParams: DeleteStepParams,
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => any
}

type PipelineActions = {
  addPipelineAction: ReturnType<typeof usePipeline>['addPipelineAction']
}

const fetcher = async (key: string, pipelineId: number) => {
  const response = await devopnessApi.pipelines.getPipeline(pipelineId)
  return response
}

const usePipeline = (
  pipelineId?: number | null,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) => {
  const { notifyError } = useNotifications()
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    pipelineId
      ? [
          `/pipelines/${pipelineId}/`,
          pipelineId,
        ]
      : null,
    fetcher,
    options
  )

  const updateStep = useCallback(
    async (
      {
        pipelineId,
        ...data
      }: Partial<Omit<SdkModels.StepPipelineUpdate, 'id'>> & {
        id?: number
        pipelineId?: number
      },
      callbackSuccess: () => void,
      callbackError: (error: Error) => void
    ) => {
      handleApiMutate(
        () =>
          devopnessApi.pipelines.steps.updatePipelineStep(
            pipelineId!,
            data.id!,
            data as Required<typeof data>
          ),
        callbackSuccess,
        callbackError
      )
    },
    []
  )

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

  const modify: Modify = {
    update: async (
      pipeline: SdkModels.PipelineUpdate,
      callbackSuccess: (response: ApiResponse<void>) => void,
      callbackError?: (error: Error) => void
    ) => {
      apiMutate(
        () => devopnessApi.pipelines.updatePipeline(pipeline.id, pipeline),
        callbackSuccess,
        callbackError
      )
    },
    addStep: async (
      { pipelineId, ...pipelineStepCreate }: AddStepDataProps,
      callbackSuccess: (
        response: ApiResponse<SdkModels.StepPipelineCreate>
      ) => void,
      callbackError?: (error: Error) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.pipelines.steps.addPipelineStep(
            pipelineId,
            pipelineStepCreate
          ),
        callbackSuccess,
        callbackError
      )
    },
    deleteStep: async (
      { resourceId: pipelineId, subResourceId: stepId },
      callback: (response: ApiResponse<void>) => void,
      errorCallback?: (response: SdkExceptions.ApiError<any>) => void
    ) => {
      try {
        const response =
          await devopnessApi.pipelines.steps.unlinkStepFromPipeline(
            pipelineId,
            stepId
          )
        mutate()
        return callback(response)
      } catch (err: any) {
        const error = err as SdkExceptions.ApiError<unknown>
        notifyError(error.message)
        errorCallback && errorCallback(error)
      }
    },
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
    modify,
    updateStep,
    remove,
    isRemoving: isMutating,
    deleteStep: modify.deleteStep,
    addPipelineAction,
    isAddingPipelineAction: isMutating,
  }
}

export type { PipelineActions }
export { usePipeline }
export default usePipeline
