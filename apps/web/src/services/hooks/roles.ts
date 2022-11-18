import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (projectId: number) =>
  devopnessApi.projects.roles.listProjectRoles(projectId)

function useRoles(projectId?: number, options: SWRConfiguration = {}) {
  const [isCreating, setIsCreating] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    projectId ? [projectId, `projects/${projectId}/roles/`] : undefined,
    fetcher,
    options
  )

  const create = async (
    projectId: number,
    role: SdkModels.RoleProjectCreate,
    callback: (response: ApiResponse<SdkModels.Role>) => any
  ) => {
    try {
      setIsCreating(true)
      const response = await devopnessApi.projects.roles.addProjectRole(
        projectId,
        role
      )
      setIsCreating(false)
      return callback(response)
    } catch (error) {
      setIsCreating(false)
      throw error
    }
  }

  return {
    roles: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isCreating,
    create,
    mutate,
  }
}

export default useRoles
