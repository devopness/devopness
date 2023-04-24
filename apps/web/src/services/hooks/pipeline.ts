import { useState, useCallback } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

type DeleteStepParams = {
  resourceId: number
  subResourceId: number
}

type Modify = {
  update: (
    pipelineId: number,
    pipelineData: SdkModels.Pipeline,
    callback: (response: ApiResponse<void>) => void
  ) => any
  addStep: (
    pipelineId: number,
    pipelineStepCreate: SdkModels.StepPipelineCreate,
    callback: (response: ApiResponse<SdkModels.StepPipelineCreate>) => any
  ) => any
  deleteStep: (
    deleteParams: DeleteStepParams,
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => any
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
  const [isUpdating, setIsUpdating] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR(
    pipelineId ? [`pipelines/${pipelineId}/`, pipelineId] : null,
    fetcher,
    options
  )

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
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: pipelineId } = data
      setIsRemoving(true)
      const response = await devopnessApi.pipelines.deletePipeline(pipelineId)
      setIsRemoving(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<any>
      setIsRemoving(false)
      errorCallback && errorCallback(error)
    }
  }

  const modify: Modify = {
    update: async (pipelineId, pipeline, callback) => {
      try {
        setIsUpdating(true)
        const response = await devopnessApi.pipelines.updatePipeline(
          pipelineId,
          pipeline
        )
        setIsUpdating(false)
        return callback(response)
      } catch (error) {
        setIsUpdating(false)
        throw error
      }
    },
    addStep: async (pipelineId, pipelineStep, callback) => {
      try {
        setIsUpdating(true)
        const response = await devopnessApi.pipelines.steps.addPipelineStep(
          pipelineId,
          pipelineStep
        )
        setIsUpdating(false)
        return callback(response)
      } catch (error) {
        setIsUpdating(false)
        throw error
      }
    },
    deleteStep: async (
      { resourceId: pipelineId, subResourceId: stepId },
      callback: (response: ApiResponse<void>) => void,
      errorCallback?: (response: SdkExceptions.ApiError<any>) => void
    ) => {
      try {
        setIsUpdating(true)
        const response =
          await devopnessApi.pipelines.steps.unlinkStepFromPipeline(
            pipelineId,
            stepId
          )
        setIsUpdating(false)
        mutate()
        return callback(response)
      } catch (err: any) {
        const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

        notifyError(error.message)
        setIsUpdating(false)

        errorCallback && errorCallback(error)
      }
    },
  }

  return {
    data: data?.data as SdkModels.Pipeline,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isUpdating,
    mutate,
    modify,
    updateStep,
    remove,
    isRemoving,
    deleteStep: modify.deleteStep,
  }
}

export default usePipeline
