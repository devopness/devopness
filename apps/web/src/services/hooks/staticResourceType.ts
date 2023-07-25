import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async () =>
  devopnessApi.static.resourceTypes.listStaticResourceTypes()

type ApiStaticResourceTypeResponse = ApiResponse<
  SdkModels.ResourceTypeRelation[]
>

function useStaticResourceType(
  resourceType: SdkModels.ResourceTypeRelation['resource_type'],
  fetch: boolean = true,
  options: SWRConfiguration = {}
) {
  const {
    data: apiResponseData,
    error,
    isValidating,
  } = useSWR<ApiStaticResourceTypeResponse>(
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
