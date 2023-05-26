import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (cronJobId: number) =>
  devopnessApi.cronjobs.getCronJob(cronJobId)

function useCronJob(cronJobId?: number, options: SWRConfiguration = {}) {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR(
    cronJobId ? [cronJobId, `/cronjob/${cronJobId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: cronJobId } = data
    apiMutate(
      () => devopnessApi.cronjobs.deleteCronJob(cronJobId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data as SdkModels.CronJob,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving: isMutating,
    remove,
    mutate,
  }
}

export default useCronJob
