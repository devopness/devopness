import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'
import useProjects from './projects'

const fetcher = async (projectId: number) =>
  devopnessApi.projects.environments.listProjectEnvironments(projectId)

const useEnvironments = (projectId?: string, options: SWRConfiguration = {}) => {
  const { project } = useProjects(projectId, {
    revalidateIfStale: false,
    revalidateOnFocus: false
  })
  const { data, error, isValidating } = useSWR(
    project?.data.id ? [
      projectId,
      project?.data.id,
    ] : null,
    fetcher,
    { ...options }
  )
  return {
    data: data?.data,
    loading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useEnvironments
