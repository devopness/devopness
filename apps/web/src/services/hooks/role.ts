import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi, { handleApiMutate } from '../devopness/api'

const fetcher = async (roleId: number) => devopnessApi.roles.getRole(roleId)

function useRole(roleId: number | undefined, options: SWRConfiguration = {}) {
  const [isEditing, setIsEditing] = useState<boolean>(false)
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
    callbackSuccess: () => void,
    callbackError: (error: Error) => void
  ) => {
    handleApiMutate(
      () => devopnessApi.roles.deleteRole(roleId),
      callbackSuccess,
      callbackError
    )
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
  }
}

export default useRole
