import { useCallback, useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import {
  PIPELINE_RESOURCE_TYPES,
  PipelineResourceTypes,
} from 'src/constants/pipelinesResourceTypes'
import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

const fetcher = async (
  _key: string,
  resource: string,
  resourceId: number,
  page: number | undefined
) => {
  const response = await devopnessApi.pipelines.resources.listPipelines(
    resource,
    resourceId,
    page
  )

  return response
}

const usePipelinesByResource = (
  resource: keyof PipelineResourceTypes,
  resourceId: number | null,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const [isCreating, setIsCreating] = useState(false)
  const resourceKey = PIPELINE_RESOURCE_TYPES[resource]
  const { data, error, isValidating, mutate } = useSWR(
    resourceKey && resourceId && page
      ? [
          `pipelines/${resourceKey}/?page=${page}`,
          resourceKey,
          resourceId,
          page,
        ]
      : undefined,
    fetcher,
    options
  )

  const remove = useCallback(
    async (resourceId: number, callbackSuccess: any, callbackError: any) => {
      handleApiMutate(
        () => devopnessApi.pipelines.deletePipeline(resourceId),
        callbackSuccess,
        callbackError
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mutate]
  )

  const create = async (
    resource: keyof PipelineResourceTypes,
    resourceId: number,
    pipeline: SdkModels.PipelineCreate,
    callback: (response: ApiResponse<SdkModels.Pipeline>) => any
  ) => {
    try {
      setIsCreating(true)
      const response = await devopnessApi.pipelines.resources.addPipeline(
        PIPELINE_RESOURCE_TYPES[resource],
        resourceId,
        pipeline
      )
      setIsCreating(false)
      return callback(response)
    } catch (error) {
      setIsCreating(false)
      throw error
    }
  }

  return {
    data: data,
    isLoading: !error && !data,
    isValidating,
    isCreating,
    isError: error,
    remove,
    create,
    mutate,
  }
}

export default usePipelinesByResource
