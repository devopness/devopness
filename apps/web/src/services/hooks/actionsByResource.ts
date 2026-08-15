import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isResourceTypePlural } from 'src/utils/resourceType'
import type { Singularize, TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

/** Action-list routes cover normal resources plus pipeline/environment pages. */
type ActionResourceTypePlural =
  | ResourceTypePlural
  | Extract<DevopnessResourceTypePlural, 'pipelines' | 'environments'>

/**
 * Positional args SWR forwards from the cache key to the fetcher.
 * Must stay in sync with the array built in `useActionsByResourceType`.
 */
type ActionsByResourceFetcherArgs = [
  string,
  Singularize<ActionResourceTypePlural>,
  number | undefined,
  number,
  number | undefined,
  boolean,
]

const fetcher = async ([
  _key,
  resourceType,
  resourceId,
  environmentId,
  page,
  getTargets,
]: ActionsByResourceFetcherArgs) => {
  /** Pipelines use a dedicated endpoint — not routed through environment actions. */
  if (resourceType === 'pipeline' && resourceId)
    return await devopnessApi.pipelines.actions.listPipelineActions(
      resourceId,
      page
    )

  /** Target actions are a different relation on the actions API. */
  if (getTargets && resourceId)
    return await devopnessApi.actions.listActionsByTargetResourceType(
      resourceId,
      resourceType,
      page
    )

  /** Single-resource pages scope actions to one entity. */
  if (resourceId)
    return await devopnessApi.actions.listActionsByResourceType(
      resourceId,
      resourceType,
      page
    )

  /** Environment-wide pages list every action in the environment. */
  if (resourceType === 'environment') {
    return await devopnessApi.environments.actions.listEnvironmentActions(
      environmentId,
      page
    )
  }

  /** Resource-type list pages (e.g. all servers) filter by type within the environment. */
  return await devopnessApi.environments.actions.listEnvironmentActionsByResourceType(
    environmentId,
    resourceType,
    page
  )
}

const useActionsByResourceType = ({
  resourceTypePlural,
  resourceId,
  environmentId,
  getTargets,
  page,
  options = {},
}: {
  resourceTypePlural:
    | ActionResourceTypePlural
    | Omit<string, ActionResourceTypePlural>
  resourceId: number | undefined
  page: number | null | undefined
  environmentId?: number
  getTargets?: boolean
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}) => {
  /**
   * URL segments are plural (`servers`); API calls expect singular (`server`).
   * Pipelines/environments are valid action-list routes but sit outside the main
   * resource-type map, so we allow them explicitly.
   */
  const resourceType =
    isResourceTypePlural(resourceTypePlural) ||
    (
      ['pipelines', 'environments'] as unknown as TypeGuardReadonlyArray<
        'pipelines' | 'environments'
      >
    ).includes(resourceTypePlural)
      ? formatTextToSingular(resourceTypePlural)
      : undefined

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(resourceType), [
      resourceId
        ? `actions/${resourceType}/${resourceId}?page=${page}`
        : `actions/${resourceType}?page=${page}`,
      resourceType,
      resourceId,
      environmentId,
      page,
      Boolean(getTargets),
    ]),
    fetcher,
    options
  )

  return {
    ...data,
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isValidating,
    isError: !!error,
    error,
  }
}

export { useActionsByResourceType }
