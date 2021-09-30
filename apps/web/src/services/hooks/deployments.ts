import useSWR from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (id: number) => {
  const response = await devopnessApi.applications.listApplicationDeployments(id)
  return response
}
function useDeployments (id: number) {
  const { data, error } = useSWR(`deployments/${id}`, () => fetcher(id))
  return {
    applicationDeployments: data,
    isLoading: !error && !data,
    isError: error
  }
}

export default useDeployments
