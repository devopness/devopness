import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { isResourceTypePlural } from 'src/utils/resourceType'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

interface UseResourceLinksByLinkTypeDataProps {
  resourceType:
    | ResourceTypePlural
    | Omit<string, ResourceTypePlural>
    | undefined
  resourceId: number | undefined
  linkType: 'child' | 'parent' | null
  page: number | null
  linkedResourceType?: string
}

const fetcher = async ([
  resourceType,
  resourceId,
  linkType,
  page,
  _key,
  linkedResourceType,
]: [
  string,
  number,
  (
    'child' | 'parent'
  ),
  (
    number | undefined
  ),
  string?,
  string?,
]) =>
  devopnessApi.resourceLinks.listResourceLinksByResourceTypeAndLinkType(
    linkType,
    resourceId,
    resourceType,
    page,
    undefined,
    linkedResourceType
  )

const useResourceLinksByLinkType = (
  {
    resourceType: resourceTypePlural,
    resourceId,
    linkType,
    page,
    linkedResourceType,
  }: UseResourceLinksByLinkTypeDataProps,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : undefined
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    resourceType && resourceId && linkType && page
      ? [
          resourceType,
          resourceId,
          linkType,
          page,
          `${resourceType}/${resourceId}/${linkType}?page=${page}${linkedResourceType ? `&linked_resource_type=${linkedResourceType}` : ''}`,
          linkedResourceType,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    pageCount: data?.pageCount,
    data: data?.data ?? [],
    isLoading: !error && !data && isValidating,
    isValidating,
    isError: error,
  }
}

export type { UseResourceLinksByLinkTypeDataProps }
export default useResourceLinksByLinkType
