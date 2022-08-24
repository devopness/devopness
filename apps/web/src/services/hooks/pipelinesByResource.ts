import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'
import {
  PIPELINE_RESOURCE_TYPES,
  PipelineResourceTypes,
} from 'src/constants/pipelinesResourceTypes'
import { useCallback } from 'react'
import { ApiResponse } from '@devopness/sdk-js'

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
  resourceId: number,
  page: number | null,
  options: SWRConfiguration = {}
) => {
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
    async (
      resourceId: number,
      callbackSuccess: any,
      callbackError: any
    ): any => {
      handleApiMutate(
        () => devopnessApi.pipelines.deletePipeline(resourceId),
        callbackSuccess,
        callbackError
      )
    },
    [mutate]
  )

  return {
    data: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    remove,
    mutate,
  }
}

export default usePipelinesByResource
