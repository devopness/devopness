import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (cronJobId: number) =>
  devopnessApi.cronjobs.getCronJob(cronJobId)

function useCronJob(cronJobId?: number, options: SWRConfiguration = {}) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { data, error, isValidating, mutate } = useSWR(
    cronJobId ? [cronJobId, `/cronjob/${cronJobId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: cronJobId } = data
      setIsRemoving(true)
      const response = await devopnessApi.cronjobs.deleteCronJob(cronJobId)
      setIsRemoving(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<any>
      setIsRemoving(false)
      errorCallback && errorCallback(error)
    }
  }

  return {
    data: data?.data as SdkModels.CronJob,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving,
    remove,
    mutate,
  }
}

export default useCronJob
