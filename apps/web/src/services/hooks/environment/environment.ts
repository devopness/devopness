import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

export const useEnvironment = (
  environmentId: number,
  options: SWRConfiguration = {}
) => {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { notifyError } = useNotifications()
  const { data, error, mutate } = useSWR<ApiResponse<SdkModels.Environment>>(
    environmentId
      ? [environmentId, `environments/${environmentId}`]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    environmentId: number,
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.environments.deleteEnvironment(
        environmentId
      )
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
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    environment: data?.data,
    mutate,
    remove,
    isRemoving,
  }
}
