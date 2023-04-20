import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (daemonId: number) =>
  devopnessApi.daemons.getDaemon(daemonId)

function useDaemon(daemonId?: number, options: SWRConfiguration = {}) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { data, error, isValidating, mutate } = useSWR(
    daemonId ? [daemonId, `/daemons/${daemonId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: daemonId } = data
      setIsRemoving(true)
      const response = await devopnessApi.daemons.deleteDaemon(daemonId)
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
    data: data?.data as SdkModels.Daemon,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving,
    remove,
    mutate,
  }
}

export default useDaemon
