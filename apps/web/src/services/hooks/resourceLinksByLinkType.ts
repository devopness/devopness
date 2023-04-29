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
  linkType: 'child' | 'parent',
  page: number | undefined,
  perPage: number = 50,
  _key: string
) => {
  const response =
    await devopnessApi.resourceLinks.listResourceLinksByResourceTypeAndLinkType(
      linkType,
      resourceId,
      resourceType,
      page,
      perPage
    )

  return response
}
interface UseResourceLinksByLinkTypeDataProps {
  resourceType: keyof PipelineResourceTypes | null
  resourceId: number | null
  linkType: 'child' | 'parent' | null
  page: number | null
}

const useResourceLinksByLinkType = (
  {
    resourceType,
    resourceId,
    linkType,
    page,
  }: UseResourceLinksByLinkTypeDataProps,
  options: SWRConfiguration = {}
) => {
  const resourceKey = resourceType && PIPELINE_RESOURCE_TYPES[resourceType]
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.ResourceLinkRelation[]>
  >(
    resourceKey && resourceId && linkType && page
      ? [
          resourceKey,
          resourceId,
          linkType,
          page,
          `${resourceKey}/${resourceId}/${linkType}?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    pageCount: data?.pageCount,
    data: data?.data || [],
    isLoading: !error && !data && isValidating,
    isValidating,
    isError: error,
  }
}

export default useResourceLinksByLinkType
