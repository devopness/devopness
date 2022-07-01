import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (key: string, id: string, pagination: number) => {
  const response = await devopnessApi.applications.listApplicationDeployments(
    parseInt(id),
    pagination
  )
  return response
}
function useDeployments(
  id: string | undefined,
  pagination: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    id && pagination
      ? [`deployments/${id}-page=${pagination}`, id, pagination]
      : undefined,
    fetcher,
    options
  )
  return {
    applicationDeployments: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export default useDeployments
