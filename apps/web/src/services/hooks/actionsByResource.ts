import type { SdkModels } from '@devopness/sdk-js'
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

/** Action-list routes cover normal resources plus pipeline, environment, and credential pages. */
type ActionResourceTypePlural =
  | ResourceTypePlural
  | Extract<
      DevopnessResourceTypePlural,
      'pipelines' | 'environments' | 'credentials'
    >

/** Keeps filter typing aligned with `listEnvironmentActions` API params. */
type EnvironmentActionsFilter = SdkModels.ListEnvironmentActionsFilterParameter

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

/**
 * Several action-list endpoints were replaced with one `listEnvironmentActions`
 * call that accepts optional filters. This helper translates route params into that
 * filter shape.
 *
 * Returns `undefined` for environment-wide pages on purpose: no filter means "all
 * actions in this environment". Passing `resource_type: environment` would wrongly
 * narrow the list.
 *
 * Kept as a pure function (and out of the SWR key) so filter rules live in one
 * place and can be tested without mocking SWR.
 */
function buildResourceTypeFilter(
  resourceType: Singularize<ActionResourceTypePlural> | undefined,
  resourceId: number | undefined
): EnvironmentActionsFilter | undefined {
  if (!isDefined(resourceType) || resourceType === 'environment') {
    return undefined
  }

  return {
    ...(isDefined(resourceId) ? { resource_id: resourceId } : {}),
    resource_type: resourceType,
  }
}

const fetcher = async ([
  _key,
  resourceType,
  resourceId,
  environmentId,
  page,
  getTargets,
]: ActionsByResourceFetcherArgs) => {
  /**
   * TODO: route through `listEnvironmentActions` once the API accepts
   * `filter[pipeline_id]` (pipeline actions are not scoped by `resource_type`).
   */
  if (resourceType === 'pipeline' && resourceId)
    return await devopnessApi.pipelines.actions.listPipelineActions(
      resourceId,
      page
    )

  /**
   * Credential actions are org-scoped, so they must use the generic actions
   * endpoint. The environment-scoped list would never receive an environment id
   * on `/credentials/:id/actions`.
   */
  if (resourceType === 'credential' && resourceId)
    return await devopnessApi.actions.listActionsByResourceType(
      resourceId,
      resourceType,
      page
    )

  /**
   * TODO: route through `listEnvironmentActions` once the API accepts target-resource
   * filters (`target_resource_id` / `target_resource_type`). Target actions list what
   * ran *on* a resource, not actions *of* that resource — `resource_id` alone cannot
   * express that relation.
   */
  if (getTargets && resourceId)
    return await devopnessApi.actions.listActionsByTargetResourceType(
      resourceId,
      resourceType,
      page
    )

  /**
   * Routes that are not pipeline/target go through the unified environment actions endpoint.
   * Filter is built in the fetcher, not stored in the SWR key — it is always
   * derivable from `resourceType` and `resourceId`, so duplicating it would
   * only add noise and drift risk.
   */
  return await devopnessApi.environments.actions.listEnvironmentActions(
    environmentId,
    page,
    undefined, // perPage — API default
    buildResourceTypeFilter(resourceType, resourceId)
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
   * URL segments are plural (`servers`); the API filter expects singular (`server`).
   * Pipelines/environments are valid action-list routes but sit outside the main
   * resource-type map, so we allow them explicitly.
   */
  const resourceType =
    isResourceTypePlural(resourceTypePlural) ||
    (
      [
        'credentials',
        'pipelines',
        'environments',
      ] as unknown as TypeGuardReadonlyArray<
        'credentials' | 'pipelines' | 'environments'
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

/** `buildResourceTypeFilter` is exported so filter rules can be unit-tested without SWR. */
export { buildResourceTypeFilter, useActionsByResourceType }
