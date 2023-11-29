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

const useActionsByResourceType = ({
  resourceType,
  resourceId,
  environmentId,
  getTargets,
  page,
  options = {},
}: {
  resourceType: ActionResourceTypePlural
  resourceId: number | undefined
  page: number | null | undefined
  environmentId?: number
  getTargets?: boolean
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}) => {
  const resourceKey = resourceType.slice(0, -1) as ActionResourceType
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    page
      ? [
          resourceId
            ? `actions/${resourceKey}/${resourceId}?page=${page}`
            : `actions/${resourceKey}?page=${page}`,
          resourceKey,
          resourceId,
          environmentId,
          page,
          Boolean(getTargets),
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    ...data,
    data: data?.data,
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export { useActionsByResourceType }
