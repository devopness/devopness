import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (_key: string, projectId: number, page: number) =>
  devopnessApi.projects.teams.listProjectTeams(projectId, page)

const useTeams = (
  projectId: string,
  page: number | null = 1,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating, mutate } = useSWR(
    page && projectId ? [`/teams/?page=${page}`, projectId, page] : null,
    fetcher,
    options
  )

  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
  }
}

export default useTeams
