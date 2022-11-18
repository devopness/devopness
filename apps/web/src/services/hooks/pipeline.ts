import { useState, useCallback } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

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
  const deleteStep = useCallback(
    async (
      pipelineId: number,
      stepId: number,
      callbackSuccess: () => void,
      callbackError: (error: Error) => void
    ) => {
      handleApiMutate(
        () =>
          devopnessApi.pipelines.steps.unlinkStepFromPipeline(
            pipelineId,
            stepId
          ),
        callbackSuccess,
        callbackError
      )
    },
    []
  )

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
  }

  return {
    pipeline: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isUpdating,
    mutate,
    modify,
    updateStep,
    deleteStep,
  }
}

export default usePipeline
