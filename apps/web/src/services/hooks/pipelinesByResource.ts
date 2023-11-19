import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@reach/router'
import path from 'path'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import type { PipelineResourceTypes } from 'src/constants/resourceTypes'
import { PIPELINE_RESOURCE_TYPES } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  _key: string,
  resource: string,
  resourceId: number,
  page: number | undefined
) => {
  const response = await devopnessApi.pipelines.listPipelinesByResourceType(
    resourceId,
    resource,
    page
  )

  return response
}

const usePipelinesByResource = (
  resource: keyof PipelineResourceTypes,
  resourceId: number | null | undefined,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const resourceKey = PIPELINE_RESOURCE_TYPES[resource]
  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.PipelineRelation[]>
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
    resource: keyof PipelineResourceTypes
    resourceId: number
    pipeline: SdkModels.PipelineCreate
  }
  const create = async (
    { resource, resourceId, pipeline }: CreateData,
    callbackSuccess: (response: ApiResponse<SdkModels.Pipeline>) => any,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.pipelines.addPipeline(
          resourceId,
          PIPELINE_RESOURCE_TYPES[resource],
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
