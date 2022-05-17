import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.applications.listEnvironmentApplications(environmentId)

function useApplications(environmentId: number, options: SWRConfiguration = {}) {
  const { data, error } = useSWR(
    [environmentId, `${environmentId}/applications`],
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
