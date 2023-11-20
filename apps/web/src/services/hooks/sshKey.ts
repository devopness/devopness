import { useState } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (sshKeyId: number) =>
  devopnessApi.sshKeys.getSshKey(sshKeyId)

function useSshKey(sshKeyId?: number, options: SWRConfiguration = {}) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR(
    sshKeyId
      ? [
          sshKeyId,
          `/sshKey/${sshKeyId}`,
        ]
      : undefined,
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

  return {
    data: data?.data as SdkModels.SshKey,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isSubmitting: isMutating,
    isRemoving: isMutating,
    remove,
    mutate,
  }
}

export default useSshKey
