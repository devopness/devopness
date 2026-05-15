import type { SdkExceptions } from '@devopness/sdk-js'
import { isEmpty } from 'lodash'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  resourceId,
]: [
  number,
  string?,
]) => devopnessApi.credentials.getCredential(resourceId)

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
      organizationId,
      ...data
    }: { organizationId?: string } & Parameters<
      typeof devopnessApi.credentials.addOrganizationCredential
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.credentials.addOrganizationCredential>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(organizationId)) return

    apiMutate(
      () =>
        devopnessApi.credentials.addOrganizationCredential(
          organizationId,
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
