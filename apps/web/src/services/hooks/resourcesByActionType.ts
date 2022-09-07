import { SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  key: string,
  resourceType: string,
  resourceId: number,
  actionType: SdkModels.ActionType,
  page: number | undefined
) => {
  const response =
    await devopnessApi.actions.resources.listResourceActionsOfResourceTypeActionType(
      resourceType,
      resourceId,
      actionType,
      page
    )
  return response
}

const useResourcesByActionType = (
  resourceType: string,
  resourceId: number,
  actionType: SdkModels.ActionType,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR(
    resourceType && resourceId
      ? [
          `actions/${resourceType}/${resourceId}/${actionType}?page=${page}`,
          resourceType,
          resourceId,
          actionType,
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
