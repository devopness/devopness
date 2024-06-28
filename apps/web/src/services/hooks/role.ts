import { useCallback, useState } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

interface editMutationData extends SdkModels.RoleUpdate {
  id: number
}

const fetcher = async (roleId: number) => devopnessApi.roles.getRole(roleId)

function useRole(roleId: number | undefined, options: SWRConfiguration = {}) {
  const { apiMutate } = useHandleApiMutate()
  const [
    isRemoving,
    setIsRemoving,
  ] = useState<boolean>(false)
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    roleId
      ? [
          roleId,
          `roles/${roleId}/`,
        ]
      : undefined,
    fetcher,
    options
  )

  const edit = useCallback(
    async (
      data: editMutationData,
      callbackSuccess?: () => void,
      callbackError?: (error: Error) => void
    ) => {
      apiMutate(
        () => devopnessApi.roles.updateRole(data.id, data),
        callbackSuccess,
        callbackError
      )
    },
    [
      apiMutate,
    ]
  )

  // TODO: refactor this to use 'apiMutate' from useHandleApiMutate
  // to pick some example, see src/services/hooks/variable.ts
  const remove = async (
    data: { resourceId: number },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: roleId } = data
      setIsRemoving(true)
      const response = await devopnessApi.roles.deleteRole(roleId)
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
    data: data?.data as SdkModels.Role,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isValidating,
    // TODO: once 'remove' is refactored to use 'apiMutate' from useHandleApiMutate, change this to use isMutating
    // to pick some example, see src/services/hooks/variable.ts
    isSubmitting: isRemoving,
    mutate,
    remove,
    edit,
    isRemoving,
  }
}

export default useRole
