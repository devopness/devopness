import { useState } from 'react'

import { ApiResponse } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (projectId: number) => {
  return devopnessApi.projects.getProject(projectId)
}

const useProject = (
  projectId: number | undefined,
  options: SWRConfiguration = {}
) => {
  const [isUpdating, setIsUpdating] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    projectId ? [projectId] : undefined,
    fetcher,
    options
  )

  const modify = {
    update: async (
      projectId: number,
      name: string,
      callback: (response: ApiResponse<void>) => void
    ) => {
      try {
        setIsUpdating(true)
        const response = await devopnessApi.projects.updateProject(projectId, {
          name,
          id: projectId,
        })
        setIsUpdating(false)
        mutate()
        return callback(response)
      } catch (error) {
        setIsUpdating(false)
        throw error
      }
    },
  }

  return {
    project: data,
    loading: !error && !data,
    isValidating,
    isError: error,
    mutate,
    modify,
    isUpdating,
  }
}

export default useProject
