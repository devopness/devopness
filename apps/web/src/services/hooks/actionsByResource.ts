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

type ActionResourceTypePlural =
  | ResourceTypePlural
  | Extract<DevopnessResourceTypePlural, 'pipelines' | 'environments'>

const fetcher = async ([
  _key,
  resourceType,
  resourceId,
  environmentId,
  page,
  getTargets,
]: [
  string,
  Singularize<ActionResourceTypePlural>,
  (
    number | undefined
  ),
  number,
  (
    number | undefined
  ),
  boolean,
]) => {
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
  const resourceType =
    isResourceTypePlural(resourceTypePlural) ||
    (
      [
        'pipelines',
        'environments',
      ] as unknown as TypeGuardReadonlyArray<'pipelines' | 'environments'>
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
