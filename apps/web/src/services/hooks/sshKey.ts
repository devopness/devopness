import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (sshKeyId: number) =>
  devopnessApi.sshKeys.getSshKey(sshKeyId)

function useSshKey(sshKeyId?: number, options: SWRConfiguration = {}) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { data, error, isValidating, mutate } = useSWR(
    sshKeyId ? [sshKeyId, `/sshKey/${sshKeyId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: sshKeyId } = data
      setIsRemoving(true)
      const response = await devopnessApi.sshKeys.deleteSshKey(sshKeyId)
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
    data: data?.data as SdkModels.SshKey,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving,
    remove,
    mutate,
  }
}

export default useSshKey
