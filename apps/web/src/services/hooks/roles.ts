import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async (projectId: number) =>
  devopnessApi.projects.roles.listProjectRoles(projectId)

function useRoles(projectId?: number, options: SWRConfiguration = {}) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR(
    projectId
      ? [
          projectId,
          `projects/${projectId}/roles/`,
        ]
      : undefined,
    fetcher,
    options
  )

  interface CreateProps {
    projectId: number
    role: SdkModels.RoleProjectCreate
  }

  const create = async (
    { projectId, role }: CreateProps,
    callbackSuccess: (response: ApiResponse<SdkModels.Role>) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      () => devopnessApi.projects.roles.addProjectRole(projectId, role),
      callbackSuccess,
      callbackError
    )
  }

  return {
    roles: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isCreating: isMutating,
    create,
    mutate,
    pageCount: data?.pageCount,
  }
}

export default useRoles
