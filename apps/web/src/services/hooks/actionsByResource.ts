import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import type { ActionResourceTypes } from 'src/constants/resourceTypes'
import { ACTION_RESOURCE_TYPES } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  key: string,
  resourceType: string,
  resourceId: number | null,
  environmentId: number,
  page: number | undefined,
  getTargets: boolean
) => {
  if (resourceType === 'pipeline' && resourceId)
    return await devopnessApi.pipelines.actions.listPipelineActions(
      resourceId,
      page
    )

  if (getTargets && resourceId)
    return await devopnessApi.actions.listActionsByTargetResourceType(
      resourceId,
      resourceType,
      page
    )

  if (resourceId)
    return await devopnessApi.actions.listActionsByResourceType(
      resourceId,
      resourceType,
      page
    )

  return await devopnessApi.environments.actions.listEnvironmentActionsByResourceType(
    environmentId,
    resourceType,
    page
  )
}

const useActionsByResource = (
  resourceType: keyof ActionResourceTypes,
  resourceId: number | null,
  environmentId: number,
  getTargets: boolean,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const resourceKey = ACTION_RESOURCE_TYPES[resourceType]
  const { data, error, isValidating } = useSWR(
    resourceKey && environmentId && page
      ? [
          resourceId
            ? `actions/${resourceKey}/${resourceId}?page=${page}`
            : `actions/${resourceKey}?page=${page}`,
          resourceKey,
          resourceId,
          environmentId,
          page,
          getTargets,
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
