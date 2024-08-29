import { useState } from 'react'

import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (...props: Parameters<typeof devopnessApi.roles.getRole>) =>
  devopnessApi.roles.getRole(...props)

function useRole(
  roleId: number | undefined,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const [
    isRemoving,
    setIsRemoving,
  ] = useState<boolean>(false)
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(roleId), [
      roleId,
      `/roles/${roleId}`,
    ]),
    fetcher,
    options
  )

  const create = async (
    {
      projectId,
      ...roleProjectCreate
    }: Parameters<typeof devopnessApi.projects.roles.addProjectRole>[1] & {
      projectId?: number | undefined
    },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.projects.roles.addProjectRole>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.projects.roles.addProjectRole(
          projectId!,
          roleProjectCreate
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    {
      id: resourceId,
      ...roleUpdate
    }: { id?: number } & Omit<
      Parameters<typeof devopnessApi.roles.updateRole>[1],
      'id'
    >,
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.roles.updateRole>>
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.roles.updateRole(resourceId!, {
          ...roleUpdate,
          /**
           * TODO: remove this expect error after SDK includes 'id' in SdkModels.RoleUpdate
           * @see {@link https://devopness.atlassian.net/browse/DVN-15842 | DVN-15842}
           */
          // @ts-expect-error
          id: resourceId!,
        }),
      callbackSuccess,
      callbackError
    )
  }

  // TODO: refactor this to use 'apiMutate' from useHandleApiMutate
  // to pick some example, see src/services/hooks/variable.ts
  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (
      response: Awaited<ReturnType<typeof devopnessApi.roles.deleteRole>>
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    try {
      const { resourceId: roleId } = data
      setIsRemoving(true)
      const response = await devopnessApi.roles.deleteRole(roleId)
      setIsRemoving(false)
      mutate()
      return callbackSuccess(response)
    } catch (error) {
      setIsRemoving(false)
      callbackError && callbackError(error as SdkExceptions.ApiError<unknown>)
    }
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isValidating,
    // TODO: once 'remove' is refactored to use 'apiMutate' from useHandleApiMutate, change this to use isMutating
    // to pick some example, see src/services/hooks/variable.ts
    isSubmitting: isRemoving,
    isCreating: isMutating,
    isMutating,
    mutate,
    remove,
    create,
    update,
    isRemoving,
  }
}

export default useRole
