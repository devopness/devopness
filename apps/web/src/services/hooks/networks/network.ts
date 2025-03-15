import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (networkId: number) =>
  devopnessApi.networks.getNetwork(networkId)

function useNetwork(
  networkId: number | null | undefined,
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
    handleFetchSWR(isDefined(networkId), [
      networkId,
      `/networks/${networkId}`,
    ]),
    fetcher,
    options
  )

  const create = (
    {
      environmentId,
      ...data
    }: { environmentId?: number } & Parameters<
      typeof devopnessApi.environments.networks.addEnvironmentNetwork
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.networks.addEnvironmentNetwork
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.environments.networks.addEnvironmentNetwork(
          environmentId,
          data
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = (
    {
      id: resourceId,
      ...data
    }: { id?: number } & Omit<
      Parameters<typeof devopnessApi.networks.updateNetwork>[1],
      'id'
    >,
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.networks.updateNetwork>>
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(resourceId)) return

    apiMutate(
      () =>
        devopnessApi.networks.updateNetwork(resourceId, {
          ...data,
          id: resourceId,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const remove = (
    data: { resourceId: number },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.credentials.deleteCredential>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.networks.deleteNetwork(data.resourceId),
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
    isSubmitting: isMutating,
    isMutating,
    create,
    remove,
    update,
  }
}

export { useNetwork }
