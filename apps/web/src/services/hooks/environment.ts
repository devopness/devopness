import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: string,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR(
    environmentId && [environmentId, `environment/${environmentId}`],
    fetcher,
    options
  )
  return {
    isValidating,
    data: data?.data,
    loading: !error && !data,
    isError: error,
  }
}

export default useEnvironment
