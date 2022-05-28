import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () => {
  return devopnessApi.projects.listProjects()
}

const useProjects = (options: SWRConfiguration = {}) => {
  const {
    data,
    error,
    isValidating
  } = useSWR('/projects', fetcher, options)
  return {
    projects: data?.data,
    loading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useProjects
