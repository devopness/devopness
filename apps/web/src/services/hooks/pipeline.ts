import { useCallback } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@reach/router'
import path from 'path'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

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

export type PipelineActions = {
  addPipelineAction: ReturnType<typeof usePipeline>['addPipelineAction']
}

interface UpdateStepProps extends SdkModels.StepPipelineUpdate {
  pipelineId: number
}

const fetcher = async (key: string, pipelineId: number) => {
  const response = await devopnessApi.pipelines.getPipeline(pipelineId)
  return response
}

const usePipeline = (
  pipelineId?: number | null,
  options: SWRConfiguration = {}
) => {
  const { notifyError } = useNotifications()
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR(
    pipelineId
      ? [
          `pipelines/${pipelineId}/`,
          pipelineId,
        ]
      : null,
    fetcher,
    options
  )
  const navigate = useNavigate()

  const updateStep = useCallback(
    async (
      { pipelineId, ...data }: UpdateStepProps,
      callbackSuccess: () => void,
      callbackError: (error: Error) => void
    ) => {
      handleApiMutate(
        () =>
          devopnessApi.pipelines.steps.updatePipelineStep(
            pipelineId,
            data.id,
            data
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
    callbackSuccess?: (response: ApiResponse<SdkModels.Action>) => any,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const callbackSuccessDefault = (response: ApiResponse<SdkModels.Action>) =>
      navigate(path.join('/actions', String(response.actionId)))
    const callbackErrorDefault = (error: SdkExceptions.ApiError<any>) => {
      notifyError(error.message)
    }

    pipelineId &&
      apiMutate(
        () =>
          devopnessApi.pipelines.actions.addPipelineAction(
            pipelineId,
            actionPipelineCreate
          ),
        callbackSuccess || callbackSuccessDefault,
        callbackError || callbackErrorDefault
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
        const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>
        notifyError(error.message)
        errorCallback && errorCallback(error)
      }
    },
  }

  return {
    data: data?.data as SdkModels.Pipeline,
    isLoading: !error && !data,
    isValidating,
    isError: error,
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

export default usePipeline
