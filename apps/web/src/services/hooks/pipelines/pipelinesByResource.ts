import type { SdkExceptions } from '@devopness/sdk-js'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isResourceTypePlural } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = ([
  resourceType,
  resourceId,
  page,
  perPage,
  _key,
]: [
  string,
  number,
  (
    number | undefined
  ),
  (
    number | undefined
  ),
  string,
]) =>
  devopnessApi.pipelines.listPipelinesByResourceType(
    resourceId,
    resourceType,
    page,
    perPage
  )

type UsePipelinesByResourceProps = {
  resourceType:
    | ResourceTypePlural
    | DevopnessResourceTypePlural
    | Omit<string, ResourceTypePlural | DevopnessResourceTypePlural>
    | undefined
  resourceId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function usePipelinesByResource({
  resourceType: resourceTypePlural,
  resourceId,
  page,
  perPage,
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
      perPage,
      `${resourceType}/pipelines?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  const addPipelineAction = (
    {
      id,
      ...actionPipelineCreate
    }: { id?: number } & Parameters<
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
          id!,
          actionPipelineCreate
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    addPipelineAction,
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isMutating,
    isSubmitting: isMutating,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export { usePipelinesByResource }
