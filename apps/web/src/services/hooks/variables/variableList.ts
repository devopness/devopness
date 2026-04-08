import type { SdkExceptions } from '@devopness/sdk-js'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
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
  devopnessApi.variables.listVariablesByResourceType(
    resourceId,
    resourceType,
    page,
    perPage
  )

type UseVariablesProps = {
  resourceType:
    | ResourceTypePlural
    | Omit<string, ResourceTypePlural>
    | undefined
  resourceId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useVariables(props?: UseVariablesProps) {
  const {
    resourceType: resourceTypePlural,
    resourceId,
    page,
    perPage,
    options,
  } = props ?? {}
  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : resourceTypePlural
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(resourceType) && isDefined(resourceId), [
      resourceType,
      resourceId,
      page,
      perPage,
      `/${resourceType}/${resourceId}/variables?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  const add = async (
    data: Omit<
      Parameters<typeof devopnessApi.variables.addVariable>[2],
      'value'
    > &
      Partial<
        Pick<Parameters<typeof devopnessApi.variables.addVariable>[2], 'value'>
      >,
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.variables.addVariable>>
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    await apiMutate(
      () =>
        devopnessApi.variables.addVariable(
          resourceId!,
          resourceType as string,
          {
            ...data,
            value: data.value!,
          }
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    add,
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

export { useVariables }
