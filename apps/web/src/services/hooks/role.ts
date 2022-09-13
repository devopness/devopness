import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi, { handleApiMutate } from '../devopness/api'

const fetcher = async (roleId: number) => devopnessApi.roles.getRole(roleId)

function useRole(roleId: number | undefined, options: SWRConfiguration = {}) {
  const { data, error, isValidating, mutate } = useSWR(
    roleId ? [roleId, `roles/${roleId}/`] : undefined,
    fetcher,
    options
  )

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
    mutate,
    remove,
  }
}

export default useRole
