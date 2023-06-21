import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'

type ApiGetEnvironmentRespose = ApiResponse<SdkModels.Environment>

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: number,
  options: SWRConfiguration = {}
) => {
  const [isRemoving, setIsRemoving] = useState(false)
  const { apiMutate, isMutating } = useHandleApiMutate()
  const useSWRKey = environmentId
    ? [environmentId, `environment/${environmentId}`]
    : undefined
  const { data, error, isValidating, mutate } =
    useSWR<ApiGetEnvironmentRespose>(useSWRKey, fetcher, options)

  const remove = async (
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
    callbackSuccess: (response: ApiGetEnvironmentRespose) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      () => devopnessApi.environments.updateEnvironment(data.id, data),
      callbackSuccess,
      callbackError
    )
  }

  const unarchive = async (
    environmentId: number | undefined,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    if (!environmentId) return
    apiMutate(
      () => devopnessApi.environments.unarchiveEnvironment(environmentId),
      callbackSuccess,
      callbackError
    )
  }

  const archive = async (
    environmentId: number | undefined,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    if (!environmentId) return
    apiMutate(
      () => devopnessApi.environments.archiveEnvironment(environmentId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    isValidating,
    isUpdating: isMutating,
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    update,
    mutate,
    remove,
    isRemoving,
    unarchive,
    isUnarchiving: isMutating,
    archive,
    isArchiving: isMutating,
  }
}

export default useEnvironment
