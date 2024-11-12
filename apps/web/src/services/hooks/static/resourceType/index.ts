import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isResourceTypePlural } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async () =>
  devopnessApi.static.resourceTypes.listStaticResourceTypes()

function useStaticResourceType(
  resourceTypePlural:
    | ResourceTypePlural
    | DevopnessResourceTypePlural
    | Omit<string, ResourceTypePlural | DevopnessResourceTypePlural>
    | undefined,
  fetch: boolean = true,
  key = 'static/resource-types',
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) {
  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : resourceTypePlural
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(handleFetchSWR(fetch && isDefined(resourceType), key), fetcher, options)

  const staticResourceType = isDefined(resourceType)
    ? data?.data?.find((resource) => resource.resource_type === resourceType)
    : undefined

  return {
    data: staticResourceType,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticResourceType }
