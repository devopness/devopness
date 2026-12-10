import type { SdkExceptions } from '@devopness/sdk-js'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/typeGuards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([_key]: [string?]) =>
  devopnessApi.static.listStaticResourceTypes()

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
  const resourceType = isDefined(resourceTypePlural)
    ? formatTextToSingular(resourceTypePlural as string)
    : undefined
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(handleFetchSWR(fetch && isDefined(resourceType), [key]), fetcher, options)

  const staticResourceType = isDefined(resourceType)
    ? data?.data?.find(
        (resource) =>
          resource.resource_type === resourceType ||
          formatTextToSingular(resource.resource_type) === resourceType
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
