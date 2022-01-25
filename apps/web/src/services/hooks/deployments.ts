import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (id: number) => {
  const response = await devopnessApi.applications.listApplicationDeployments(id)
  return response
}
function useDeployments (id: number, options: SWRConfiguration = {}) {
  const { data, error } = useSWR(`deployments/${id}`, () => fetcher(id), options)
  return {
    applicationDeployments: data,
    isLoading: !error && !data,
    isError: error
  }
}

export default useDeployments
