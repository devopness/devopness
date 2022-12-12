import { useCallback, useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi, { handleApiMutate } from '../devopness/api'
import { useNotifications } from 'src/hooks/notification'

interface editMutationData extends SdkModels.RoleUpdate {
  id: number
}

const fetcher = async (roleId: number) => devopnessApi.roles.getRole(roleId)

function useRole(roleId: number | undefined, options: SWRConfiguration = {}) {
  const [isRemoving, setIsRemoving] = useState<boolean>(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR(
    roleId ? [roleId, `roles/${roleId}/`] : undefined,
    fetcher,
    options
  )

  const edit = useCallback(
    async (
      data: editMutationData,
      callbackSuccess?: () => void,
      callbackError?: (error: Error) => void
    ) => {
      handleApiMutate(
        () => devopnessApi.roles.updateRole(data.id, data),
        callbackSuccess,
        callbackError
      )
    },
    []
  )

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
    mutate,
    remove,
    edit,
    isRemoving,
  }
}

export default useRole
