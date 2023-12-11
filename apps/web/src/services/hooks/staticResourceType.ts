import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import type { ResourceType } from 'src/constants/resourceTypes'

const fetcher = async () =>
  devopnessApi.static.resourceTypes.listStaticResourceTypes()

// TODO: move this hook to src/services/hooks/static, see: https://devopness.atlassian.net/browse/DVN-13217
function useStaticResourceType(
  resourceType: ResourceType | Omit<string, ResourceType>,
  fetch: boolean = true,
  options: SWRConfiguration = {}
) {
  const {
    data: apiResponseData,
    error,
    isValidating,
  } = useSWR<Awaited<ReturnType<typeof fetcher>>>(
    fetch
      ? [
          `static/resource-types`,
        ]
      : undefined,
    fetcher,
    options
  )
  const bodyData = apiResponseData?.data
  const staticResourceType = bodyData
    ?.filter((resource) => resource.resource_type === resourceType)
    .at(0)

  return {
    data: staticResourceType,
    isLoading: !error && !apiResponseData,
    isError: error,
    isValidating,
  }
}

export default useStaticResourceType
