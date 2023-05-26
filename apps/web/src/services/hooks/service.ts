import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) => {
  return devopnessApi.services.getService(environmentId)
}

const useService = (serviceId?: number, options: SWRConfiguration = {}) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR(
    serviceId ? [serviceId, `/service/${serviceId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: serviceId } = data
    apiMutate(
      () => devopnessApi.services.deleteService(serviceId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data as SdkModels.Service,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving: isMutating,
    remove,
    mutate,
  }
}

export default useService
