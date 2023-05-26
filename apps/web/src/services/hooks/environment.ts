import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration, SWRResponse } from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'

type Remove = (
  data: { resourceId: number },
  callback: (response: ApiResponse<void>) => void,
  errorCallback?: (response: SdkExceptions.ApiError<any>) => void
) => Promise<void>

export type UseConfigFilesReturn = SWRResponse<SdkModels.Environment> & {
  isLoading: boolean
  isError: Error
  isUpdating: boolean
  update: (
    data: SdkModels.EnvironmentUpdate,
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: Error) => void
  ) => any
  remove: Remove
  isRemoving: boolean
}

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: number,
  options: SWRConfiguration = {}
): UseConfigFilesReturn => {
  const [isRemoving, setIsRemoving] = useState(false)
  const { apiMutate, isMutating } = useHandleApiMutate()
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

  const update = async (
    data: SdkModels.EnvironmentUpdate,
    callbackSuccess: (response: ApiResponse<SdkModels.Daemon>) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      () => devopnessApi.environments.updateEnvironment(data.id, data),
      callbackSuccess,
      callbackError
    )
  }

  return {
    isValidating,
    isUpdating: isMutating,
    data: data?.data as SdkModels.Environment,
    isLoading: !error && !data,
    isError: error,
    update,
    mutate,
    remove,
    isRemoving,
  }
}

export default useEnvironment
