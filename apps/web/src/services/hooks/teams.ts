import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (_key: string, projectId: number, page: number) =>
  devopnessApi.projects.teams.listProjectTeams(projectId, page)

const useTeams = (
  projectId: string,
  page: number | null = 1,
  options: SWRConfiguration = {}
) => {
  const [isCreating, setIsCreating] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    page && projectId ? [`/teams/?page=${page}`, projectId, page] : null,
    fetcher,
    options
  )

  const create = async (
    projectId: number,
    team: SdkModels.TeamCreate,
    callback: (response: ApiResponse<SdkModels.Team>) => any
  ) => {
    try {
      setIsCreating(true)
      const response = await devopnessApi.projects.teams.addTeam(
        projectId,
        team
      )
      setIsCreating(false)
      return callback(response)
    } catch (error) {
      setIsCreating(false)
      throw error
    }
  }

  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isCreating,
    create,
    mutate,
  }
}

export default useTeams
