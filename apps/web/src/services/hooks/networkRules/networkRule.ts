import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (networkRuleId: number) =>
  devopnessApi.networkRules.getNetworkRule(networkRuleId)

function useNetworkRule(
  networkRuleId?: number,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(networkRuleId), [
      networkRuleId,
      `/network-rules/${networkRuleId}`,
    ]),
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId?: number },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.networkRules.deleteNetworkRule>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.networkRules.deleteNetworkRule(data.resourceId!),
      callbackSuccess,
      callbackError
    )
  }

  const add = async (
    {
      environmentId,
      ...data
    }: { environmentId?: number } & Parameters<
      typeof devopnessApi.environments.networkRules.addEnvironmentNetworkRule
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.networkRules.addEnvironmentNetworkRule
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.environments.networkRules.addEnvironmentNetworkRule(
          environmentId!,
          data
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    {
      id: resourceId,
      ...data
    }: { id?: number } & Omit<
      Parameters<typeof devopnessApi.networkRules.updateNetworkRule>[1],
      'id'
    >,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.networkRules.updateNetworkRule>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.networkRules.updateNetworkRule(resourceId!, {
          ...data,
          id: resourceId!,
        }),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isValidating,
    isRemoving: isMutating,
    isSubmitting: isMutating,
    isMutating,
    remove,
    add,
    update,
  }
}

export { useNetworkRule }
