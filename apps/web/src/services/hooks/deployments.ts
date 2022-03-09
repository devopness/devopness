import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (key: string, id: string) => {
  const response = await devopnessApi.applications.listApplicationDeployments(
    parseInt(id)
  )
  return response
}
function useDeployments(
  id: string | undefined,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    id ? [`deployments/${id}`, id] : undefined,
    fetcher,
    options
  )
  return {
    applicationDeployments: data,
    loading: !error && !data,
    isValidating,
    isError: error,
  }
}

export default useDeployments
