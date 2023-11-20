import { useState } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (daemonId: number) =>
  devopnessApi.daemons.getDaemon(daemonId)

function useDaemon(daemonId?: number, options: SWRConfiguration = {}) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR(
    daemonId
      ? [
          daemonId,
          `/daemons/${daemonId}`,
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
    const { resourceId: daemonId } = data

    apiMutate(
      () => devopnessApi.daemons.deleteDaemon(daemonId),
      callbackSuccess,
      callbackError
    )
  }
  return {
    data: data?.data as SdkModels.Daemon,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving: isMutating,
    isSubmitting: isMutating,
    remove,
    mutate,
  }
}

export default useDaemon
