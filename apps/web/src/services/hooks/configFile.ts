import { useCallback, useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration, SWRResponse } from 'swr'

import devopnessApi from '../devopness/api'
import { useNotifications } from 'src/hooks/notification'

export type UseConfigFilesReturn = SWRResponse<
  ApiResponse<SdkModels.Variable>
> & {
  isLoading: boolean
  isRemoving: boolean
  isError: boolean
  remove(
    variableId: number,
    callback: (response: ApiResponse<void>) => void,
    errorCallback?:
      | ((response: SdkExceptions.ApiError<SdkModels.SourceProvider>) => void)
      | undefined
  ): Promise<void>
}

const fetcher = async (variableId: number) => {
  const response = await devopnessApi.variables.getVariable(variableId)

  return response
}

function useConfigFile(
  variableId?: number,
  options: SWRConfiguration = {}
): UseConfigFilesReturn {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR(
    variableId ? [variableId, `/variables/${variableId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    variableId: number,
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.variables.deleteVariable(variableId)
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
    data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isRemoving,
    remove,
    mutate,
  }
}

export default useConfigFile
