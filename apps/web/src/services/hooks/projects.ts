import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (projectId: number) => {
  return devopnessApi.projects.getProject(projectId)
}

const useProjects = (projectId: string, options: SWRConfiguration = {}) => {
  const { data, error, isValidating } = useSWR(
    projectId.toString(),
    fetcher,
    options
  )

  return {
    project: data,
    loading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useProjects
