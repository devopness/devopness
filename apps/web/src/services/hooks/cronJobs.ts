import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.cronjobs.listEnvironmentCronJobs(
    environmentId,
    page
  )

function useCronJobs(
  environmentId: number | undefined,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(Boolean(environmentId || page), [
      environmentId,
      page,
      `${environmentId}/cronjobs/?page=${page}`,
    ]),
    fetcher,
    options
  )
  return {
    cronJobs: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useCronJobs
