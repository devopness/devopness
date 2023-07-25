import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (key: string, page: number) => {
  return devopnessApi.projects.listProjects(page)
}

const useProjects = (page: number | null, options: SWRConfiguration = {}) => {
  const { data, error, isValidating } = useSWR(
    page
      ? [
          `/projects/?page=${page}`,
          page,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    projects: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useProjects
