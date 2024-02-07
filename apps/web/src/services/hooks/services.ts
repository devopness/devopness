import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.services.listEnvironmentServices(
    environmentId,
    page
  )

const useServices = (
  environmentId: number | undefined,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR(
    handleFetchSWR(Boolean(environmentId || page), [
      environmentId,
      page,
      `/services/?page=${page}`,
    ]),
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
