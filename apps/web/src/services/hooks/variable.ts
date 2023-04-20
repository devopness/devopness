import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (variableId: number) => {
  return devopnessApi.variables.getVariable(variableId)
}

const useVariable = (variableId?: number, options: SWRConfiguration = {}) => {
  const [isRemoving, setIsRemoving] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    variableId ? [variableId, `/variable/${variableId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: variableId } = data
      setIsRemoving(true)
      const response = await devopnessApi.variables.deleteVariable(variableId)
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
    data: data?.data as SdkModels.Variable,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isRemoving,
    remove,
  }
}

export default useVariable
