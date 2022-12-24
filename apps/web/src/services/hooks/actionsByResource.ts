import useSWR, { SWRConfiguration } from 'swr'

import {
  ACTION_RESOURCE_TYPES,
  ActionResourceTypes,
} from 'src/constants/actionsResourceTypes'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  key: string,
  resource: string,
  environmentId: number,
  page: number | undefined
) => {
  const response =
    await devopnessApi.environments.actions.listEnvironmentActionsByResourceType(
      environmentId,
      resource,
      page
    )
  return response
}

const useActionsByResource = (
  resource: keyof ActionResourceTypes,
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const resourceKey = ACTION_RESOURCE_TYPES[resource]
  const { data, error, isValidating } = useSWR(
    resourceKey && environmentId && page
      ? [
          `actions/${resourceKey}/?page=${page}`,
          resourceKey,
          environmentId,
          page,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    actions: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export default useActionsByResource
