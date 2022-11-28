import { SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  key: string,
  resourceType: string,
  resourceId: number,
  page: number | undefined
) => {
  const response = await devopnessApi.actions.resources.listResourceActions(
    resourceType,
    resourceId,
    page
  )
  return response
}

const useResourcesByActionType = (
  resourceType: string,
  resourceId: number,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR(
    resourceType && resourceId
      ? [
          `actions/${resourceType}/${resourceId}?page=${page}`,
          resourceType,
          resourceId,
          page,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    applicationDeployments: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export default useResourcesByActionType
