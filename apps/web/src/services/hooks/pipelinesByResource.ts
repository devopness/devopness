import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'
import {
  PIPELINE_RESOURCE_TYPES,
  PipelineResourceTypes,
} from 'src/constants/pipelinesResourceTypes'

const fetcher = async (
  _key: string,
  resource: string,
  environmentId: number,
  page: number | undefined
) => {
  const response =
    await devopnessApi.pipelines.resources.listPipelines(
      resource,
      environmentId,
      page
    )
  return response
}

const usePipelinesByResource = (
  resource: keyof PipelineResourceTypes,
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const resourceKey = PIPELINE_RESOURCE_TYPES[resource]
  const { data, error, isValidating } = useSWR(
    resourceKey && environmentId && page
      ? [
        `pipelines/${resourceKey}/?page=${page}`,
        resourceKey,
        environmentId,
        page,
      ]
      : undefined,
    fetcher,
    options
  )

  return {
    pipelines: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export default usePipelinesByResource
