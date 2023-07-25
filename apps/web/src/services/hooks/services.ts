import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number, page: number) => {
  return devopnessApi.environments.services.listEnvironmentServices(
    environmentId,
    page
  )
}

const useServices = (
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR(
    page
      ? [
          environmentId,
          page,
          `/services/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    services: data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useServices
