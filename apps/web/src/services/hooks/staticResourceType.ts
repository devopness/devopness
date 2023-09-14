import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () =>
  devopnessApi.static.resourceTypes.listStaticResourceTypes()

function useStaticResourceType(
  resourceType:
    | `${SdkModels.ResourceTypeRelation['resource_type']}`
    | Omit<string, `${SdkModels.ResourceTypeRelation['resource_type']}`>,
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
