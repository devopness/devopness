import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'
import { useNotifications } from 'src/hooks/notification'

const fetcher = async (roleId: number) => devopnessApi.roles.getRole(roleId)

function useRole(roleId: number | undefined, options: SWRConfiguration = {}) {
  const [isEditing, setIsEditing] = useState<boolean>(false)
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR(
    roleId ? [roleId, `roles/${roleId}/`] : undefined,
    fetcher,
    options
  )

  const edit = async (
    roleId: number,
    roleUpdate: SdkModels.RoleUpdate,
    callback: (response: ApiResponse<void>) => any
  ) => {
    try {
      setIsEditing(true)
      const response = await devopnessApi.roles.updateRole(roleId, roleUpdate)
      setIsEditing(false)
      return callback(response)
    } catch (error) {
      setIsEditing(false)
      throw error
    }
  }

  const remove = async (
    roleId: number,
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.roles.deleteRole(roleId)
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
    role: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isEditing,
    mutate,
    remove,
    edit,
    isRemoving,
  }
}

export default useRole
