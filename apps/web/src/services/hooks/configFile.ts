import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration, SWRResponse } from 'swr'

import devopnessApi from '../devopness/api'
import { useNotifications } from 'src/hooks/notification'

const fetcher = async (variableId: number) => {
  const response = await devopnessApi.variables.getVariable(variableId)

  return response
}

function useConfigFile(variableId?: number, options: SWRConfiguration = {}) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const [isCreating, setIsCreating] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR(
    variableId ? [variableId, `/variables/${variableId}`] : undefined,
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

      notifyError(error.message)
      setIsRemoving(false)

      errorCallback && errorCallback(error)
    }
  }

  const update = async (
    data: { variableId: number; variableUpdate: SdkModels.VariableUpdate },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      const { variableId, variableUpdate } = data
      setIsUpdating(true)
      const response = await devopnessApi.variables.updateVariable(
        variableId,
        variableUpdate
      )
      setIsUpdating(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsUpdating(false)

      errorCallback && errorCallback(error)
    }
  }

  const addConfigFileToApplication = async (
    applicationId: number,
    createConfigFileData: SdkModels.VariableApplicationCreate,
    callback: (response: ApiResponse<SdkModels.Variable>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsCreating(true)
      const response = await devopnessApi.applications.addApplicationVariable(
        applicationId,
        createConfigFileData
      )
      setIsCreating(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsCreating(false)

      errorCallback && errorCallback(error)
    }
  }

  const addConfigFileToService = async (
    serviceId: number,
    createConfigFileData: SdkModels.VariableServiceCreate,
    callback: (response: ApiResponse<SdkModels.Variable>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsCreating(true)
      const response = await devopnessApi.services.variables.addServiceVariable(
        serviceId,
        createConfigFileData
      )
      setIsCreating(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsCreating(false)

      errorCallback && errorCallback(error)
    }
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isRemoving,
    remove,
    mutate,
    addConfigFileToApplication,
    addConfigFileToService,
    isCreating,
    update,
    isUpdating,
  }
}

export default useConfigFile
