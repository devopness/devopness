import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@reach/router'
import path from 'path'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { resourceTypePluralToSingular } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  _key: string,
  resource: string,
  resourceId: number,
  page: number | undefined
) =>
  devopnessApi.pipelines.listPipelinesByResourceType(resourceId, resource, page)

const usePipelinesByResource = (
  resourceType:
    | ResourceTypePlural
    | DevopnessResourceTypePlural
    | Omit<string, ResourceTypePlural | DevopnessResourceTypePlural>,
  resourceId: number | null | undefined,
  page: number | null,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const resourceKey =
    (resourceType as keyof typeof resourceTypePluralToSingular) in
    resourceTypePluralToSingular
      ? resourceTypePluralToSingular[
          resourceType as keyof typeof resourceTypePluralToSingular
        ]
      : undefined
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    resourceKey && resourceId && page
      ? [
          `pipelines/${resourceKey}/?page=${page}`,
          resourceKey,
          resourceId,
          page,
        ]
      : undefined,
    fetcher,
    options
  )
  const navigate = useNavigate()
  const { notifyError } = useNotifications()

  const remove = (
    resourceId: number,
    callbackSuccess: any,
    callbackError: any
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
    callbackSuccess?: (response: ApiResponse<SdkModels.Action>) => any,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const callbackSuccessDefault = (response: ApiResponse<SdkModels.Action>) =>
      navigate(path.join('/actions', String(response.actionId)))
    const callbackErrorDefault = (error: SdkExceptions.ApiError<any>) => {
      notifyError(error.message)
    }

    apiMutate(
      () =>
        devopnessApi.pipelines.actions.addPipelineAction(
          pipelineId,
          actionPipelineCreate
        ),
      callbackSuccess || callbackSuccessDefault,
      callbackError || callbackErrorDefault
    )
  }

  interface CreateData {
    resource: ResourceTypePlural
    resourceId: number
    pipeline: SdkModels.PipelineCreate
  }
  const create = async (
    { resource: resourceType, resourceId, pipeline }: CreateData,
    callbackSuccess: (response: ApiResponse<SdkModels.Pipeline>) => any,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.addPipeline(
          resourceId,
          resourceTypePluralToSingular[resourceType],
          pipeline
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    pipelines: data,
    data: data?.data,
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

export default usePipelinesByResource
