import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (applicationId: number) =>
  devopnessApi.applications.getApplication(applicationId)

function useApplication(
  applicationId?: number,
  options: SWRConfiguration = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR(
    applicationId
      ? [applicationId, `/application/${applicationId}`]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: applicationId } = data
    apiMutate(
      () => devopnessApi.applications.deleteApplication(applicationId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data as SdkModels.Application,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving: isMutating,
    remove,
    mutate,
  }
}

export default useApplication
