import type { SdkModels, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isResourceTypePlural } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (
  _key: string,
  resourceType: string,
  resourceId: number,
  page?: number
) =>
  devopnessApi.variables.listVariablesByResourceType(
    resourceId,
    resourceType,
    page
  )

type UseVariablesProps = {
  resourceType:
    | ResourceTypePlural
    | Omit<string, ResourceTypePlural>
    | undefined
  resourceId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useVariables(props?: UseVariablesProps) {
  const {
    resourceType: resourceTypePlural,
    resourceId,
    page,
    options,
  } = props ?? {}
  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : resourceTypePlural
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(resourceType) && isDefined(resourceId), [
      `/${resourceType}/${resourceId}/variables?page=${page}`,
      resourceType,
      resourceId,
      page,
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
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isSubmitting: isMutating,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
    add,
  }
}

export { useVariables }
