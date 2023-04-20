import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) => {
  return devopnessApi.services.getService(environmentId)
}

const useService = (serviceId?: number, options: SWRConfiguration = {}) => {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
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
    try {
      const { resourceId: serviceId } = data
      setIsRemoving(true)
      const response = await devopnessApi.services.deleteService(serviceId)
      setIsRemoving(false)
      mutate()
      return callbackSuccess(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<any>
      setIsRemoving(false)
      callbackError && callbackError(error)
    }
  }

  return {
    data: data?.data as SdkModels.Service,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving,
    remove,
    mutate,
  }
}

export default useService
