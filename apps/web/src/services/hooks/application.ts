import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'
import { useNotifications } from 'src/hooks/notification'

const fetcher = async (applicationId: number) =>
  devopnessApi.applications.getApplication(applicationId)

function useApplication(
  applicationId?: number,
  options: SWRConfiguration = {}
) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR(
    applicationId
      ? [applicationId, `/application/${applicationId}`]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    applicationId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.applications.deleteApplication(
        applicationId
      )
      setIsRemoving(false)
      mutate()
      return callbackSuccess(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsRemoving(false)

      callbackError && callbackError(error)
    }
  }

  return {
    application: data?.data as SdkModels.Application,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving,
    remove,
    mutate,
  }
}

export default useApplication
