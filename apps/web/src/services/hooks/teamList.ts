import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (projectId: number, page: number) =>
  devopnessApi.projects.teams.listProjectTeams(projectId, page)

const useTeamList = (
  projectId?: number,
  page: number | null = 1,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating, mutate } = useSWR(
    page && projectId
      ? [
          projectId,
          page,
          `/teams/?page=${page}`,
        ]
      : null,
    fetcher,
    options
  )

  return {
    teams: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
  }
}

export default useTeamList
