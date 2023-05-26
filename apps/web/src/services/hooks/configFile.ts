import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'
import { useNotifications } from 'src/hooks/notification'

const fetcher = async (variableId: number) => {
  const response = await devopnessApi.variables.getVariable(variableId)

  return response
}

function useConfigFile(variableId?: number, options: SWRConfiguration = {}) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)
  const { apiMutate, isMutating } = useHandleApiMutate()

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

  interface AddConfigFileProps extends SdkModels.VariableApplicationCreate {
    resourceId: number
    resource: 'applications' | 'services' | 'application' | 'service'
  }

  const addConfigFile = async (
    createConfigFileData: AddConfigFileProps,
    callbackSuccess: (response: ApiResponse<SdkModels.Variable>) => void,
    callbackError?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    const getFetcher = {
      applications: () =>
        devopnessApi.applications.addApplicationVariable(
          createConfigFileData.resourceId,
          createConfigFileData
        ),
      services: () =>
        devopnessApi.services.variables.addServiceVariable(
          createConfigFileData.resourceId,
          createConfigFileData
        ),
      application: () =>
        devopnessApi.applications.addApplicationVariable(
          createConfigFileData.resourceId,
          createConfigFileData
        ),
      service: () =>
        devopnessApi.services.variables.addServiceVariable(
          createConfigFileData.resourceId,
          createConfigFileData
        ),
    }

    apiMutate(
      getFetcher[createConfigFileData.resource],
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isRemoving,
    remove,
    mutate,
    addConfigFile,
    // addConfigFileToService,
    isCreating: isMutating,
    update,
    isUpdating,
  }
}

export default useConfigFile
