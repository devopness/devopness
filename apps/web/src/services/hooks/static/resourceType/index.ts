import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { resourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async () =>
  devopnessApi.static.resourceTypes.listStaticResourceTypes()

function useStaticResourceType(
  resourceType:
    | ResourceTypePlural
    | DevopnessResourceTypePlural
    | Omit<string, ResourceTypePlural | DevopnessResourceTypePlural>
    | undefined,
  fetch: boolean = true,
  key = 'static/resource-types',
  options: SWRConfiguration = {}
) {
  const resourceTypeSingular =
    (resourceType as keyof typeof resourceTypePluralToSingular) in
    resourceTypePluralToSingular
      ? resourceTypePluralToSingular[
          resourceType as keyof typeof resourceTypePluralToSingular
        ]
      : undefined
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(fetch && isDefined(resourceTypeSingular), key),
    fetcher,
    options
  )

  const staticResourceType = isDefined(resourceTypeSingular)
    ? data?.data?.find(
        (resource) => resource.resource_type === resourceTypeSingular
      )
    : undefined

  return {
    data: staticResourceType,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticResourceType }
