import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

type Modify = {
  update: (
    pipelineId: number,
    pipelineData: SdkModels.Pipeline,
    callback: (response: ApiResponse<void>) => any
  ) => any
  addStep: (
    pipelineId: number,
    pipelineStepCreate: SdkModels.PipelineStepCreate,
    callback: (response: ApiResponse<SdkModels.PipelineStep>) => any
  ) => any
}

const fetcher = async (key: string, pipelineId: number) => {
  const response = await devopnessApi.pipelines.getPipeline(pipelineId)
  return response
}

const usePipeline = (
  pipelineId: number | null,
  options: SWRConfiguration = {}
) => {
  const [isUpdating, setIsUpdating] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    pipelineId ? [`pipelines/${pipelineId}/`, pipelineId] : undefined,
    fetcher,
    options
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
        const response = await devopnessApi.pipelines.steps.createPipelineStep(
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
  }
}

export default usePipeline
