import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { isResourceTypePlural } from 'src/utils/resourceType'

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
  resourceType: ResourceTypePlural
  resourceId: number | null
  page: number | null
}

const useResourceLinks = (
  {
    resourceType: resourceTypePlural,
    resourceId,
    page,
  }: UseResourceLinksDataProps,
  options: SWRConfiguration = {}
) => {
  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : undefined
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.ResourceLinkRelation[]>
  >(
    resourceType && resourceId && page
      ? [
          resourceType,
          resourceId,
          page,
          `${resourceType}/${resourceId}/?page=${page}`,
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
