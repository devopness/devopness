import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isResourceTypePlural } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (
  _key: string,
  resource: string,
  resourceId: number,
  page?: number
) =>
  devopnessApi.pipelines.listPipelinesByResourceType(resourceId, resource, page)

type UsePipelinesByResourceProps = {
  resourceType:
    | ResourceTypePlural
    | DevopnessResourceTypePlural
    | Omit<string, ResourceTypePlural | DevopnessResourceTypePlural>
    | undefined
  resourceId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function usePipelinesByResource({
  resourceType: resourceTypePlural,
  resourceId,
  page,
  options = {},
}: UsePipelinesByResourceProps) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : undefined
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(resourceType) && isDefined(resourceId), [
      `${resourceType}/pipelines?page=${page}`,
      resourceType,
      resourceId,
      page,
    ]),
    fetcher,
    options
  )

  const remove = (
    resourceId: number,
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.pipelines.deletePipeline>
      >
    ) => void,
    callbackError: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.pipelines.deletePipeline(resourceId),
      callbackSuccess,
      callbackError
    )
  }

  const addPipelineAction = (
    pipelineId: Parameters<
      typeof devopnessApi.pipelines.actions.addPipelineAction
    >[0],
    actionPipelineCreate: Parameters<
      typeof devopnessApi.pipelines.actions.addPipelineAction
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.pipelines.actions.addPipelineAction>
      >
    ) => any,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.actions.addPipelineAction(
          pipelineId,
          actionPipelineCreate
        ),
      callbackSuccess,
      callbackError
    )
  }

  interface CreateData {
    resource: ResourceTypePlural
    resourceId: number
    pipeline: SdkModels.PipelineCreate
  }
  const create = async (
    { resource: resourceTypePlural, resourceId, pipeline }: CreateData,
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.pipelines.addPipeline>>
    ) => any,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.addPipeline(
          resourceId,
          formatResourceTypePluralToSingular(resourceTypePlural),
          pipeline
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    pipelines: data,
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isValidating,
    isCreating: isMutating,
    isError: error,
    addPipelineAction,
    remove,
    create,
    mutate,
  }
}

export { usePipelinesByResource }
