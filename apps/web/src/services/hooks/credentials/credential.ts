import type { SdkExceptions } from '@devopness/sdk-js'
import { isEmpty } from 'lodash'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (resourceId: number) =>
  devopnessApi.credentials.getCredential(resourceId)

function useCredential(
  credentialId: number | null | undefined,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const shouldFetch = isDefined(credentialId)
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(shouldFetch, [
      credentialId,
      `/credentials/${credentialId}`,
    ]),
    fetcher,
    options
  )

  const create = async (
    {
      environmentId,
      ...data
    }: { environmentId?: number } & Parameters<
      typeof devopnessApi.environments.credentials.addEnvironmentCredential
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.credentials.addEnvironmentCredential
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.environments.credentials.addEnvironmentCredential(
          environmentId,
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
      Parameters<typeof devopnessApi.credentials.updateCredential>[1],
      'id'
    >,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.credentials.updateCredential>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(resourceId)) return

    apiMutate(
      () =>
        devopnessApi.credentials.updateCredential(resourceId, {
          ...data,
          id: resourceId,
          settings: !isEmpty(data.settings?.credential)
            ? data.settings
            : undefined,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const remove = async (
    data: { resourceId: number },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.credentials.deleteCredential>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.credentials.deleteCredential(data.resourceId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data,
    isLoading: shouldFetch && !error && !data,
    isValidating,
    isError: !!error,
    error,
    create,
    update,
    remove,
    isRemoving: isMutating,
    isMutating,
    isSubmitting: isMutating,
  }
}

export { useCredential }
