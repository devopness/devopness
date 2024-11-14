import type { SdkExceptions } from '@devopness/sdk-js'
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

const fetcher = (resource: string, resourceId: number, page?: number) =>
  devopnessApi.pipelines.listPipelinesByResourceType(resourceId, resource, page)

type UsePipelinesByResourceProps = {
  resourceType:
    | ResourceTypePlural
    | DevopnessResourceTypePlural
    | Omit<string, ResourceTypePlural | DevopnessResourceTypePlural>
    | undefined
  resourceId: number | undefined
  page?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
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
    : resourceTypePlural
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(resourceType) && isDefined(resourceId), [
      resourceType,
      resourceId,
      page,
      `${resourceType}/pipelines?page=${page}`,
    ]),
    fetcher,
    options
  )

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

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isValidating,
    isSubmitting: isMutating,
    isError: !!error,
    addPipelineAction,
  }
}

export { usePipelinesByResource }
