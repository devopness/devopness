import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.networkRules.listEnvironmentNetworkRules(
    environmentId,
    page
  )

function useNetworkRules(
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error } = useSWR(
    page
      ? [environmentId, page, `${environmentId}/networkRules/?page=${page}`]
      : undefined,
    fetcher,
    options
  )
  return {
    networkRules: data,
    isLoading: !error && !data,
    isError: error,
  }
}

export default useNetworkRules
