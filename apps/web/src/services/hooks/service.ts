import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) => {
  return devopnessApi.services.getService(environmentId)
}

const useService = (
  serviceId: number | null,
  options: SWRConfiguration = {}
) => {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR(
    serviceId ? [serviceId, `/service/${serviceId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    serviceId: number,
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.services.deleteService(serviceId)
      setIsRemoving(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsRemoving(false)

      errorCallback && errorCallback(error)
    }
  }

  return {
    service: data?.data,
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
