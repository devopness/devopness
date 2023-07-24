import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { resourceTypeMapper } from 'src/constants/resourceTypes'
import type { ResourceTypesInApp } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { isDefined } from 'src/utils/type-guards'

type ResourceType = ResourceTypesInApp | Omit<string, ResourceTypesInApp>

export interface UseResourceLinksByLinkTypeDataProps {
  resourceType: ResourceType | undefined
  resourceId: number | undefined
  linkType: 'child' | 'parent' | null
  page: number | null
}

type ValidApiResourceType = keyof typeof resourceTypeMapper

function isResourceType(
  resourceType: ResourceType
): resourceType is ValidApiResourceType {
  const validResourceTypes = Object.keys(resourceTypeMapper)
  return validResourceTypes.includes(resourceType as string)
}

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

const useResourceLinksByLinkType = (
  {
    resourceType,
    resourceId,
    linkType,
    page,
  }: UseResourceLinksByLinkTypeDataProps,
  options: SWRConfiguration = {}
) => {
  const pageSize = 50
  const resourceKey =
    isDefined(resourceType) &&
    isResourceType(resourceType) &&
    resourceTypeMapper[resourceType]
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.ResourceLinkRelation[]>
  >(
    resourceKey && resourceId && linkType && page
      ? [
          resourceKey,
          resourceId,
          linkType,
          page,
          pageSize,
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
