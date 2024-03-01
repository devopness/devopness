import type { SdkModels, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'
import { resourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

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
  const { resourceType, resourceId, page, options } = props ?? {}
  const resourceKey =
    isDefined(resourceType) &&
    isObjectKeyValidator(resourceTypePluralToSingular)(resourceType)
      ? resourceTypePluralToSingular[resourceType]
      : undefined
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(resourceKey) && isDefined(resourceId), [
      `/${resourceKey}/${resourceId}/variables?page=${page}`,
      resourceKey,
      resourceId,
      page,
    ]),
    fetcher,
    options
  )

  const add = async (
    variable: SdkModels.VariableCreate,
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.variables.addVariable>>
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(resourceId) || !isDefined(resourceKey)) return

    await apiMutate(
      () =>
        devopnessApi.variables.addVariable(resourceId, resourceKey, variable),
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
