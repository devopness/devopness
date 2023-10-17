import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import type { ResourceType } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'

type ActionResourceType = ResourceType | 'pipeline' | 'environment'
type ActionResourceTypePlural = `${ActionResourceType}s`

const fetcher = async (
  _key: string,
  resourceType: ActionResourceType,
  resourceId: number | undefined,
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

  if (resourceType === 'environment') {
    return await devopnessApi.environments.actions.listEnvironmentActions(
      environmentId,
      page
    )
  }

  return await devopnessApi.environments.actions.listEnvironmentActionsByResourceType(
    environmentId,
    resourceType,
    page
  )
}

const useActionsByResource = (
  resourceType: ActionResourceTypePlural,
  resourceId: number | undefined,
  environmentId: number | undefined,
  getTargets: boolean,
  page: number | undefined,
  options: SWRConfiguration = {}
) => {
  const resourceKey = resourceType.slice(0, -1) as ActionResourceType
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    environmentId && page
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
    data: data?.data,
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export { useActionsByResource }
