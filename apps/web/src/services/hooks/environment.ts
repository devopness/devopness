import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration, SWRResponse } from 'swr'

import devopnessApi from 'src/services/devopness/api'

type Modify = {
  update: (
    environmentId: number,
    data: any,
    callback: (response: ApiResponse<void>) => any
  ) => any
}

type Remove = (
  data: { resourceId: number },
  callback: (response: ApiResponse<void>) => void,
  errorCallback?: (response: SdkExceptions.ApiError<any>) => void
) => Promise<void>

export type UseConfigFilesReturn = SWRResponse<SdkModels.Environment> & {
  isLoading: boolean
  isError: Error
  isUpdating: boolean
  modify: Modify
  remove: Remove
  isRemoving: boolean
}

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: number,
  options: SWRConfiguration = {}
): UseConfigFilesReturn => {
  const [isUpdating, setIsUpdating] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)
  const useSWRKey = environmentId
    ? [environmentId, `environment/${environmentId}`]
    : undefined
  const { data, error, isValidating, mutate } = useSWR(
    useSWRKey,
    fetcher,
    options
  )

  const remove: Remove = async (
    data: { resourceId: number },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: environmentId } = data
      setIsRemoving(true)
      const response = await devopnessApi.environments.deleteEnvironment(
        environmentId
      )
      setIsRemoving(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<any>

      setIsRemoving(false)
      errorCallback && errorCallback(error)
    }
  }

  const modify: Modify = {
    update: async (environmentId, data, callback) => {
      try {
        setIsUpdating(true)
        const response = await devopnessApi.environments.updateEnvironment(
          environmentId,
          data
        )
        setIsUpdating(false)
        return callback(response)
      } catch (error) {
        setIsUpdating(false)
        throw error
      }
    },
  }

  return {
    isValidating,
    isUpdating,
    data: data?.data as SdkModels.Environment,
    isLoading: !error && !data,
    isError: error,
    modify,
    mutate,
    remove,
    isRemoving,
  }
}

export default useEnvironment
