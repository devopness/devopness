import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { resourceTypePluralToSdkModel } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

interface UseResourceLinksByLinkTypeDataProps {
  resourceType:
    | ResourceTypePlural
    | Omit<string, ResourceTypePlural>
    | undefined
  resourceId: number | undefined
  linkType: 'child' | 'parent' | null
  page: number | null
}

const fetcher = async (
  resourceType: string,
  resourceId: number,
  linkType: 'child' | 'parent',
  page: number | undefined,
  perPage: number = 50,
  _key: string
) =>
  devopnessApi.resourceLinks.listResourceLinksByResourceTypeAndLinkType(
    linkType,
    resourceId,
    resourceType,
    page,
    perPage
  )

const useResourceLinksByLinkType = (
  {
    resourceType,
    resourceId,
    linkType,
    page,
  }: UseResourceLinksByLinkTypeDataProps,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const pageSize = 50
  const resourceKey =
    isDefined(resourceType) &&
    isObjectKeyValidator(resourceTypePluralToSdkModel)(resourceType) &&
    resourceTypePluralToSdkModel[resourceType]
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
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

export type { UseResourceLinksByLinkTypeDataProps }
export default useResourceLinksByLinkType
