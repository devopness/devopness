import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (projectId: number) =>
  devopnessApi.projects.applications.listProjectApplications(projectId)

function useApplications(projectId: number, options: SWRConfiguration = {}) {
  const { data, error } = useSWR(
    [projectId, `applications/${projectId}`],
    fetcher,
    options
  )

  return {
    applications: data?.data,
    isLoading: !error && !data,
    isError: error,
  }
}

export default useApplications
