import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (sshKeyId: number) => devopnessApi.sshKeys.getSshKey(sshKeyId)

function useSshKey(
  sshKeyId?: number,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(sshKeyId), [
      sshKeyId,
      `ssh-keys/${sshKeyId}`,
    ]),
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: sshKeyId } = data
    apiMutate(
      () => devopnessApi.sshKeys.deleteSshKey(sshKeyId),
      callbackSuccess,
      callbackError
    )
  }

  const create = async (
    sshKeyData: Parameters<
      typeof devopnessApi.environments.sshKeys.addEnvironmentSshKey
    >[1] & {
      environmentId?: number
    },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.sshKeys.addEnvironmentSshKey
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    const { environmentId, ...sshKeyCreateData } = sshKeyData
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.environments.sshKeys.addEnvironmentSshKey(
          environmentId,
          sshKeyCreateData
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    sshKeyData: Omit<
      Parameters<typeof devopnessApi.sshKeys.updateSshKey>[1],
      'id'
    > & {
      id?: number
    },
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.sshKeys.updateSshKey>>
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    const { id: sshKeyId, ...sshKeyUpdateData } = sshKeyData
    if (!isDefined(sshKeyId)) return

    apiMutate(
      () =>
        devopnessApi.sshKeys.updateSshKey(sshKeyId, {
          id: sshKeyId,
          ...sshKeyUpdateData,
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
    isSubmitting: isMutating,
    isRemoving: isMutating,
    isMutating,
    create,
    update,
    remove,
    mutate,
  }
}

export default useSshKey
