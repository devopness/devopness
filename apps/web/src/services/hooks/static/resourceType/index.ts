import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../../devopness/api'
import type { ResourceType } from 'src/constants/resourceTypes'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async () =>
  devopnessApi.static.resourceTypes.listStaticResourceTypes()

function useStaticResourceType(
  resourceType: ResourceType | Omit<string, ResourceType>,
  fetch: boolean = true,
  key = 'static/resource-types',
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(handleFetchSWR(fetch, key), fetcher, options)

  const staticResourceType = data?.data?.find(
    (resource) => resource.resource_type === resourceType
  )

  return {
    data: staticResourceType,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticResourceType }
