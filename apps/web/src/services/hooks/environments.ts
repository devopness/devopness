import useSWR, { SWRConfiguration } from 'swr'

import useProject from './project'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (key: string, projectId: number, page: number) =>
  devopnessApi.projects.environments.listProjectEnvironments(projectId, page)

const useEnvironments = (
  projectId?: number,
  page: number | null = 1,
  options: SWRConfiguration = {}
) => {
  const { project } = useProject(projectId, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
  })
  const { data, error, isValidating } = useSWR(
    page && project?.data.id
      ? [`/environments/?page=${page}`, projectId, page, project?.data.id]
      : null,
    fetcher,
    options
  )
  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useEnvironments
