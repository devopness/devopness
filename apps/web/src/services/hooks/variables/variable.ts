import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useVariables } from './variableList'

const fetcher = ([
  _key,
  variableId,
]: [
  string,
  number,
]) => devopnessApi.variables.getVariable(variableId)

type UseVariableProps = {
  variableId?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
} & Partial<
  Pick<
    NonNullable<Parameters<typeof useVariables>[0]>,
    'resourceType' | 'resourceId'
  >
>

function useVariable({
  resourceType,
  resourceId,
  variableId,
  options = {},
}: UseVariableProps) {
  const { add, isSubmitting } = useVariables({
    resourceType,
    resourceId,
  })
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(variableId), [
      `/variables/${variableId}`,
      variableId,
    ]),
    fetcher,
    options
  )

  const remove = async (
    { resourceId: removeTargetId }: { resourceId: number | undefined },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.variables.deleteVariable>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(removeTargetId)) return

    apiMutate(
      () => devopnessApi.variables.deleteVariable(removeTargetId),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    data: Omit<
      Parameters<typeof devopnessApi.variables.updateVariable>[1],
      'id' | 'value'
    > &
      Partial<
        Pick<
          Parameters<typeof devopnessApi.variables.updateVariable>[1],
          'id' | 'value'
        >
      >,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.variables.updateVariable>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.variables.updateVariable(data.id!, {
          ...data,
          value: data.value!,
          id: data.id!,
        }),
      callbackSuccess,
      callbackError
    )
  }

  return {
    variable: data,
    data: data?.data,
    isValidating,
    isError: !!error,
    error,
    isRemoving: isMutating,
    isSubmitting: isSubmitting || isMutating,
    isLoading: isDefined(variableId) && !error && !data,
    isUpdating: isMutating,
    mutate,
    remove,
    add,
    update,
  }
}

export { useVariable }
