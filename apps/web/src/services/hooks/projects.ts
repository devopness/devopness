import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (projectId: number) => {
  return devopnessApi.projects.getProject(projectId)
}

const useProjects = (projectId: string) => {
  const { data, error, isValidating } = useSWR(
    projectId.toString(),
    fetcher,
  )

  return {
    project: data,
    loading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useProjects
