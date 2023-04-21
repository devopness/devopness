import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import {
  PIPELINE_RESOURCE_TYPES,
  PipelineResourceTypes,
} from 'src/constants/pipelinesResourceTypes'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  resourceType: string,
  resourceId: number,
  page: number | undefined,
  perPage: number = 50,
  _key: string
) => {
  const response =
    await devopnessApi.resourceLinks.listResourceLinksByResourceType(
      resourceId,
      resourceType,
      page,
      perPage
    )

  return response
}

interface UseResourceLinksDataProps {
  resourceType: keyof PipelineResourceTypes
  resourceId: number | null
  page: number | null
}

const useResourceLinks = (
  { resourceType, resourceId, page }: UseResourceLinksDataProps,
  options: SWRConfiguration = {}
) => {
  const resourceKey = PIPELINE_RESOURCE_TYPES[resourceType]
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.ResourceLinkRelation[]>
  >(
    resourceKey && resourceId && page
      ? [
          resourceKey,
          resourceId,
          page,
          `${resourceKey}/${resourceId}/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    pageCount: data?.pageCount,
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export default useResourceLinks
